import { describe, expect, it } from "vitest";
import { evaluarMadurez, objetivo } from "../madurez";
import { sectores, seleccion } from "../oportunidades";
import { rutaCatalogo } from "../rutas-oportunidad";

const frio = sectores.find(s => s.slug === "frio")!;

describe("Madurez digital e IA", () => {
  it("valida las 1.296 combinaciones de rubro, objetivo, datos, medición e IA", () => {
    let total = 0;
    for (const sector of sectores) for (const [i, caso] of sector.casos.entries()) {
      expect(objetivo(caso).length).toBeLessThan(48);
      for (const d of [0,1,2]) for (const m of [0,1,2]) for (const a of [0,1,2,3]) {
        const r = evaluarMadurez(sector, [i, d, m, a]);
        expect(r.caso).toBe(caso);
        expect(r.prioridades).toHaveLength(3);
        expect(new Set(r.prioridades.map(p => p.titulo)).size).toEqual(3);
        expect(r.prioridades.some(p => p.titulo === objetivo(caso))).toBe(true);
        for (const p of r.prioridades) {
          expect(p.paso && p.motivo).toBeTruthy();
          expect(seleccion(p.enlace.slice(rutaCatalogo.length)).caso).toBe(caso);
        }
        if (a === 2) expect(r.prioridades[0].tipo).toBe("control");
        if (d < 2) expect(r.prioridades.some(p => p.tipo === "datos")).toBe(true);
        total++;
      }
    }
    expect(total).toBe(1296);
  });

  it("distingue preparación digital de uso de IA", () => {
    const r = evaluarMadurez(frio,[0,0,0,3]);
    expect(r.digital).toBe("Inicial");
    expect(r.ia).toBe("Uso supervisado");
    expect(r.prioridades[0].tipo).toBe("datos");
  });

  it("adapta la prioridad a los datos y al uso compartido", () => {
    const tipos = (d: number, m: number, a: number) =>
      evaluarMadurez(frio,[1,d,m,a]).prioridades.map(p => p.tipo);
    expect(tipos(0,0,0)).toEqual(["datos","medicion","caso"]);
    expect(tipos(0,0,2)).toEqual(["control","datos","caso"]);
    expect(tipos(2,2,3)).toEqual(["caso","respaldo","retorno"]);
    expect(tipos(2,1,0)).toEqual(["caso","medicion","prueba"]);
    expect(tipos(2,2,1)).toEqual(["control","caso","retorno"]);
  });

  it("no mezcla dos objetivos de una misma industria", () => {
    const r = evaluarMadurez(frio, [1,1,1,2]);
    expect(r.prioridades[0].paso).toContain("Calidad");
    expect(r.prioridades[1].paso).toContain("cámara");
    expect(r.prioridades[2].paso).toContain("alarma");
  });

  it("rechaza evaluaciones incompletas y respuestas fuera de rango", () => {
    for (const r of [[], [0], [0,0,1], [-1,0,0,1], [1,0,0,4], [1,1.5,0,1], [1,1,1,1,1]]) {
      expect(() => evaluarMadurez(frio,r)).toThrow();
    }
  });
});
