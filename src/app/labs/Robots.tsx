"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, CircleAlert, Pause, Play, RotateCcw, ScanLine } from "lucide-react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { paletizado, puntos, pruebas, recorrido } from "@/lib/labs";
import { trackEvent } from "@/lib/analytics";
import Ronda from "../nosotros/Ronda";
import ronda from "../nosotros/nosotros.module.css";
import { useCaso } from "./useCaso";
import css from "./labs.module.css";

const casos = [
  {
    nombre: "Vivero", id: "vivero", titulo: "¿Ocho visitas son ocho inspecciones?",
    texto: "Un robot virtual fotografía cada lote. Elige un punto para ver qué requiere atención.",
    piloto: "Con el plano de tu vivero simulamos una ruta y la comparamos con tu ronda manual. Recibes un mapa de cobertura y tiempos.",
  },
  {
    nombre: "Paletizado", id: "paletizado", titulo: "¿Están las 40 cajas en su lugar?",
    texto: "Elige una caja. Compara el código del lector con la posición indicada en el pedido.",
    piloto: "Cruzamos pedidos y lecturas de un turno. Recibes las posiciones que conviene revisar antes del despacho y el motivo.",
  },
  {
    nombre: "Temperatura", id: "temperatura", titulo: "¿Qué pasa si se corta la señal?",
    texto: "Simula una falla de señal. Dos lecturas seguidas desde 50 °C activan un aviso en este ejemplo.",
    piloto: "Contrastamos lecturas históricas con la bitácora de mantenimiento. Recibes un recuento de falsas alarmas y eventos omitidos.",
  },
];

