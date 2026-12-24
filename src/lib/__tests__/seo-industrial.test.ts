import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { trackCTAClick } from "@/lib/analytics";
import { sectores } from "@/lib/oportunidades";
import { GuiaSector } from "@/components/home/Guia";
import { rubros } from "@/components/home/rubros";
import Bodega, { generateMetadata } from "@/app/casos/[industry]/page";
import Video, { metadata as video } from "@/app/servicios/videoanalitica/page";
import Nosotros, { metadata as nosotros } from "@/app/nosotros/page";

afterEach(() => vi.unstubAllGlobals());

it("sirve tres páginas distintas y ejemplos identificados antes de hidratar", async () => {
  const params = Promise.resolve({ industry: "bodegas-inventario" });
  const inventario = await generateMetadata({ params });
  const fichas = [
    ["/casos/bodegas-inventario", inventario, await Bodega({ params }), "Ejemplo con datos ficticios"],
    ["/servicios/videoanalitica", video, createElement(Video), "Simulación · Packing"],
    ["/nosotros", nosotros, createElement(Nosotros), "Diego López"],
  ] as const;
  expect(new Set(fichas.map(([,m]) => m.title)).size).toBe(3);
  for (const [path, meta, elemento, texto] of fichas) {
    expect(meta.alternates?.canonical).toBe("https://0kbot.com" + path);
    const html = renderToStaticMarkup(elemento);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain(texto);
    expect(html).toContain('href="/evaluacion');
  }
});

it("mantiene el rubro seleccionado al abrir la evaluación desde una guía", () => {
  for (const { slug } of rubros) {
    expect(sectores.some(s => s.slug === slug)).toBe(true);
    const html = renderToStaticMarkup(createElement(GuiaSector, { slug }));
    expect(html).toContain('href="/evaluacion#' + slug + '"');
  }
});

it("mide navegación sin declarar una reserva ni enviar respuestas", () => {
  const gtag = vi.fn();
  vi.stubGlobal("window", { gtag });
  trackCTAClick("evaluar", "hero");
  trackCTAClick("iniciar", "evaluacion");
  trackCTAClick("ver_propuesta", "evaluacion");
  trackCTAClick("abrir_agenda", "evaluacion_propuesta");
  trackCTAClick("abrir_agenda", "integradores_cctv");
  const nombres = gtag.mock.calls.map(([,nombre]) => nombre);
  expect(nombres.filter(n => n.startsWith("evaluacion_"))).toEqual([
    "evaluacion_entrada", "evaluacion_inicio", "evaluacion_propuesta", "evaluacion_clic_agenda",
  ]);
  expect(nombres).not.toContain("generate_lead");
});
