/**
 * Demo de dotación y turnos (datos sintéticos).
 *
 * Problema: cuántas personas contratar en cada franja (mañana, tarde, noche)
 * y con qué par de días libres, para cubrir la demanda mínima de cada día al
 * menor costo semanal.
 *
 * Modelo (programación lineal entera):
 *   x[f][s] = personas en la franja f cuyos 2 días libres consecutivos parten
 *             el día s (s = 0 lunes … 6 domingo). Cada una trabaja 5 días de
 *             8 horas = 40 horas semanales (bajo el tope legal de 42).
 *   min  Σ costo[f] · x[f][s]
 *   s.a. Σ_{s : trabaja(d, s)} x[f][s] ≥ demanda[d][f]   para cada día d y franja f
 *        x[f][s] ≥ 0 y entero
 *
 * Este archivo no depende del navegador: lo usan la página y las pruebas.
 */

export const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] as const;
export const FRANJAS = ["mañana", "tarde", "noche"] as const;
export const HORAS_TURNO = 8;
export const DIAS_TRABAJADOS = 5;
export const HORAS_SEMANA = HORAS_TURNO * DIAS_TRABAJADOS; // 40

/** demanda[d][f]: personas mínimas el día d en la franja f. */
export type Demanda = number[][];
/** costo semanal ficticio por persona en cada franja (la noche lleva recargo). */
export type Costos = [number, number, number];

export type Plan = {
  /** dotacion[f][s]: personas en la franja f con libres desde el día s. */
  dotacion: number[][];
  personas: number;
  costo: number;
  /** cobertura[d][f]: personas trabajando ese día y franja. */
  cobertura: number[][];
};

export const COSTOS_DEMO: Costos = [100, 100, 130];

export const ESCENARIOS: Record<string, { nombre: string; demanda: Demanda }> = {
  local: {
    nombre: "Local de comida",
    demanda: [
      [3, 4, 1],
      [3, 4, 1],
      [3, 5, 1],
      [4, 5, 2],
      [5, 7, 3],
      [6, 8, 3],
      [5, 6, 1],
    ],
  },
  atencion: {
    nombre: "Centro de atención",
    demanda: [
      [8, 6, 2],
      [9, 6, 2],
      [9, 7, 2],
      [8, 6, 2],
      [7, 5, 2],
      [4, 3, 1],
      [2, 2, 1],
    ],
  },
  packing: {
    nombre: "Packing en temporada",
    demanda: [
      [12, 10, 6],
      [12, 10, 6],
      [14, 12, 6],
      [14, 12, 8],
      [14, 12, 8],
      [10, 8, 4],
      [4, 4, 2],
    ],
  },
  seguridad: {
    nombre: "Seguridad privada 24/7",
    demanda: [
      [6, 6, 6],
      [6, 6, 6],
      [6, 6, 6],
      [7, 7, 7],
      [8, 9, 8],
      [9, 10, 9],
      [8, 8, 7],
    ],
  },
};

/** ¿Trabaja el día d quien tiene libres los días s y s+1? */
export function trabaja(d: number, s: number): boolean {
  return d !== s && d !== (s + 1) % 7;
}

const nombreVar = (f: number, s: number) => `x_${f}_${s}`;

/** Arma el modelo en formato LP (CPLEX), el que lee HiGHS. */
export function construirLP(demanda: Demanda, costos: Costos): string {
  const obj: string[] = [];
  for (let f = 0; f < 3; f++)
    for (let s = 0; s < 7; s++) obj.push(`${costos[f]} ${nombreVar(f, s)}`);

  const restricciones: string[] = [];
  for (let d = 0; d < 7; d++)
    for (let f = 0; f < 3; f++) {
      const terminos: string[] = [];
      for (let s = 0; s < 7; s++) if (trabaja(d, s)) terminos.push(nombreVar(f, s));
      restricciones.push(` cub_${d}_${f}: ${terminos.join(" + ")} >= ${Math.max(0, Math.floor(demanda[d][f]))}`);
    }

  const vars: string[] = [];
  for (let f = 0; f < 3; f++) for (let s = 0; s < 7; s++) vars.push(nombreVar(f, s));

  return [
    "Minimize",
    ` obj: ${obj.join(" + ")}`,
    "Subject To",
    ...restricciones,
    "Bounds",
    ...vars.map((v) => ` ${v} >= 0`),
    "General",
    ` ${vars.join(" ")}`,
    "End",
  ].join("\n");
}

/** Calcula cobertura, personas y costo de una dotación. */
export function evaluar(dotacion: number[][], costos: Costos): Plan {
  const cobertura = DIAS.map((_, d) =>
    FRANJAS.map((_, f) => dotacion[f].reduce((acc, n, s) => acc + (trabaja(d, s) ? n : 0), 0))
  );
  let personas = 0;
  let costo = 0;
  for (let f = 0; f < 3; f++)
    for (let s = 0; s < 7; s++) {
      personas += dotacion[f][s];
      costo += dotacion[f][s] * costos[f];
    }
  return { dotacion, personas, costo, cobertura };
}

export function cumpleDemanda(plan: Plan, demanda: Demanda): boolean {
  return plan.cobertura.every((fila, d) => fila.every((c, f) => c >= demanda[d][f]));
}

/**
 * Plan «de planilla»: la regla simple más común. En cada franja se contrata
 * para cubrir el día de más demanda todos los días: si el peak es P, hacen
 * falta ⌈P·7/5⌉ personas y se reparten los días libres en forma pareja.
 * Es una heurística ilustrativa: cumple la demanda, pero no aprovecha que la
 * demanda cambia en la semana. Con demanda pareja coincide con el óptimo.
 */
export function planDePlanilla(demanda: Demanda, costos: Costos): Plan {
  const dotacion = FRANJAS.map((_, f) => {
    const peak = Math.max(0, ...demanda.map((fila) => Math.floor(fila[f])));
    const total = Math.ceil((peak * 7) / DIAS_TRABAJADOS);
    // Rotación pareja: la persona k toma libres desde el día ⌊k·7/total⌋.
    const porInicio: number[] = Array(7).fill(0);
    for (let k = 0; k < total; k++) porInicio[Math.floor((k * 7) / total)] += 1;
    // Si el reparto deja algún día bajo el peak, se suma gente hasta cubrirlo
    // (así la comparación es justa: ambos planes cumplen la misma demanda).
    const cubre = (d: number) =>
      porInicio.reduce((acc, n, s) => acc + (trabaja(d, s) ? n : 0), 0);
    for (let guard = 0; guard < 1000; guard++) {
      const falta = DIAS.findIndex((_, d) => cubre(d) < peak);
      if (falta < 0) break;
      porInicio[(falta + 2) % 7] += 1; // libres dos días después del día corto
    }
    return porInicio;
  });
  return evaluar(dotacion, costos);
}

/** Lo que devuelve HiGHS (solo los campos que usamos). */
export type SolucionHighs = {
  Status: string;
  Columns: Record<string, { Primal: number }>;
};

/** Convierte la salida de HiGHS en un plan. */
export function leerSolucion(sol: SolucionHighs, costos: Costos): Plan | null {
  if (sol.Status !== "Optimal") return null;
  const dotacion = FRANJAS.map((_, f) =>
    DIAS.map((_, s) => Math.round(sol.Columns[nombreVar(f, s)]?.Primal ?? 0))
  );
  return evaluar(dotacion, costos);
}
