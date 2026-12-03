"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  COSTOS_DEMO,
  DIAS,
  ESCENARIOS,
  FRANJAS,
  HORAS_SEMANA,
  construirLP,
  leerSolucion,
  planDePlanilla,
  type Demanda,
  type Plan,
  type SolucionHighs,
} from "@/lib/demos/turnos";
import { trackEvent } from "@/lib/analytics";
import { ANALYTICS_EVENTS } from "@/lib/constants";

type Solver = { solve: (lp: string) => unknown };
type FabricaHighs = (opciones: { locateFile: (archivo: string) => string }) => Promise<Solver>;

/**
 * Carga HiGHS como script clásico desde /demos/highs.js (define el global
 * `Module`). No se importa el paquete para que webpack no empaquete su versión
 * ESM, que trae dependencias de Node.
 */
function cargarHighs(): Promise<Solver> {
  return new Promise((resolve, reject) => {
    const w = window as unknown as { Module?: FabricaHighs };
    const iniciar = () =>
      w.Module
        ? w.Module({ locateFile: (archivo) => `/demos/${archivo}` }).then(resolve, reject)
        : reject(new Error("HiGHS no definió Module"));
    if (w.Module) return iniciar();
    const script = document.createElement("script");
    script.src = "/demos/highs.js";
    script.async = true;
    script.onload = iniciar;
    script.onerror = () => reject(new Error("No se pudo cargar HiGHS"));
    document.head.appendChild(script);
  });
}
type Estado = "cargando" | "listo" | "resolviendo" | "error";

const copiar = (d: Demanda): Demanda => d.map((fila) => [...fila]);
const nombreFranja = (f: number) => FRANJAS[f][0].toUpperCase() + FRANJAS[f].slice(1);

