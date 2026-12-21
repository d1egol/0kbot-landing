import { describe, expect, it } from "vitest";
import { proponer, type Tema } from "../ofertas";
import { sectores } from "../oportunidades";
import { pantalla } from "../orientacion";

const rubro = (slug: string) => sectores.find(s => s.slug === slug)!;

describe("Propuesta de 0kbot", () => {
  it("explica el reemplazo, la decisión del supervisor y cómo medir tiempo en terreno", () => {
    const p = proponer("tiempo", rubro("terreno"));
    expect(p.bajada).toContain("otro puesto");
    expect(p.pasos[0].paso).toContain("acreditación");
    expect(p.pasos[2].paso).toContain("supervisor");
    expect(p.indicador).toContain("Minutos");
    expect(p.reunion).toContain("ausencia");
    expect(p.demo?.[0]).toBe("/demos/turnos");
  });

  it("mantiene el buscador de pallets y adapta los apoyos a los datos y al uso de IA", () => {
    const sector = rubro("logistica");
    const caso = sector.casos.findIndex(c => c.tema === "Carga extraviada");
    const estado = { tipo: "resultado", caso, datos: 1, medicion: 1, ia: 1 } as const;
    const p = pantalla(estado, sector);
    expect(p.titulo).toContain("pallet");
    expect(p.bajada).toContain("zona confirmada");
    expect(p.pasos!.map(a => a.paso).join(" ")).toMatch(/lecturas.+TI.+recepción/);
    expect(p.reunion).toContain("pallet");
    expect(p.indicador).toContain("carga");
    const avanzada = pantalla({ ...estado, datos: 2, medicion: 2, ia: 3 }, sector);
    expect(avanzada.titulo).toBe(p.titulo);
    expect(avanzada.pasos![0].titulo).toBe("Buscador de carga");
    expect(avanzada.pasos![1].titulo).toContain("respaldo");
  });

  it("adapta el taller y la excepción a cada rubro, incluso sin elegir industria", () => {
    const ejercicios = new Set<string>();
    for (const s of [...sectores, undefined]) {
      const p = proponer("aprender", s);
      ejercicios.add(p.bajada);
      expect(p.pasos[2].titulo).toContain("Plantilla");
      expect(p.reunion).toContain("taller");
    }
    expect(ejercicios.size).toBe(sectores.length + 1);
    expect(proponer("aprender", rubro("terreno")).bajada).toContain("bitácora");
    expect(proponer("aprender", rubro("logistica")).bajada).toContain("guía");
  });

  it("presenta beneficios, reunión y una métrica en cada salida rápida", () => {
    const temas: Tema[] = ["tiempo","datos","errores","aprender","elegir","revisar","explorar","proyecto"];
    for (const s of [...sectores, undefined]) for (const tema of temas) {
      const p = proponer(tema, s);
      expect(p.destacado && p.bajada && p.reunion && p.indicador).toBeTruthy();
      expect(new Set(p.pasos.map(i => i.titulo)).size).toBe(3);
    }
  });

  it("ofrece una invitación distinta para cada caso, incluso al omitir el diagnóstico", () => {
    const invitaciones = new Set<string>();
    for (const s of sectores) for (const [caso, ejemplo] of s.casos.entries()) {
      const p = pantalla({ tipo: "resultado", caso, datos: null, medicion: null, ia: null }, s);
      expect(p.titulo).not.toBe(ejemplo.tema);
      expect(p.indicador).toBe(ejemplo.indicador);
      expect(p.reunion).toBeTruthy();
      invitaciones.add(p.reunion!);
      expect(p.digital).toBeNull();
      expect(p.ia).toBeNull();
    }
    expect(invitaciones.size).toBe(36);
  });
});
