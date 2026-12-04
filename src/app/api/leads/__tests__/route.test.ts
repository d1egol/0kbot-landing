import { describe, it, expect, vi, beforeEach } from "vitest";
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

// `after()` corre fuera de una request real: lo ejecutamos en línea.
vi.mock("next/server", async (orig) => {
  const mod = await orig<typeof import("next/server")>();
  return { ...mod, after: (fn: () => unknown) => void fn() };
});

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

  it("con el respaldo activo, igual confirma al visitante por correo", async () => {
    insertMock.mockResolvedValue({ error: { message: "paused", code: "PGRST000" } });
    sendMock.mockResolvedValue({ ok: true });
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(200);
    await new Promise((r) => setTimeout(r, 0));
    expect(sendMock).toHaveBeenCalledWith("lead", "confirmation", expect.objectContaining({ email: "ana@example.com" }));
  });

  it("si fallan Supabase y el correo, responde 500 para que el cliente muestre el error", async () => {
    insertMock.mockResolvedValue({ error: new Error("supabase caido") });
    sendMock.mockRejectedValue(new Error("resend caido"));
    const res = await POST(buildRequest(leadValido));
    expect(res.status).toBe(500);
  });
});
