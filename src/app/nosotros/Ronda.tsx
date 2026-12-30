"use client";

import { useEffect, useState } from "react";
import { Info, Pause, Play, Radio, RadioTower, RotateCcw, WifiOff } from "lucide-react";
import { escenarios, explicar, opciones, regla, reproducir, type Escenario } from "@/lib/ronda";
import { trackEvent } from "@/lib/analytics";
import css from "./nosotros.module.css";

// Los ejemplos oscilan entre 43 y 55 °C. Un hueco siempre interrumpe el trazo.
const alto = (valor: number) => (58 - valor) / 17 * 100;
const temperatura = (valor: number | null) => valor === null ? "Sin señal" : valor + " °C";

export default function Ronda() {
  const [caso, seleccionar] = useState<Escenario>("corte");
  const [paso, ir] = useState<number>(escenarios.corte.inicio);
  const [enCurso, ejecutar] = useState(false);
  const [sinIniciar, marcarInicio] = useState(true);
  const serie = reproducir(escenarios[caso].muestras);
  const lectura = serie[paso];
  const info = explicar(lectura);
  const ultimo = serie.length - 1;
  const Icono = lectura.valor === null ? WifiOff : lectura.abierta ? RadioTower : Radio;

  useEffect(() => {
    if (!enCurso) return;
    const id = window.setTimeout(() => {
      ir(paso + 1);
      if (paso + 1 === ultimo) ejecutar(false);
    }, 1350);
    return () => window.clearTimeout(id);
  }, [enCurso, paso, ultimo]);

  function mostrar(indice: number) {
    ejecutar(false);
    marcarInicio(false);
    ir(indice);
  }

  function reproducirRonda() {
    if (!enCurso && (sinIniciar || paso === ultimo)) ir(0);
    marcarInicio(false);
    ejecutar(!enCurso);
  }

  return <div className={css.banco}>
    <div className={css.opciones} role="group" aria-label="Elige una prueba">
      {opciones.map(k => <button key={k} type="button" aria-pressed={caso === k} aria-controls="registro-ronda"
        onClick={() => {
          seleccionar(k);
          mostrar(escenarios[k].inicio);
          marcarInicio(true);
          trackEvent("robots_escenario", { escenario: k });
        }}>{escenarios[k].nombre}</button>)}
    </div>
    <div id="registro-ronda" className={css.registro} data-abierta={lectura.abierta}>
      <div className={css.indicador}>
        <span><Icono aria-hidden size={18} /> {temperatura(lectura.valor)}</span>
        <span>Motor 01 · {paso} s</span>
      </div>
      <div className={css.traza} role="group" aria-label="Revisa las lecturas segundo a segundo">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" x2="100" y1={alto(regla.alta)} y2={alto(regla.alta)} stroke="#ffcb81" strokeDasharray="4 5" />
          {serie.map((p, i) => {
            const previo = serie[i - 1]?.valor;
            if (p.valor === null || previo == null) return null;
            return <line key={i} x1={(i - .5) * 100 / serie.length} y1={alto(previo)}
              x2={(i + .5) * 100 / serie.length} y2={alto(p.valor)} stroke="#78edd6" strokeWidth="2.5" />;
          })}
        </svg>
        {serie.map((p, i) =>
          <button key={i} type="button" aria-pressed={i === paso} onClick={() => mostrar(i)}
            aria-label={"Segundo " + i + ", " + temperatura(p.valor)} aria-controls="resumen-ronda">
            {p.valor === null ? <span className={css.hueco} aria-hidden>×</span>
              : <i style={{ top: alto(p.valor) + "%" }} aria-hidden><span className={p.valor < regla.alta ? css.debajo : undefined}>{p.valor}°</span></i>}
            <span className={css.tiempo} aria-hidden>{i} s</span>
          </button>)}
      </div>
      <div className={css.transporte}>
        <button type="button" onClick={reproducirRonda}>
          {enCurso ? <Pause aria-hidden size={15} /> : <Play aria-hidden size={15} fill="currentColor" />}
          {enCurso ? "Pausar" : paso === ultimo ? "Repetir" : sinIniciar || paso === 0 ? "Reproducir" : "Continuar"}
        </button>
        <button type="button" onClick={() => mostrar(0)} aria-label="Volver al primer segundo">
          <RotateCcw aria-hidden size={16} />
        </button>
        <span><i />Umbral {regla.alta} °C</span>
      </div>
      <div className={css.resumen} id="resumen-ronda" aria-live="polite" aria-atomic="true">
        <h3>{info.titulo}</h3>
        <p>{info.detalle}</p>
      </div>
      <details className={css.regla}>
        <summary><Info size={16} aria-hidden /> ¿Cómo se decide?</summary>
        <p>Dos lecturas seguidas de {regla.alta} °C o más abren un aviso. Tres de {regla.baja} °C o menos lo cierran.
          Un dato perdido interrumpe el conteo. Los límites son ficticios.</p>
      </details>
    </div>
  </div>;
}