function Vivero() {
  const [limite, cambiar] = useState(8);
  const [paso, ir] = useState(8);
  const [activo, reproducir] = useState(false);
  const [foco, elegir] = useState(2);
  const informe = recorrido(paso);
  const actual = puntos[foco];
  const vista = foco < paso;
  const x = (i: number) => 16 + (i < 4 ? i : 7 - i) * 22.66;
  const y = (i: number) => i < 4 ? 39 : 61;
  const ruta = (n: number) => "3,39 " + puntos.slice(0, n).map((_, i) => x(i) + "," + y(i)).join(" ");

  useEffect(() => {
    if (!activo) return;
    const temporizador = window.setTimeout(() => {
      ir(paso + 1);
      elegir(paso);
      if (paso + 1 === limite) reproducir(false);
    }, puntos[paso].segundos * 53);
    return () => window.clearTimeout(temporizador);
  }, [activo, paso, limite]);

  function escenario(n: number) {
    cambiar(n);
    reproducir(false);
    ir(n);
    elegir(n === 8 ? 2 : 5);
  }

  function activar() {
    if (paso === limite) { ir(0); elegir(0); }
    reproducir(!activo);
  }

  return <div className={css.banco}>
    <div className={css.opciones} role="group" aria-label="Ruta simulada">
      {[8, 5].map(n => <button key={n} aria-pressed={limite === n} onClick={() => escenario(n)}>
        {n === 8 ? "Ronda completa" : "Interrumpir en B1"}
      </button>)}
    </div>
    <div className={css.monitor}>
      <div className={css.estado}>
        <span>{informe.utiles}/8 capturas útiles</span>
        <span>{paso} {paso === 1 ? "visita" : "visitas"} · {informe.tiempo} s</span>
      </div>
      <div className={css.cobertura}>
        <meter min={0} max={8} value={informe.utiles} aria-label="Capturas útiles de ocho planificadas" />
        <span>{String(informe.cobertura * 100).replace(".", ",")}% de cobertura</span>
      </div>
      <div className={css.plano} role="group" aria-label="Selecciona un punto del recorrido">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline points={ruta(8)} stroke="#839ac4" strokeDasharray="4 6" />
          <polyline points={ruta(paso)} stroke="#78edd6" />
        </svg>
        {puntos.map((p, i) => {
          const estado = i >= paso ? "pendiente" : !p.util ? "repetir" : p.revisar ? "revisar" : "útil";
          const Icono = estado === "repetir" ? RotateCcw : estado === "revisar" ? CircleAlert : Check;
          return <button key={p.punto} style={{ left: x(i) + "%", top: i < 4 ? "18%" : "82%" }}
            aria-label={p.punto + " · " + estado} title={p.punto + " · " + estado} data-estado={estado} aria-pressed={i === foco}
            onClick={() => { reproducir(false); elegir(i); }}>
            <i aria-hidden />
            <span>{p.punto}{i < paso && <Icono aria-hidden size={14} />}</span>
          </button>;
        })}
        <div aria-hidden className={css.robot} style={{ left: paso ? x(paso - 1) + "%" : "3%", top: (paso ? y(paso - 1) : 39) + "%" }}>
          <ScanLine size={16} />
        </div>
      </div>
      <div className={css.leyenda} aria-hidden>
        <span><Check size={14} /> Útil</span>
        <span><RotateCcw size={14} /> Repetir</span>
        <span><CircleAlert size={14} /> Revisar</span>
      </div>
      <div className={css.control}>
        <button onClick={activar}>
          {activo ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          {activo ? "Pausar" : paso === limite ? "Ver recorrido" : "Continuar"}
        </button>
        <span>{paso === limite ? "Por cubrir · " + informe.pendientes.join(", ") : "Recorrido acelerado"}</span>
      </div>
    </div>
    <p className={css.lectura} aria-live="polite">
      <b>{actual.punto}</b> {!vista ? "Pendiente de visita. Falta capturar este lote." : !actual.util ?
        "La foto no sirve para inspeccionar el lote. Repite la captura." : actual.revisar ?
        "Foto útil con una diferencia por confirmar. El encargado revisa el lote." :
        "Foto útil. El lote queda registrado en la ronda."}
    </p>
    {informe.porRevisar.length > 0 && foco !== 4 &&
      <button className={css.pendiente} onClick={() => { reproducir(false); elegir(4); }}>Revisar la diferencia en B1 <ArrowUpRight size={15} aria-hidden /></button>}
  </div>;
}

function Paletizado() {
  const [caso, cambiar] = useState(1);
  const [indice, elegir] = useState(7);
  const turno = paletizado(caso);
  const fila = turno.filas[indice];
  return <div className={css.banco}>
    <div className={css.opciones + " " + css.cuatro} role="group" aria-label="Situación de paletizado">
      {[1, 0, 2, 3].map(n => <button key={n} aria-pressed={caso === n}
        onClick={() => { cambiar(n); elegir(Math.max(0, paletizado(n).filas.findIndex(f => f.estado !== "ok"))); }}>
        {pruebas[n]}
      </button>)}
    </div>
    <div className={css.monitor}>
      <div className={css.estado}>
        <span>{turno.unicos} códigos únicos</span>
        <span>{turno.revision} por revisar</span>
      </div>
      <div className={css.cajas} role="group" aria-label="Elige una posición del pedido">
        {turno.filas.map((f, i) => <button key={i} aria-pressed={i === indice} data-alerta={f.estado !== "ok"}
          aria-label={"Posición " + f.pos + (f.estado === "ok" ? " correcta" : " por revisar")}
          onClick={() => elegir(i)}>{String(f.pos).padStart(2, "0")}</button>)}
      </div>
      <div className={css.control}>
        <span>{turno.ciclos} movimientos</span><span>{turno.eventos} registros del lector</span>
      </div>
    </div>
    <p className={css.lectura} aria-live="polite">
      <b>Pos. {fila.pos}</b> Se esperaba {fila.esperado}. {fila.leido === null ? "Falta el registro del lector. Verifica la señal." :
        !fila.leido ? "El lector registró el paso sin código. Repite la lectura." :
        fila.estado === "ok" ? "El código coincide." :
        caso === 0 ? "El código C17 aparece en las posiciones 17 y 24. Revisa ambas." :
        "El lector marcó " + fila.leido + ". Revisa el cruce entre 08 y 26."}
    </p>
  </div>;
}

export default function Robots() {
  const { indice, elegir } = useCaso(casos);
  const caso = casos[indice];
  return <section id="robots" className={css.robots} aria-labelledby="titulo-robots">
    {casos.map(c => <span className={css.ancla} key={c.id} id={c.id} aria-hidden />)}
    <div className={css.cabecera}>
      <h2 id="titulo-robots">0kbot Robots</h2>
      <div className={css.selector} role="group" aria-label="Pruebas de robótica">
        {casos.map((c, i) => <button key={c.id} aria-pressed={i === indice} onClick={() => {
          elegir(i);
          trackEvent("labs_robot", { escenario: c.id });
        }}>{c.nombre}</button>)}
      </div>
    </div>
    <div className={css.escena}>
      <div className={css.titulo}>
        <p className={css.rotulo}>Simulación · 0{indice + 1} / 03</p>
        <h3>{caso.titulo}</h3>
        <p>{caso.texto}</p>
      </div>
      <div className={css.prueba}>
        {indice === 0 ? <Vivero /> : indice === 1 ? <Paletizado /> :
          <div className={ronda.pagina + " " + ronda.robots + " " + css.motor}><Ronda /></div>}
      </div>
      <div className={css.piloto}>
        <strong>Qué recibirías en un piloto</strong>
        <p>{caso.piloto}</p>
        <AgendaDirecta location={"labs_" + caso.id} className={css.agenda}>Agendar 30 min sin costo <ArrowUpRight size={17} aria-hidden /></AgendaDirecta>
      </div>
    </div>
    <details className={css.nota}>
      <summary>¿Qué está probado y qué falta validar?</summary>
      <p>Simulamos rutas, cruzamos posiciones con lecturas y ensayamos alertas con 60.000 muestras sintéticas. Con una cámara de escritorio comprobamos que el detector puede contar dos veces un mismo objeto. Ajustamos el filtro y falta probarlo en terreno.</p>
      <p>En el vivero simulado, cada captura toma 16 segundos. Solo las fotos útiles cuentan para la cobertura. Una diferencia requiere confirmación humana. Aún falta validar el recorrido con un robot físico.</p>
      <p>En la primera reunión elegimos qué medir. Antes de iniciar el piloto acordamos datos, plazo, precio y criterio de éxito.</p>
    </details>
  </section>;
}
