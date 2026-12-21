import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { rubros } from "@/components/home/rubros";
import { paquetes, rutaEvaluacion, sectores, seleccion } from "../oportunidades";
import { rutaCatalogo, rutaCaso } from "../rutas-oportunidad";

describe("Explorador por rubro", () => {
  it("solo lleva un rubro al evaluador cuando el visitante eligió uno válido", () => {
    for (const hash of ["", "#entrega", "#ninguno/tema/prueba"]) {
      expect(rutaEvaluacion(hash)).toBe("/evaluacion");
    }
    for (const s of sectores) {
      expect(rutaEvaluacion("#" + s.slug + "/tema/prueba")).toBe("/evaluacion#" + s.slug);
    }
  });

  it("mantiene tres situaciones por rubro y un respaldo visual local", () => {
    expect(new Set(sectores.map(r => r.slug)).size).toBe(12);
    for (const r of sectores) {
      expect(r.casos).toHaveLength(3);
      expect(existsSync("public/red/" + r.imagen + ".webp")).toBe(true);
      expect(existsSync("src/app" + r.recurso[0] + "/page.tsx")).toBe(true);
    }
  });

  it("conserva los casos de la portada", () => {
    for (const r of rubros) for (const p of r.problemas) {
      const { sector, caso } = seleccion(rutaCaso(r.slug, p.tema).slice(rutaCatalogo.length));
      expect(sector.slug).toBe(r.slug);
      expect(caso.problema).toBe(p.problema);
    }
  });

  it("recupera cada una de las 108 selecciones a partir de la URL", () => {
    const rutas = new Set<string>();
    for (const sector of sectores) for (const caso of sector.casos) for (const paquete of paquetes) {
      const ruta = rutaCaso(sector.slug, caso.tema, paquete.id);
      expect(seleccion(ruta.slice(rutaCatalogo.length))).toEqual({ sector, caso, paquete });
      rutas.add(ruta);
    }
    expect(rutas.size).toEqual(108);
  });

  it("separa el resultado a medir y el límite de la automatización en cada caso", () => {
    const casos = sectores.flatMap(r => r.casos);
    for (const k of ["propuesta", "datos", "indicador", "limite"] as const) {
      expect(new Set(casos.map(c => c[k])).size).toBe(36);
    }
  });

  it("descarta parámetros desconocidos", () => {
    expect(seleccion("#ninguno/extrano/otro")).toEqual(seleccion(""));
    expect(seleccion("#frio/desconocido/control").caso.tema).toBe("Lotes por vencer");
  });
});
