import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CompararPage from "@/app/comparar/page";
import IndustriaPage from "@/app/industria/page";
import HerramientasPage from "@/app/herramientas/page";
import CasosPage from "@/app/casos/page";
import CasoPage, { generateStaticParams } from "@/app/casos/[industry]/page";
import IaPage from "@/app/ia-para-pymes/page";
import { FUENTES_REDIRIGIDAS } from "@/lib/redirects.mjs";

function revisarUrl(url: string, pagina: string) {
  const destino = new URL(url, "https://0kbot.com");
  if (destino.origin !== "https://0kbot.com") return;
  const ruta = destino.pathname.replace(/\/$/, "") || "/";
  expect(FUENTES_REDIRIGIDAS.has(ruta), `${pagina}: ${url}`).toBe(false);
}

function revisarJson(valor: unknown, pagina: string): void {
  if (Array.isArray(valor)) valor.forEach((v) => revisarJson(v, pagina));
  else if (valor && typeof valor === "object") {
    for (const [clave, v] of Object.entries(valor)) {
      if ((clave === "url" || clave === "item") && typeof v === "string") revisarUrl(v, pagina);
      else revisarJson(v, pagina);
    }
  }
}

function revisarHtml(html: string, pagina: string) {
  for (const enlace of html.matchAll(/\bhref="([^"]+)"/g)) revisarUrl(enlace[1].replaceAll("&amp;", "&"), pagina);
  for (const bloque of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    revisarJson(JSON.parse(bloque[1]), pagina);
  }
}

describe("enlaces internos de páginas afectadas", () => {
  it("las tarjetas, enlaces y JSON-LD apuntan a rutas vigentes", async () => {
    for (const [ruta, pagina] of [
      ["/comparar", CompararPage], ["/industria", IndustriaPage],
      ["/herramientas", HerramientasPage], ["/casos", CasosPage],
      ["/ia-para-pymes", IaPage],
    ] as const) revisarHtml(renderToStaticMarkup(createElement(pagina)), ruta);

    const params = await generateStaticParams();
    expect(params.map((p) => p.industry).sort()).toEqual(["bodegas-inventario", "empresas-facilities", "empresas-servicios-tecnicos"]);
    for (const { industry } of params) {
      const pagina = await CasoPage({ params: Promise.resolve({ industry }) });
      revisarHtml(renderToStaticMarkup(pagina), `/casos/${industry}`);
    }
  });

  it("el artículo corregido no enlaza fuentes redirigidas", () => {
    const mdx = fs.readFileSync(path.join(process.cwd(), "src/content/blog/comprar-software-no-arregla-proceso-roto.mdx"), "utf8");
    for (const enlace of mdx.matchAll(/\]\((\/[^)\s]*)\)|\bhref=["'](\/[^"']*)["']/g)) {
      revisarUrl(enlace[1] ?? enlace[2], "comprar-software-no-arregla-proceso-roto.mdx");
    }
  });
});