export default function DemoTurnos() {
  const [escenario, setEscenario] = useState<string>("local");
  const [demanda, setDemanda] = useState<Demanda>(copiar(ESCENARIOS.local.demanda));
  const [estado, setEstado] = useState<Estado>("cargando");
  const [optimo, setOptimo] = useState<Plan | null>(null);
  const [planilla, setPlanilla] = useState<Plan | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const solverRef = useRef<Solver | null>(null);

  const resolver = useCallback((d: Demanda, origen: string) => {
    const solver = solverRef.current;
    if (!solver) return;
    setEstado("resolviendo");
    const t0 = performance.now();
    try {
      const sol = solver.solve(construirLP(d, COSTOS_DEMO)) as SolucionHighs;
      const plan = leerSolucion(sol, COSTOS_DEMO);
      setMs(Math.round(performance.now() - t0));
      setOptimo(plan);
      setPlanilla(planDePlanilla(d, COSTOS_DEMO));
      setEstado(plan ? "listo" : "error");
      trackEvent(ANALYTICS_EVENTS.DEMO_RUN, { demo: "turnos", origen, estado: sol.Status });
    } catch {
      setEstado("error");
    }
  }, []);

  useEffect(() => {
    trackEvent(ANALYTICS_EVENTS.DEMO_OPEN, { demo: "turnos" });
    let vivo = true;
    cargarHighs()
      .then((h) => {
        if (!vivo) return;
        solverRef.current = h;
        setEstado("listo");
        resolver(ESCENARIOS.local.demanda, "carga");
      })
      .catch(() => vivo && setEstado("error"));
    return () => {
      vivo = false;
    };
  }, [resolver]);

  function elegirEscenario(clave: string) {
    const d = copiar(ESCENARIOS[clave].demanda);
    setEscenario(clave);
    setDemanda(d);
    resolver(d, `escenario_${clave}`);
  }

  function cambiarCelda(d: number, f: number, valor: string) {
    const n = Math.max(0, Math.min(50, Math.floor(Number(valor) || 0)));
    const nueva = copiar(demanda);
    nueva[d][f] = n;
    setDemanda(nueva);
    setEscenario("propio");
    // El modelo resuelve en milisegundos: recalcular siempre evita mostrar un
    // plan calculado con otra demanda.
    resolver(nueva, "edicion");
  }

  const ahorro =
    optimo && planilla && planilla.costo > 0
      ? Math.round(100 * (1 - optimo.costo / planilla.costo))
      : null;

  return (
    <div className="space-y-10">
      {/* Rótulo permanente */}
      <div className="rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-body text-foreground">
        <strong>Demostración con datos sintéticos.</strong> Personas, demandas y costos son ficticios.
        No valida el cumplimiento laboral de tu empresa ni recomienda una dotación real.
      </div>

      {/* Paso 1: demanda */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">1 · La demanda</p>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              ¿Cuántas personas necesitas como mínimo en cada turno?
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Escenarios de ejemplo">
            {Object.entries(ESCENARIOS).map(([clave, esc]) => (
              <button
                key={clave}
                type="button"
                onClick={() => elegirEscenario(clave)}
                className={`px-3 py-1.5 rounded-md text-sm font-body border transition-colors ${
                  escenario === clave
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-primary/40 text-primary hover:bg-primary/5"
                }`}
              >
                {esc.nombre}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body border-collapse min-w-[520px]">
            <thead>
              <tr>
                <th className="text-left p-2 text-muted-foreground font-medium">Turno (8 h)</th>
                {DIAS.map((dia) => (
                  <th key={dia} className="p-2 text-muted-foreground font-medium">{dia}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FRANJAS.map((_, f) => (
                <tr key={f} className="border-t border-muted">
                  <td className="p-2 font-medium text-foreground">{nombreFranja(f)}</td>
                  {DIAS.map((dia, d) => (
                    <td key={dia} className="p-1">
                      <input
                        type="number"
                        min={0}
                        max={50}
                        inputMode="numeric"
                        aria-label={`Demanda ${dia} ${FRANJAS[f]}`}
                        value={demanda[d][f]}
                        onChange={(e) => cambiarCelda(d, f, e.target.value)}
                        className="w-14 mx-auto block text-center rounded-md border border-input bg-white px-1 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={() => resolver(demanda, "boton")}
          disabled={estado === "cargando" || estado === "resolviendo"}
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium font-body text-sm hover:bg-primary/90 transition-colors disabled:opacity-60"
        >
          {estado === "cargando" ? "Cargando el solver…" : estado === "resolviendo" ? "Resolviendo…" : "Calcular el plan óptimo"}
        </button>
        {estado === "error" && (
          <p className="text-sm text-destructive font-body">
            No se pudo cargar o resolver el modelo en este navegador. Prueba recargar la página.
          </p>
        )}
      </section>

      {/* Paso 2: resultado */}
      {optimo && planilla && (
        <section className="space-y-6" aria-live="polite">
          <div>
            <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">2 · El resultado</p>
            <h2 className="font-heading text-2xl font-bold text-foreground">Plan óptimo frente a la regla de planilla</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-primary/40 bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-body">Plan óptimo</p>
              <p className="font-heading text-3xl font-bold text-primary">{optimo.personas} personas</p>
              <p className="text-sm text-muted-foreground font-body">Costo semanal ficticio: {optimo.costo.toLocaleString("es-CL")}</p>
            </div>
            <div className="rounded-xl border border-muted bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-body">Regla de planilla</p>
              <p className="font-heading text-3xl font-bold text-foreground">{planilla.personas} personas</p>
              <p className="text-sm text-muted-foreground font-body">Costo semanal ficticio: {planilla.costo.toLocaleString("es-CL")}</p>
            </div>
            <div className="rounded-xl border border-muted bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-body">Diferencia en este ejemplo</p>
              <p className="font-heading text-3xl font-bold text-foreground">{ahorro !== null ? `${ahorro} %` : "—"}</p>
              <p className="text-sm text-muted-foreground font-body">
                Ambos planes cubren la misma demanda. Resuelto en {ms === null ? "—" : ms < 1 ? "menos de 1 ms" : `${ms} ms`} con HiGHS.
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground font-body max-w-3xl">
            <strong className="text-foreground">Regla de planilla</strong> (una heurística simple, para comparar): en cada turno se
            contrata para cubrir el día de más demanda todos los días, con los días libres repartidos en forma pareja. Cumple, pero
            no aprovecha que la demanda cambia durante la semana; con una demanda pareja da lo mismo que el óptimo. El modelo elige
            qué días libres le toca a cada persona para que sobre la menor cantidad de gente.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body border-collapse min-w-[520px]">
              <caption className="text-left text-muted-foreground pb-2">
                Cobertura del plan óptimo: personas trabajando / mínimo pedido
              </caption>
              <thead>
                <tr>
                  <th className="text-left p-2 text-muted-foreground font-medium">Turno</th>
                  {DIAS.map((dia) => (
                    <th key={dia} className="p-2 text-muted-foreground font-medium">{dia}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FRANJAS.map((_, f) => (
                  <tr key={f} className="border-t border-muted">
                    <td className="p-2 font-medium text-foreground">{nombreFranja(f)}</td>
                    {DIAS.map((dia, d) => {
                      const c = optimo.cobertura[d][f];
                      const r = demanda[d][f];
                      return (
                        <td key={dia} className={`p-2 text-center ${c > r ? "text-muted-foreground" : "text-foreground font-semibold"}`}>
                          {c}/{r}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {FRANJAS.map((_, f) => (
              <div key={f} className="rounded-lg border border-muted bg-white p-4">
                <p className="font-medium text-foreground font-body mb-2">
                  {nombreFranja(f)}: {optimo.dotacion[f].reduce((a, b) => a + b, 0)} personas
                </p>
                <ul className="text-sm text-muted-foreground font-body space-y-1">
                  {optimo.dotacion[f].map((n, s) =>
                    n > 0 ? (
                      <li key={s}>
                        {n} con libres {DIAS[s]} y {DIAS[(s + 1) % 7]}
                      </li>
                    ) : null
                  )}
                  {optimo.dotacion[f].every((n) => n === 0) && <li>Sin dotación</li>}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Paso 3: el modelo a la vista */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">3 · El modelo, a la vista</p>
          <h2 className="font-heading text-2xl font-bold text-foreground">Lo que resolvió el computador</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3 text-sm font-body text-foreground leading-relaxed">
            <p><strong>Qué se decide:</strong> cuántas personas van a cada turno y qué par de días libres seguidos tiene cada una (21 opciones).</p>
            <p><strong>Qué se busca:</strong> el menor costo semanal. La noche cuesta 30 % más (recargo ficticio).</p>
            <p><strong>Qué no se puede violar:</strong> cada día y turno debe tener al menos la gente pedida (21 restricciones). Cada persona trabaja 5 días de 8 horas: {HORAS_SEMANA} horas, bajo el tope de 42 horas semanales.</p>
            <p className="text-muted-foreground">En un proyecto real se agregan las reglas de tu operación: habilidades, preferencias, descansos dominicales, contratos part-time, costos reales.</p>
          </div>
          <pre className="text-xs font-mono bg-foreground text-white/90 rounded-lg p-4 overflow-x-auto leading-relaxed" aria-label="Formulación matemática">
{`min   Σ  costo[t] · x[t][s]
      t,s
s.a.  Σ  x[t][s]  ≥  demanda[d][t]   ∀ día d, turno t
    s: trabaja(d,s)
      x[t][s] ∈ {0, 1, 2, …}

x[t][s] = personas en el turno t
          con libres los días s y s+1`}
          </pre>
        </div>
      </section>
    </div>
  );
}
