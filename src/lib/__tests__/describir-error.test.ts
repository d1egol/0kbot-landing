import { describe, it, expect } from "vitest";
import { describirError, categoriaEnvioResend } from "../describir-error";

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
    expect(out).toBe("code=otro · clase=otro");
    expect(out).not.toContain(MARCA);
  });

  it("valores que no son objeto quedan como desconocidos", () => {
    expect(describirError(MARCA)).toBe("tipo=desconocido");
    expect(describirError(null)).toBe("tipo=desconocido");
  });

  it("clase solo acepta nombres de una lista conocida", () => {
    const e = new Error("x");
    e.name = "SINTETICO";
    expect(describirError(e)).toBe("clase=otro");
    expect(describirError(new TypeError("x"))).toBe("clase=TypeError");
  });

  it("code solo acepta códigos conocidos, no cualquier cadena con forma válida", () => {
    const out = describirError({ code: "PILAR" });
    expect(out).not.toContain("PILAR");
    expect(out).toContain("code=otro");
  });

  it("status solo acepta enteros HTTP entre 100 y 599", () => {
    expect(describirError({ status: 12345678 })).not.toContain("12345678");
    expect(describirError({ status: 12345678 })).toContain("status=otro");
    expect(describirError({ status: 42.5 })).toContain("status=otro");
    expect(describirError({ status: 503 })).toContain("status=503");
  });

  it("distingue límite de envíos de dominio sin verificar con una categoría fija", () => {
    const limite = describirError({ name: "Error", categoriaEnvio: "rate_limit_exceeded" });
    const dominio = describirError({ name: "Error", categoriaEnvio: "dominio_sin_verificar" });
    expect(limite).toContain("envio=rate_limit_exceeded");
    expect(dominio).toContain("envio=dominio_sin_verificar");
    expect(describirError({ categoriaEnvio: MARCA })).toContain("envio=otro");
    expect(describirError({ categoriaEnvio: MARCA })).not.toContain(MARCA);
  });

  it("conserva códigos legítimos como 23503", () => {
    expect(describirError({ code: "23503" })).toContain("code=23503");
  });

  it("lee cada propiedad una sola vez (getter que cambia entre lecturas)", () => {
    let n = 0;
    const err = {
      get code() {
        n += 1;
        return n === 1 ? "23502" : MARCA;
      },
    };
    const out = describirError(err);
    expect(out).not.toContain(MARCA);
    expect(n).toBe(1);
  });
});

describe("categoriaEnvioResend", () => {
  it("usa el identificador estructurado de Resend", () => {
    expect(categoriaEnvioResend({ name: "rate_limit_exceeded", message: "x" })).toBe("rate_limit_exceeded");
    expect(categoriaEnvioResend({ name: "daily_quota_exceeded" })).toBe("daily_quota_exceeded");
  });
  it("detecta dominio sin verificar dentro de validation_error", () => {
    expect(categoriaEnvioResend({ name: "validation_error", message: "The 0kbot.com domain is not verified." })).toBe(
      "dominio_sin_verificar"
    );
    expect(categoriaEnvioResend({ name: "validation_error", message: `otra cosa ${MARCA}` })).toBe("validation_error");
  });
  it("lo desconocido queda como otro", () => {
    expect(categoriaEnvioResend({ name: MARCA, message: MARCA })).toBe("otro");
    expect(categoriaEnvioResend(null)).toBe("otro");
  });
});
