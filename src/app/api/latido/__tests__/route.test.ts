import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const limitMock = vi.fn();
const selectMock = vi.fn(() => ({ limit: limitMock }));
const fromMock = vi.fn(() => ({ select: selectMock }));

vi.mock("@/lib/supabase", () => ({
  createAdminClient: () => ({ from: fromMock }),
}));

const { GET } = await import("../route");

function req(auth?: string): NextRequest {
  return new NextRequest(new URL("https://0kbot.com/api/latido"), {
    method: "GET",
    headers: auth ? { authorization: auth } : {},
  });
}

describe("GET /api/latido", () => {
  beforeEach(() => {
    limitMock.mockReset();
    fromMock.mockClear();
    selectMock.mockClear();
    vi.stubEnv("CRON_SECRET", "secreto-de-prueba");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "log").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sin Authorization responde 401 y no toca la base", async () => {
    const res = await GET(req());
    expect(res.status).toBe(401);
    expect(fromMock).not.toHaveBeenCalled();
  });

  it("con un secreto equivocado responde 401 y no toca la base", async () => {
    const res = await GET(req("Bearer otro"));
    expect(res.status).toBe(401);
    expect(fromMock).not.toHaveBeenCalled();
  });

  it("si CRON_SECRET no está definido, rechaza incluso un Bearer vacío", async () => {
    vi.stubEnv("CRON_SECRET", "");
    const res = await GET(req("Bearer "));
    expect(res.status).toBe(401);
    expect(fromMock).not.toHaveBeenCalled();
  });

  it("con el secreto correcto hace una consulta liviana y no devuelve datos", async () => {
    limitMock.mockResolvedValue({ data: [{ id: "x-secreto" }], error: null });
    const res = await GET(req("Bearer secreto-de-prueba"));
    expect(res.status).toBe(200);
    expect(fromMock).toHaveBeenCalledWith("leads");
    expect(selectMock).toHaveBeenCalledWith("id");
    expect(limitMock).toHaveBeenCalledWith(1);
    const texto = await res.text();
    expect(JSON.parse(texto)).toEqual({ ok: true });
    expect(texto).not.toContain("x-secreto");
  });

  it("si la base responde con error, devuelve 503 sin copiar el error", async () => {
    limitMock.mockResolvedValue({ data: null, error: { message: "dato-privado", code: "42P01" } });
    const res = await GET(req("Bearer secreto-de-prueba"));
    expect(res.status).toBe(503);
    expect(await res.text()).not.toContain("dato-privado");
  });

  it("si la consulta lanza (proyecto pausado), devuelve 503", async () => {
    limitMock.mockRejectedValue(new TypeError("fetch failed"));
    const res = await GET(req("Bearer secreto-de-prueba"));
    expect(res.status).toBe(503);
  });
});
