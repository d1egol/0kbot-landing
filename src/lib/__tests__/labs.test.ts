import { describe, it, expect } from "vitest";
import { puntos, recorrido, paletizado, reparto, cortes } from "../labs";

describe("0kbot Labs · ejemplos sintéticos", () => {
  it("conserva tiempos, pendiente y discrepancia por separado", () => {
    expect(recorrido(0).tiempo).toBe(0);
    expect(puntos.map(p => p.t)).toEqual([20, 40, 60, 80, 104, 124, 144, 164]);
    expect(recorrido(8)).toEqual({ visitados: 8, utiles: 7, cobertura: 0.875, tiempo: 164, pendientes: ["A3"], porRevisar: ["B1"] });
    expect(recorrido(5)).toEqual({ visitados: 5, utiles: 4, cobertura: 0.5, tiempo: 104, pendientes: ["A3", "B2", "B3", "B4"], porRevisar: ["B1"] });
    expect(recorrido(4).porRevisar).toEqual([]);
  });
  it.each([[0,40,38,3], [1,40,40,2], [2,39,39,1], [3,40,40,0]])("concilia turno %i", (caso,eventos,unicos,revision) => {
    expect(paletizado(caso)).toMatchObject({ ciclos:40, eventos, unicos, revision });
  });
  it("distingue código vacío, evento ausente y lectura duplicada", () => {
    expect(paletizado(0).filas[30].leido).toBe("");
    expect(paletizado(2).filas[30].leido).toBeNull();
    expect(paletizado(0).filas[16].estado).toBe("repetida");
    expect(paletizado(1).filas.filter(f => f.estado !== "ok").map(f => f.pos)).toEqual([8, 26]);
  });
  it("compara las mismas entregas con sus ventanas", () => {
    expect(reparto(false).map(p => p.atraso)).toEqual([0, 5, 0]);
    expect(reparto(true).map(p => p.atraso)).toEqual([0, 0, 0]);
    expect(reparto(true).map(p => p.nombre).sort()).toEqual(reparto(false).map(p => p.nombre).sort());
  });
  it("mantiene el pedido y respeta la longitud por barra", () => {
    expect(cortes(false)).toEqual([[6], [5,4], [3,2]]);
    expect(cortes(true)).toEqual([[6,4], [5,3,2]]);
  });
});
