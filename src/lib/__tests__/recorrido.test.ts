import { afterEach, describe, expect, it, vi } from "vitest";
import { sectores, origenEvaluacion, rutaEvaluacion } from "../oportunidades";
import { evaluarCaso, rutaCaso } from "../rutas-oportunidad";
import { estimarPedido } from "../muestra";
import { pantalla } from "../orientacion";
import { trackCTAClick } from "../analytics";
import { rubros } from "@/components/home/rubros";

describe("Un caso desde la selección hasta la reunión", () => {
  for (const sector of sectores) {
    for (const caso of sector.casos) {
      it(sector.slug + " · " + caso.tema, () => {
        const catalogo = rutaCaso(sector.slug, caso.tema).split("#")[1];
        const url = rutaEvaluacion("#" + catalogo);
        expect(url).toBe(evaluarCaso(sector.slug, caso.tema));
        const desde = origenEvaluacion(url.split("#")[1]);
        expect(desde.sector).toBe(sector);
        expect(sector.casos[desde.indice]).toBe(caso);
        const opcion = pantalla({ tipo: "ideas" }, sector).opciones![desde.indice];
        expect(opcion.destino).toMatchObject({ tipo: "registro", caso: desde.indice });
        const salida = pantalla(opcion.destino, sector).salida!;
        expect(pantalla(salida.destino, sector).reunion).toBeTruthy();
      });
    }
  }
  it("todos los casos de portada tienen una invitación concreta y una evaluación", () => {
    for (const rubro of rubros) for (const p of rubro.problemas) {
      expect(p.reunion.length).toBeGreaterThan(30);
      expect(origenEvaluacion(evaluarCaso(rubro.slug,p.tema).split("#")[1]).indice).toBeGreaterThanOrEqual(0);
    }
  });
  it("no atribuye un interés a los enlaces inválidos o incompletos", () => {
    expect(origenEvaluacion("#logistica").indice).toBe(-1);
    expect(rutaEvaluacion("#frio/no-valido")).toBe("/evaluacion#frio");
    expect(rutaEvaluacion("#no-valido/pedidos")).toBe("/evaluacion");
  });
});

describe("Diagnóstico ilustrativo", () => {
  it("separa horas, costo mensual e inversión", () => {
    expect(estimarPedido(300)).toMatchObject({hoy:15,meta:9,horas:30,capacidad:240000,meses:3});
  });
  it("no ofrece un retorno si el costo mensual supera a la capacidad liberada", () => {
    expect(estimarPedido(30).meses).toBeNull();
  });
});

afterEach(() => vi.unstubAllGlobals());
it("cuenta una apertura por clic sin enviar datos ni declarar una reserva", () => {
  const dataLayer: unknown[] = [];
  vi.stubGlobal("window", { dataLayer });
  trackCTAClick("abrir_agenda", "evaluacion_propuesta");
  expect(dataLayer).toContainEqual({event: "agenda_clic",location: "evaluacion_propuesta"});
  expect(dataLayer.filter(e => (e as {event: string}).event === "agenda_clic")).toHaveLength(1);
  expect(JSON.stringify(dataLayer)).not.toMatch(/reserva|lead|correo|pallet|reunion_realizada/);
});
