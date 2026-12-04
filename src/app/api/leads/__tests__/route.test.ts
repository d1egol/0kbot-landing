import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

// Mocks: Supabase y Resend se controlan por prueba.
const insertMock = vi.fn();
const sendMock = vi.fn();

vi.mock("@/lib/supabase", () => ({
  createAdminClient: () => ({
    from: () => ({ insert: insertMock }),
  }),
}));

vi.mock("@/lib/email", () => ({
  sendTransactionalEmail: (...args: unknown[]) => sendMock(...args),
}));

// `after()` corre fuera de una request real: guardamos los callbacks para
// ejecutarlos cuando la prueba lo decida (después de la respuesta).
const h = vi.hoisted(() => ({ pendientes: [] as Array<() => unknown>, afterFalla: false }));
vi.mock("next/server", async (orig) => {
  const mod = await orig<typeof import("next/server")>();
  return {
    ...mod,
    after: (fn: () => unknown) => {
      if (h.afterFalla) throw new Error("sin waitUntil");
      h.pendientes.push(fn);
    },
  };
});
async function correrPendientes() {
  const fns = h.pendientes.splice(0);
  for (const fn of fns) await fn();
}

const { POST } = await import("../route");

let ipCounter = 0;
function buildRequest(body: unknown): NextRequest {
  ipCounter += 1;
  return new NextRequest(new URL("https://0kbot.com/api/leads"), {
    method: "POST",
    headers: { "x-forwarded-for": `10.0.0.${ipCounter}` },
    body: JSON.stringify(body),
  });
}

const leadValido = {
  nombre: "Ana Prueba",
  email: "ana@example.com",
  empresa: "Empresa de prueba",
  fuente: "contacto_page",
  consent: true,
};

describe("POST /api/leads", () => {
  beforeEach(() => {
    insertMock.mockReset();
    sendMock.mockReset();
    h.pendientes.length = 0;
    h.afterFalla = false;
  });

  it("guarda el lead y responde 200 cuando Supabase funciona", async () => {
    insertMock.mockResolvedValue({ error: null });
    sendMock.mockResolvedValue({ ok: true });
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.leadSaved).toBe(true);
  });

  it("si Supabase falla, avisa a hola@ por correo y no pierde el lead", async () => {
    insertMock.mockResolvedValue({ error: new Error("supabase caido") });
    sendMock.mockResolvedValue({ ok: true });
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.leadSaved).toBe(false);
    expect(json.notified).toBe(true);
    expect(sendMock).toHaveBeenCalledWith("lead", "notification", expect.objectContaining({ email: "ana@example.com" }));
  });

  it("con el respaldo activo, responde tras el aviso interno y confirma después", async () => {
    insertMock.mockResolvedValue({ error: { message: "TypeError: fetch failed", code: "" } });
    sendMock.mockResolvedValue({ ok: true });
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    // Al responder, solo salió el aviso interno.
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock).toHaveBeenCalledWith("lead", "notification", expect.objectContaining({ email: "ana@example.com" }));
    await correrPendientes();
    const confirmaciones = sendMock.mock.calls.filter((c) => c[1] === "confirmation");
    expect(confirmaciones).toHaveLength(1);
  });

  it("si no se puede programar la confirmación, igual responde 200 (el lead ya se recibió)", async () => {
    insertMock.mockResolvedValue({ error: { message: "TypeError: fetch failed", code: "" } });
    sendMock.mockResolvedValue({ ok: true });
    h.afterFalla = true;
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    expect((await res.json()).notified).toBe(true);
  });

  it("si falla la confirmación con el respaldo activo, la respuesta sigue en 200", async () => {
    insertMock.mockResolvedValue({ error: { message: "TypeError: fetch failed", code: "" } });
    sendMock.mockImplementation((_f: string, kind: string) =>
      kind === "confirmation" ? Promise.reject(new Error("resend caido")) : Promise.resolve({ ok: true })
    );
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    await expect(correrPendientes()).resolves.toBeUndefined();
  });

  it("si fallan Supabase y el correo, responde 500 para que el cliente muestre el error", async () => {
    insertMock.mockResolvedValue({ error: new Error("supabase caido") });
    sendMock.mockRejectedValue(new Error("resend caido"));
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(500);
  });

  describe("logs sin datos del visitante", () => {
    const MARCAS = ["ana@example.com", "Ana Prueba", "Empresa de prueba"];
    let salida: string[];

    beforeEach(() => {
      salida = [];
      vi.stubEnv("NODE_ENV", "production");
      const captura = (...a: unknown[]) => void salida.push(a.map(String).join(" "));
      vi.spyOn(console, "log").mockImplementation(captura);
      vi.spyOn(console, "warn").mockImplementation(captura);
      vi.spyOn(console, "error").mockImplementation(captura);
    });
    afterEach(() => {
      vi.unstubAllEnvs();
      vi.restoreAllMocks();
    });

    function revisar() {
      const eventos = salida.map((l) => JSON.parse(l) as Record<string, unknown>);
      expect(eventos.length).toBeGreaterThan(0);
      for (const e of eventos) {
        expect(typeof e.requestId).toBe("string");
        expect(e).not.toHaveProperty("email");
      }
      const crudo = salida.join("\n");
      for (const m of MARCAS) expect(crudo).not.toContain(m);
      return eventos;
    }

    it("en éxito, el JSON del logger trae requestId y ninguna marca del visitante", async () => {
      insertMock.mockResolvedValue({ error: null });
      sendMock.mockResolvedValue({ ok: true });
      await POST(buildRequest(leadValido));
      await correrPendientes();
      const eventos = revisar();
      expect(new Set(eventos.map((e) => e.requestId)).size).toBe(1);
    });

    it("en respaldo, trae requestId, la causa operativa y ninguna marca del visitante", async () => {
      insertMock.mockResolvedValue({ error: { message: "TypeError: fetch failed", code: "" } });
      sendMock.mockResolvedValue({ ok: true });
      await POST(buildRequest(leadValido));
      await correrPendientes();
      const eventos = revisar();
      expect(eventos.some((e) => e.errorCode === "supabase_insert_failed")).toBe(true);
      expect(eventos.some((e) => e.errorCode === "lead_via_correo_respaldo")).toBe(true);
      expect(salida.join("\n")).toContain("categoria=red");
    });
  });
});
