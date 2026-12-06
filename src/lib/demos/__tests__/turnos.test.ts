import { describe, it, expect } from "vitest";
import highsLoader from "highs";
import {
  COSTOS_DEMO,
  ESCENARIOS,
  construirLP,
  cumpleDemanda,
  evaluar,
  leerSolucion,
  planDePlanilla,
  trabaja,
  type Demanda,
  type SolucionHighs,
} from "../turnos";

const highs = await highsLoader();

function resolver(demanda: Demanda) {
  const sol = highs.solve(construirLP(demanda, COSTOS_DEMO)) as unknown as SolucionHighs;
  return leerSolucion(sol, COSTOS_DEMO);
}

describe("modelo de turnos", () => {
  it("cada persona trabaja 5 días: 40 horas, bajo el tope de 42", () => {
    for (let s = 0; s < 7; s++) {
      const dias = [0, 1, 2, 3, 4, 5, 6].filter((d) => trabaja(d, s)).length;
      expect(dias).toBe(5);
    }
  });

  it("demanda cero da dotación cero", () => {
    const plan = resolver(Array.from({ length: 7 }, () => [0, 0, 0]));
    expect(plan?.personas).toBe(0);
  });

  it("demanda plana de 5 en una franja necesita exactamente 7 personas", () => {
    // 5 personas todos los días × 7 días = 35 turnos; cada persona hace 5 → 7.
    const demanda = Array.from({ length: 7 }, () => [5, 0, 0]);
    const plan = resolver(demanda);
    expect(plan?.personas).toBe(7);
    expect(plan && cumpleDemanda(plan, demanda)).toBe(true);
  });

  it("con demanda pareja la regla de planilla no inventa diferencia", () => {
    for (const n of [1, 2, 3, 4, 5, 6, 7, 9, 12]) {
      const demanda = Array.from({ length: 7 }, () => [n, 0, 0]);
      const optimo = resolver(demanda);
      const planilla = planDePlanilla(demanda, COSTOS_DEMO);
      expect(cumpleDemanda(planilla, demanda)).toBe(true);
      expect(planilla.personas).toBe(optimo!.personas);
    }
  });

  for (const [clave, esc] of Object.entries(ESCENARIOS)) {
    it(`escenario ${clave}: el óptimo cubre la demanda y no cuesta más que la planilla`, () => {
      const optimo = resolver(esc.demanda);
      const planilla = planDePlanilla(esc.demanda, COSTOS_DEMO);
      expect(optimo).not.toBeNull();
      expect(cumpleDemanda(optimo!, esc.demanda)).toBe(true);
      expect(cumpleDemanda(planilla, esc.demanda)).toBe(true);
      expect(optimo!.costo).toBeLessThanOrEqual(planilla.costo);
    });
  }

  it("escenario seguridad 24/7 existe, cubre demanda y mejora sobre la regla de planilla", () => {
    const esc = ESCENARIOS.seguridad;
    expect(esc).toBeDefined();
    const optimo = resolver(esc.demanda);
    const planilla = planDePlanilla(esc.demanda, COSTOS_DEMO);
    expect(optimo).not.toBeNull();
    expect(cumpleDemanda(optimo!, esc.demanda)).toBe(true);
    expect(optimo!.costo).toBeLessThan(planilla.costo);
  });

  it("evaluar cuenta cobertura por día", () => {
    const dot = [
      [1, 0, 0, 0, 0, 0, 0], // libres lunes y martes
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ];
    const plan = evaluar(dot, COSTOS_DEMO);
    expect(plan.cobertura[0][0]).toBe(0);
    expect(plan.cobertura[1][0]).toBe(0);
    expect(plan.cobertura[2][0]).toBe(1);
    expect(plan.costo).toBe(100);
  });
});
