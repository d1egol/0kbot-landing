import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import CapacidadSection from "../../components/home/CapacidadSection";
import { CONDICIONES_DIAGNOSTICO, PUERTAS_PORTADA, SERVICIOS } from "../servicios";
import { FAQ_HOME } from "../faq-home";
import { estimar, limites, minimos } from "../capacidad";

describe("Revisión 0kbot", () => {
  it("explica el supuesto junto al valor", () => {
    const html = renderToStaticMarkup(createElement(CapacidadSection));
    expect(html).toMatch(/data-valor[^]*?320\.000 CLP<\/strong><\/p><p data-supuesto[^]*?8\.000 CLP/);
    expect(html).not.toMatch(/ahorro/i);
    expect(html).toContain("no garantiza una baja en gastos");
  });
  it("mantiene una única garantía para portada, catálogo y preguntas", () => {
    expect(SERVICIOS[0].queTeLlevas).toContain(CONDICIONES_DIAGNOSTICO);
    expect(PUERTAS_PORTADA[0].detalle).toBe(CONDICIONES_DIAGNOSTICO);
    expect(FAQ_HOME[0].respuesta).toContain(CONDICIONES_DIAGNOSTICO);
  });
  it("aplica los mismos extremos que los campos", () => {
    expect(estimar(...limites)).not.toBeNull();
    expect(estimar(...minimos)).not.toBeNull();
  });
});
