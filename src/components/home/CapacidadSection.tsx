"use client";

import { useState, useSyncExternalStore } from "react";
import { estimar, procesos, indiceProceso, fueraDeRango, limites, minimos } from "@/lib/capacidad";
import AgendaDirecta from "@/components/ui/AgendaDirecta";

const campos = ["volumen", "minutos", "nuevo", "hora"] as const;
const fmt = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 2 });
const horas = (n: number) => fmt.format(n) + " h";
function valores(i: number) {
  const p = procesos[i];
  return { volumen: String(p.volumen), minutos: String(p.minutos), nuevo: String(p.nuevo), hora: "8000" };
}

function escuchar(cambio: () => void) {
  window.addEventListener("hashchange", cambio);
  return () => window.removeEventListener("hashchange", cambio);
}

function ejemploInicial() {
  return indiceProceso(window.location.hash);
}

export default function CapacidadSection() {
  const inicio = useSyncExternalStore(escuchar, ejemploInicial, () => 0);
  return <Simulacion key={inicio} inicio={inicio} />;
}

function Simulacion({ inicio }: { inicio: number }) {
  const [indice, elegir] = useState(inicio);
  const [v, editar] = useState(() => valores(inicio));
  const p = procesos[indice];
  const etiquetas = [p.tarea, "Minutos por tarea hoy", "Minutos por tarea como meta", "Costo por hora en CLP"];
  const r = campos.some(c => !v[c]) ? null :
    estimar(Number(v.volumen), Number(v.minutos), Number(v.nuevo), Number(v.hora));
  const invalido = campos.findIndex((c,i) => !v[c] || fueraDeRango(Number(v[c]), i));
  return (
    <section id="capacidad" aria-labelledby="titulo-capacidad" className="scroll-mt-16 bg-[#eff6ff] py-14 lg:py-20">
      <div className="container-content">
        <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Simulador de operación</p>
        <h1 id="titulo-capacidad" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
          ¿Dónde se van las horas de tu equipo?
        </h1>
        <p className="text-slate-600 mt-3 mb-8 max-w-2xl">Elige una tarea y ajusta el ejemplo con tus cifras. El cálculo se hace en tu navegador.</p>
        <div className="grid lg:grid-cols-2 overflow-clip rounded-2xl bg-white border border-blue-100 shadow-sm">
          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6" role="group" aria-label="Elegir proceso">
              {procesos.map((x, i) => (
                <button type="button" key={x.nombre} aria-pressed={i === indice}
                  onClick={() => {
                    if (indice !== i) {
                      history.replaceState(history.state, "", "#" + x.slug);
                      elegir(i);
                      editar({ ...valores(i), hora: v.hora });
                    }
                  }}
                  className="min-h-11 rounded-full px-2 sm:px-4 text-xs sm:text-sm font-semibold border border-blue-200 text-primary aria-pressed:bg-primary aria-pressed:text-white focus-visible:outline-offset-4">
                  {x.nombre}
                </button>
              ))}
            </div>
            <p className="text-sm mb-4 text-slate-600">Ejemplo ficticio · {p.tarea}</p>
            <div data-resumen aria-hidden="true" className="sticky top-16 z-10 mb-4 rounded-lg bg-blue-950 px-3 py-2 text-sm text-white lg:hidden">
              {r ? <>Tiempo recuperable al mes · <strong>{horas(r.capacidad)}</strong></> : "Revisa los datos del ejemplo"}
            </div>
            <div className="grid gap-4">
              {campos.map((c, i) => (
                <label key={c} className="flex items-center justify-between gap-3 text-sm font-medium text-slate-700">
                  <span>{etiquetas[i]}</span>
                  <input type="number" name={c} inputMode="numeric" min={minimos[i]}
                    max={c === "nuevo" ? Number(v.minutos) : limites[i]} step="1" required
                    value={v[c]} onChange={e => editar({ ...v, [c]: e.currentTarget.value })}
                    className="min-h-11 w-28 sm:w-32 shrink-0 border border-slate-300 invalid:border-rose-600 rounded-md px-2 text-right text-base tabular-nums text-slate-950 focus:outline-2 focus:outline-blue-700" />
                </label>
              ))}
            </div>
            <button type="button" onClick={() => editar(valores(indice))} className="mt-3 min-h-11 text-sm text-primary underline underline-offset-4">
              Restablecer ejemplo
            </button>
            <p className="mt-3 text-sm text-slate-600">Usa los minutos de trabajo de todas las personas que participan en una tarea. Excluye los tiempos de espera.</p>
          </div>
          <div className="bg-[#061635] bg-[radial-gradient(ellipse_at_top_right,#113c73,transparent_70%)] text-white p-5 sm:p-8 min-w-0">
            <div aria-live="polite" aria-atomic="true">
              {r ? (
                <>
                  <p className="text-sm text-sky-200">Tiempo que podrías recuperar al mes</p>
                  <p data-horas className="my-2 text-3xl sm:text-5xl font-bold tabular-nums break-words">{horas(r.capacidad)}</p>
                  <p data-valor className="text-slate-200 text-base break-words">Valor del tiempo recuperable · <strong>${fmt.format(r.valor)} CLP</strong></p>
                  <p data-supuesto className="mt-2 text-sm text-sky-100">
                    Supuesto de costo por hora · <strong>${fmt.format(Number(v.hora))} CLP</strong>.
                    {" "}La meta es ilustrativa. El tiempo valorizado no garantiza una baja en gastos ni incluye el costo de implementación.
                  </p>
                  <div aria-hidden="true" className="flex h-2 overflow-hidden rounded-full bg-sky-300 mt-6">
                    <div className="bg-blue-500 motion-safe:transition-[width]" style={{ width: (r.objetivo / r.actual) * 100 + "%" }} />
                  </div>
                  <div className="flex justify-between flex-wrap gap-2 mt-3 text-sm text-slate-200">
                    <span>Meta · {horas(r.objetivo)}</span><span>Tiempo actual · {horas(r.actual)}</span>
                  </div>
                </>
              ) : (
                <p role="alert" className="text-amber-100">{invalido < 0 ? "La meta debe ser igual o menor que el tiempo actual." : etiquetas[invalido] + " debe ser un número entero entre " + minimos[invalido] + " y " + fmt.format(limites[invalido]) + "."}</p>
              )}
            </div>
            <div className="border-t border-white/20 pt-5 mt-5 space-y-2">
              <h3 className="font-semibold text-sky-200">¿Qué podría hacer 0kbot?</h3>
              <p>{p.paso}</p>
              <p className="text-sm text-slate-200"><strong>Qué mediríamos contigo · </strong>{p.control}</p>
            </div>

            <AgendaDirecta location="capacidad"
              className="inline-flex mt-5 px-4 py-3 rounded-md bg-sky-300 text-slate-950 font-semibold text-sm hover:bg-sky-200">Agendar para revisar {p.nombre.toLowerCase()} ↗</AgendaDirecta>
          </div>
        </div>
      </div>
    </section>
  );
}
