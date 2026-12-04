import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const insertMock = vi.fn();
const sendMock = vi.fn();

vi.mock("@/lib/supabase", () => ({
  createAdminClient: () => ({ from: () => ({ insert: insertMock }) }),
}));
vi.mock("@/lib/email", () => ({
  sendTransactionalEmail: (...args: unknown[]) => sendMock(...args),
}));

const h = vi.hoisted(() => ({ pendientes: [] as Array<() => unknown> }));
vi.mock("next/server", async (orig) => {
  const mod = await orig<typeof import("next/server")>();
  return { ...mod, after: (fn: () => unknown) => void h.pendientes.push(fn) };
});
async function correrPendientes() {
  for (const fn of h.pendientes.splice(0)) await fn();
}

const diag = await import("../diagnostico/route");
const onb = await import("../onboarding/route");

const MARCAS = ["visitante.secreto@example.com", "Nombre Secreto Prueba", "Empresa Secreta Prueba"];

const casos = [
  {
    ruta: "/api/diagnostico",
    POST: diag.POST,
    body: {
      nombre: MARCAS[1],
      email: MARCAS[0],
      empresa: MARCAS[2],
      tamano: "20-50",
      industria: "Retail",
      dolor: "Procesos manuales",
      intentadoAntes: false,
      timeline: "1-3 meses",
      consent: true,
    },
  },
  {
    ruta: "/api/onboarding",
    POST: onb.POST,
    body: {
      nombre: MARCAS[1],
      email: MARCAS[0],
      empresa: MARCAS[2],
      rubro: "Manufactura",
      tamano: "21-50",
      proceso_principal: "Programacion de turnos manual",
      intentado_antes: "Nada todavía",
      resultado_ideal: "Turnos automaticos y justos",
      plazo: "1-3 meses",
      presupuesto: "12 a 40 UF",
      consent: true,
    },
  },
];

let ip = 0;
function req(ruta: string, body: unknown) {
  ip += 1;
  return new NextRequest(new URL(`https://0kbot.com${ruta}`), {
    method: "POST",
    headers: { "x-forwarded-for": `10.1.0.${ip}` },
    body: JSON.stringify(body),
  });
}

describe.each(casos)("logs sin datos del visitante en $ruta", ({ ruta, POST, body }) => {
  let salida: string[];
  beforeEach(() => {
    salida = [];
    insertMock.mockReset();
    sendMock.mockReset();
    h.pendientes.length = 0;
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

  it("en éxito trae requestId y ninguna marca", async () => {
    insertMock.mockResolvedValue({ error: null });
    sendMock.mockResolvedValue({ ok: true });
    const res = await POST(req(ruta, body));
    expect(res.status).toBe(200);
    await correrPendientes();
    revisar();
  });

  it("si el correo es rechazado con mensaje que trae datos, registra solo la causa operativa", async () => {
    insertMock.mockResolvedValue({ error: null });
    const e = Object.assign(new Error(`Resend: no se pudo enviar a ${MARCAS[0]} de ${MARCAS[1]} (${MARCAS[2]})`), {
      name: "ResendSendError",
      categoriaEnvio: "rate_limit_exceeded",
    });
    sendMock.mockRejectedValue(e);
    await POST(req(ruta, body));
    await correrPendientes();
    const eventos = revisar();
    const codigos = eventos.map((x) => x.errorCode);
    expect(codigos).toContain("email_confirmation_failed");
    expect(codigos).toContain("email_notification_failed");
    expect(salida.join("\n")).toContain("envio=rate_limit_exceeded");
  });

  it("si falla la base, trae la causa operativa y ninguna marca", async () => {
    insertMock.mockResolvedValue({ error: { code: "23502", message: MARCAS[0], details: MARCAS[1] } });
    const res = await POST(req(ruta, body));
    expect(res.status).toBe(500);
    const eventos = revisar();
    expect(eventos.some((x) => x.errorCode === "supabase_insert_failed")).toBe(true);
  });
});
