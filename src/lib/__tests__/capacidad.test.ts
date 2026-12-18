import { describe, expect, it } from "vitest";
import { estimar, procesos } from "../capacidad";

describe("Escenarios mensuales de operación", () => {
  it("usa minutos de trabajo del equipo y valoriza una sola vez", () => {
    expect(estimar(80, 45, 15, 8000)).toEqual({actual: 60, objetivo: 20, capacidad: 40, valor: 320000});
  });
  it("no redondea las horas antes de valorizar", () => {
    expect(estimar(1, 2, 1, 8000)?.valor).toBe(133);
  });
  it("acepta una meta sin cambio, sin costo y sin trabajo manual", () => {
    expect(estimar(10, 30, 30, 9000)?.valor).toBe(0);
    expect(estimar(10, 30, 0, 0)).toEqual({actual: 5, objetivo: 0, capacidad: 5, valor: 0});
  });
  it("descarta metas mayores, datos incompletos y magnitudes fuera de rango", () => {
    for (const v of [[1,2,3,4],[0,1,0,1],[1,0,0,1],[1,1,-1,1],[1,1,0,-1],
      [1,1,0,NaN],[100001,3,1,0],[1,1441,0,0],[1,1,0,1000001],[2.5,1,0,1]]) {
      expect(estimar(v[0],v[1],v[2],v[3])).toBeNull();
    }
  });
  it("mantiene el balance en los ejemplos", () => {
    for (const p of procesos) {
      const r = estimar(p.volumen,p.minutos,p.nuevo,8000)!;
      expect(r.objetivo + r.capacidad).toBeCloseTo(r.actual);
    }
  });
});

