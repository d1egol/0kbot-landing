"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, BellRing, Eye, Radio, RotateCcw, WifiOff, Zap } from "lucide-react";
import { casosSensor, disparador, estadoSensor, formato, opciones, pasosSensor, type CasoSensor } from "@/lib/senales";
import { trackEvent } from "@/lib/analytics";
import TrackedLink from "@/components/ui/TrackedLink";
import css from "./senales.module.css";

export default function Senales({ inicial = "frio" }: { inicial?: CasoSensor }) {
  const [clave, elegir] = useState(inicial);
  return (
    <section className={css.seccion} id="sensores" aria-labelledby="titulo-senales">
      <div className={css.cabecera}>
        <div>
          <p className={css.leyenda}>Simulación interactiva</p>
          <h2 id="titulo-senales">Del sensor a la acción.</h2>
        </div>
        <div className={css.selector} role="group" aria-label="Proceso a simular">
          {opciones.map(k => <button key={k} type="button" aria-pressed={clave === k}
            aria-controls="ejemplo-sensor" onClick={() => {
              elegir(k);
              trackEvent("sensor_caso", { caso: k });
            }}>{casosSensor[k].nombre}</button>)}
        </div>
      </div>
      <Ejemplo key={clave} clave={clave} />
    </section>
  );
}

function Ejemplo({ clave }: { clave: CasoSensor }) {
  const c = casosSensor[clave];
  const [medicion, leer] = useState<number>(c.normal);
  const [conectado, conectar] = useState(true);
  const [alternativa, comparar] = useState(false);
  const [retiro, registrar] = useState(0);
  const valor = conectado ? medicion : null;
  const estado = estadoSensor(clave, valor);
  const paso = pasosSensor(clave, valor, alternativa, retiro);
  const lectura = valor === null ? "—" : formato(clave, valor);
  const alerta = estado === "alerta";
  const prevista = alerta && clave === "packing" && alternativa;
  const regla = (c.inclusivo ? "Alerta ≥ " : "Alerta > ") + formato(clave, c.limite);
  const items = [
    { icono: Eye, titulo: "Detección", texto: paso.detecta },
    { icono: BellRing, titulo: "Alerta", texto: paso.aviso },
    { icono: Zap, titulo: "Acción automática", texto: paso.accion },
  ];

  function cambiar(nivel: number) {
    leer(nivel);
    if (estadoSensor(clave, nivel) !== "alerta") comparar(false);
    registrar(0);
  }

  function simularCambio() {
    if (clave === "bodega") {
      registrar(medicion);
      leer(0);
    } else comparar(!alternativa);
    trackEvent("sensor_comparacion", { caso: clave });
  }

  function probar() {
    const siguiente = !conectado || alerta ? c.normal : c.ejemplo;
    conectar(true);
    cambiar(siguiente);
    trackEvent("sensor_prueba", { caso: clave, estado: estadoSensor(clave, siguiente) });
  }

  return (
    <div id="ejemplo-sensor" className={css.ejemplo} data-estado={prevista ? "pausa" : estado}>
      <div className={css.entrada}>
        <div className={css.foto}>
          <Image src={"/visual/" + c.foto + ".webp"} alt={c.alt} width={1280} height={720}
            sizes="(max-width: 780px) 90vw, 46vw" />
          <div className={css.estado}><i />{paso.titulo}</div>
          <i key={estado} className={css.marca} aria-hidden style={{ left: c.punto[0], top: c.punto[1] }} />
          <div className={css.medida}>
            <span>{c.fuente} · {c.lugar}</span>
            <output htmlFor="nivel-sensor" aria-live="off">{lectura}</output>
          </div>
        </div>
        <div className={css.escala}>
          <label htmlFor="nivel-sensor">{c.lectura}</label>
          <span id="regla-sensor">{regla}</span>
        </div>
        <div className={css.control} style={{
          "--nivel": medicion / c.max * 100 + "%",
          "--limite": c.limite / c.max * 100 + "%",
        } as CSSProperties}>
          <input type="range" id="nivel-sensor" min={0} step={c.paso} max={c.max} value={medicion}
            aria-describedby="regla-sensor" aria-valuetext={conectado ? lectura : "Sin señal"} disabled={!conectado}
            onChange={e => cambiar(e.currentTarget.valueAsNumber)} />
        </div>
        <div className={css.controles}>
          <button type="button" onClick={probar}>
            {alerta || !conectado ? <><RotateCcw size={16} aria-hidden /> Reiniciar</> :
              <><Zap size={17} aria-hidden />{disparador(clave)}</>}
          </button>
          <button type="button" onClick={() => {
            conectar(!conectado);
            trackEvent("sensor_conexion", { caso: clave, conectado: Number(!conectado) });
          }}>
            {conectado ? <><WifiOff size={18} aria-hidden />Cortar señal</> :
              <><Radio size={18} aria-hidden />Reconectar</>}
          </button>
        </div>
      </div>
      <div className={css.salida}>
        <div role="status" className="sr-only" aria-atomic="true">
          {c.nombre}. {lectura}. {paso.titulo}. {paso.detecta} {paso.aviso} {paso.accion} {paso.criterio}
        </div>
        <ol key={paso.titulo + alternativa} className={css.pasos}>
          {items.map(({icono: Icono, titulo, texto}) =>
            <li key={titulo}>
              <span><Icono size={21} strokeWidth={1.7} aria-hidden /></span>
              <div><h3>{titulo}</h3><p>{texto}</p></div>
            </li>
          )}
        </ol>
        <div className={css.pie}>
          <p>{paso.criterio}</p>
          {paso.comparar && <button type="button" onClick={simularCambio}>{paso.comparar} <RotateCcw size={15} aria-hidden /></button>}
          <TrackedLink href={c.url} ctaName={clave} location="simulacion_senales" prefetch={false}>
            {c.enlace} <ArrowUpRight size={17} aria-hidden />
          </TrackedLink>
        </div>
      </div>
      <div className={css.nota}>
        <span>Datos y acciones simulados · Imágenes con IA</span>
        <details>
          <summary>Experiencia en terreno</summary>
          <p>Antes de fundar 0kbot, Diego López participó en la instalación de cámaras y una sala de CCTV en una operación portuaria.</p>
          <TrackedLink href="/nosotros#equipo" ctaName="equipo" location="terreno">Conocer a Diego →</TrackedLink>
          <TrackedLink href="/servicios/videoanalitica" ctaName="video" location="terreno">Probar videoanalítica →</TrackedLink>
        </details>
      </div>
    </div>
  );
}
