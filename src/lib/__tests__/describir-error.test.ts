import { describe, it, expect } from "vitest";
import { describirError } from "../describir-error";

describe("describirError", () => {
  it("muestra los campos de un error de Supabase (objeto plano, no Error)", () => {
    const pg = { message: "relation \"leads\" does not exist", code: "42P01", details: null, hint: "revisa el esquema" };
    const txt = describirError(pg);
    expect(txt).toContain("42P01");
    expect(txt).toContain("relation");
    expect(txt).toContain("revisa el esquema");
    expect(txt).not.toContain("[object Object]");
  });

  it("usa el mensaje de un Error normal", () => {
    expect(describirError(new Error("fetch failed"))).toContain("fetch failed");
  });

  it("no se cae con valores raros", () => {
    expect(describirError(undefined)).toBe("undefined");
    expect(describirError("texto")).toBe("texto");
  });
});
