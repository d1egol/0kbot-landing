import { describe, it, expect } from "vitest";
import { describirError } from "../describir-error";

const MARCA = "dato-privado-123@example.com";

describe("describirError", () => {
  it("conserva el código de PostgreSQL y deja fuera el contenido de la fila", () => {
    const err = {
      code: "23502",
      message: `null value in column "empresa" ${MARCA}`,
      details: `Failing row contains (${MARCA}, +56911111111)`,
      hint: MARCA,
      otroCampo: MARCA,
    };
    const out = describirError(err);
    expect(out).toContain("code=23502");
    expect(out).toContain("falta un dato obligatorio");
    expect(out).not.toContain(MARCA);
    expect(out).not.toContain("56911111111");
  });

  it("clasifica un fallo de red (Supabase pausado) sin copiar el mensaje", () => {
    const out = describirError({ message: `TypeError: fetch failed ${MARCA}`, details: MARCA, code: "" });
    expect(out).toContain("categoria=red");
    expect(out).not.toContain(MARCA);
  });

  it("de un Error registra la clase, no el mensaje", () => {
    const out = describirError(new Error(`resend caido ${MARCA}`));
    expect(out).toContain("clase=Error");
    expect(out).not.toContain(MARCA);
  });

  it("ignora códigos con formato inesperado", () => {
    const out = describirError({ code: MARCA, name: `x ${MARCA}` });
    expect(out).toBe("tipo=desconocido");
  });

  it("valores que no son objeto quedan como desconocidos", () => {
    expect(describirError(MARCA)).toBe("tipo=desconocido");
    expect(describirError(null)).toBe("tipo=desconocido");
  });
});
