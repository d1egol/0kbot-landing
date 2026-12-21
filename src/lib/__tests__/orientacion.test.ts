import { describe, expect, it } from "vitest";
import { sectores } from "../oportunidades";
import { pantalla, type Estado } from "../orientacion";
import { orientar } from "../madurez";

const inicio: Estado = { tipo: "inicio" };
const fabrica = sectores.find(s => s.slug === "manufactura")!;

describe("Orientación por intención", () => {
  it("permite ir a la agenda, obtener ideas o pedir apoyo sin dar datos técnicos", () => {
    const [explorar, mejorar, ayuda, reunion] = pantalla(inicio, fabrica).opciones!;
    expect(reunion.agenda).toBe(true);
    expect(pantalla(reunion.destino, fabrica).pasos).toHaveLength(3);
    expect(pantalla(explorar.destino, fabrica).opciones).toHaveLength(3);
    for (const rama of [mejorar,ayuda]) {
      const p = pantalla(rama.destino, fabrica);
      expect(pantalla(p.salida!.destino, fabrica).pasos).toHaveLength(3);
      for (const o of p.opciones!.slice(0,3)) {
        const r = pantalla(o.destino,fabrica);
        expect(r.pasos).toHaveLength(3);
        expect(r.ia).toBeUndefined();
      }
    }
  });

  it("ofrece alternativas si la industria no aparece", () => {
    const v = pantalla({ tipo: "ideas" });
    for (const o of v.opciones!) expect(pantalla(o.destino).pasos).toHaveLength(3);
  });

  it("omite la medición sin registro y deja abiertas las respuestas desconocidas", () => {
    const pasos = pantalla({ tipo: "ideas" }, fabrica).opciones!;
    const registro = pantalla(pasos[0].destino, fabrica);
    expect(registro.opciones![0].destino.tipo).toBe("uso");
    expect(registro.opciones![1].destino.tipo).toBe("medida");
    const salto = pantalla(registro.salida!.destino, fabrica);
    expect(salto.digital).toBeNull();
    expect(salto.ia).toBeNull();
    expect(salto.pasos).toHaveLength(3);
    expect(orientar(fabrica,0,2,null,null).digital).toBe("Con registros");
  });

  it("todas las ramas acaban con tres acciones distintas y permiten terminar antes", () => {
    function probar(e: Estado, sector: typeof fabrica | undefined, n: number) {
      expect(n).toBeLessThanOrEqual(6);
      const p = pantalla(e,sector);
      if (p.pasos) {
        expect(p.pasos).toHaveLength(3);
        expect(new Set(p.pasos.map(t => t.titulo)).size).toBe(3);
        expect(p.pasos.every(t => t.paso && t.titulo)).toBe(true);
        return;
      }
      expect(p.opciones?.length).toBeGreaterThan(0);
      for (const o of p.opciones!) probar(o.destino,sector,n+1);
      if (e.tipo !== "inicio") {
        expect(pantalla(p.salida!.destino,sector).pasos).toHaveLength(3);
        probar(p.salida!.destino,sector,n+1);
      }
    }
    for (const s of [...sectores,undefined]) probar(inicio,s,0);
  });
});
