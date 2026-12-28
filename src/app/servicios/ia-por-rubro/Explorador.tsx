"use client";

import EjemploCaso from "@/components/home/EjemploCaso";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import TrackedLink from "@/components/ui/TrackedLink";
import { ArrowUpRight, ArrowRight, ArrowDown, Snowflake, Forklift, Truck, Utensils, Factory, Shield, type LucideIcon, ChartNoAxesCombined, Database, Download, ShieldCheck } from "lucide-react";
import { paquetes, rutaEvaluacion, sectores, seleccion } from "@/lib/oportunidades";
import { rutaCaso } from "@/lib/rutas-oportunidad";
import type { Puerta } from "@/lib/servicios";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import s from "./catalogo.module.css";

const simbolos: Partial<Record<string, LucideIcon>> = {
  frio: Snowflake, equipos: Forklift, transporte: Truck, alimentacion: Utensils, manufactura: Factory, terreno: Shield,
};

export function IrAPaquetes() {
  function mostrar() {
    const destino = document.getElementById("punto");
    destino?.focus({ preventScroll: true });
    destino?.scrollIntoView({ block: "start" });
  }
  return <button type="button" className={s.saltar} onClick={mostrar}>Comparar los tres servicios <ArrowDown size={17} aria-hidden /></button>;
}

function escuchar(actualizar: () => void) {
  window.addEventListener("hashchange", actualizar);
  return () => window.removeEventListener("hashchange", actualizar);
}
const leer = () => window.location.hash;
const inicial = () => "";

function elegir(slug: string, tema: string, etapa: string) {
  window.location.hash = rutaCaso(slug, tema, etapa).split("#")[1];
}

export function IrAEvaluacion() {
  const hash = useSyncExternalStore(escuchar, leer, inicial);
  return <TrackedLink className={s.evaluar} href={rutaEvaluacion(hash)} ctaName="evaluar" location="catalogo">
    Evaluar mi operación <ArrowUpRight size={17} aria-hidden />
  </TrackedLink>;
}

export default function Explorador({ diagnostico }: { diagnostico: Puerta }) {
  const hash = useSyncExternalStore(escuchar, leer, inicial);
  const { sector, caso, paquete } = seleccion(hash);
  const Simbolo = simbolos[sector.slug];
  const cambio = (r: typeof sector) => elegir(r.slug, r.casos[0].tema, paquete.id);
  const condiciones = paquete.id === "diagnostico"
    ? diagnostico.desde + " + IVA · " + diagnostico.plazo
    : "Precio y plazo según alcance. Los acordamos antes de comenzar.";
  const prueba = paquete.id === "control" ? caso.limite
    : paquete.id === "prueba" ? "Indicador para comparar con la operación actual · " + caso.indicador + "."
    : "Revisamos la disponibilidad de datos sobre " + caso.datos.replace(/^[A-Z](?=[a-z])/, letra => letra.toLowerCase()) + ".";

  function descargar() {
    const texto = [
      "0kbot · " + sector.nombre, caso.problema, "", "Oportunidad para evaluar", caso.propuesta, "",
      "Registros de partida", caso.datos, "", "Indicador propuesto", caso.indicador, "",
      "Decisión humana", caso.limite, "", "Servicio sugerido · " + paquete.nombre, paquete.trabajo,
      paquete.entrega, paquete.criterio, condiciones, "", "Para la primera conversación",
      "¿Qué ocurrió la última vez? ¿Quién decidió y cuánto trabajo hubo que repetir?",
      "Basta con describir el caso. Evita compartir datos personales o confidenciales.",
      "", "Ver esta selección", window.location.origin + rutaCaso(sector.slug, caso.tema, paquete.id),
      "", "0kbot Consulting SpA · hola@0kbot.com", "Ejemplo de trabajo posible. Alcance sujeto a evaluación.",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff", texto], { type: "text/plain;charset=utf-8" }));
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "0kbot-" + sector.slug + "-" + paquete.id + ".txt";
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className={s.margen + " " + s.distribucion} aria-label="Explorar servicios por rubro">
      <div className={s.rubros}>
        <h2 className={s.paso}><span>01</span> Tu rubro</h2>
        <div className={s.lista} role="group" aria-label="Elige el rubro">
          {sectores.map(r => <button type="button" key={r.slug} aria-pressed={sector === r}
            aria-controls="casos" onClick={() => cambio(r)}>{r.nombre}<ArrowRight size={17} aria-hidden /></button>)}
        </div>
        <select aria-label="Tu rubro" value={sector.slug}
          onChange={e => cambio(sectores.find(r => r.slug === e.target.value)!)}>
          {sectores.map(r => <option key={r.slug} value={r.slug}>{r.nombre}</option>)}
        </select>
      </div>
      <div id="casos" className={s.casos}>
        <h2 className={s.paso}><span>02</span> ¿Qué te interesa resolver?</h2>
        <div className={s.temas} role="group" aria-label="Elige un caso">
          {sector.casos.map(c => <button key={c.tema} type="button" aria-pressed={caso === c}
            aria-controls="oportunidad" onClick={() => elegir(sector.slug, c.tema, paquete.id)}>{c.tema}</button>)}
        </div>
        <article id="oportunidad" aria-labelledby="pregunta">
          <div className={s.foto} data-simbolo={Simbolo ? "si" : undefined}>
            <Image src={"/red/" + sector.imagen + ".webp"} alt="" fill sizes="(max-width: 850px) 92vw, 60vw" priority />
            {Simbolo && <Simbolo aria-hidden strokeWidth={1.25} />}
            <div><p>{sector.nombre}</p><h3 id="pregunta" aria-live="polite" aria-atomic="true">{caso.problema}</h3></div>
          </div>
          <p className={s.propuesta}>{caso.propuesta}</p>
          <EjemploCaso tema={caso.tema} />
          <dl className={s.datos}>
            <div><dt><Database aria-hidden />Datos de partida</dt><dd>{caso.datos}</dd></div>
            <div><dt><ChartNoAxesCombined aria-hidden />Cómo medirlo</dt><dd>{caso.indicador}</dd></div>
            <div><dt><ShieldCheck aria-hidden />Quién decide</dt><dd>{caso.limite}</dd></div>
          </dl>
          <Link className={s.recurso} href={"/evaluacion#" + sector.slug}>Explorar otras oportunidades <ArrowRight aria-hidden size={18} /></Link>
          <Link href={sector.recurso[0]} className={s.recurso}>{sector.recurso[1]} <ArrowUpRight size={18} aria-hidden /></Link>
        </article>
        <section className={s.paquete} aria-labelledby="punto">
          <h2 className={s.paso} id="punto" tabIndex={-1}><span>03</span> ¿En qué punto estás?</h2>
          <p className={s.resumen}>{sector.nombre} · {caso.tema}</p>
          <div className={s.temas + " " + s.etapas} role="group" aria-label="Etapa del equipo">
            {paquetes.map(p => <button key={p.id} type="button" aria-pressed={p === paquete}
              aria-controls="entrega" onClick={() => elegir(sector.slug, caso.tema, p.id)}><span>{p.etapa}</span><strong>{p.id === "diagnostico" ? "Diagnóstico" : p.id === "prueba" ? "Prueba con casos" : "IA bajo control"}</strong></button>)}
          </div>
          <div className={s.oferta} id="entrega">
            <p className={s.marca}><span /> Servicio sugerido</p>
            <h3 aria-live="polite">{paquete.nombre}</h3>
            <p>{paquete.trabajo}</p>
            <p className={s.foco}><strong>{caso.tema} · </strong>{prueba}</p>
            <h4>Qué recibe tu equipo</h4>
            <p>{paquete.entrega} {paquete.criterio}</p>
            <p className={s.precio}>{condiciones}</p>
            {paquete.id === "diagnostico" && <details><summary>Condiciones del diagnóstico</summary><p>{diagnostico.detalle} <Link href="/#servicios">Ver cupos y condiciones →</Link></p></details>}
            <div className={s.acciones}>
              <AgendaDirecta className={s.cita} location={"ia_" + sector.slug + "_" + paquete.id}>Hablemos 30 minutos <ArrowUpRight size={18} aria-hidden /></AgendaDirecta>
              <button type="button" onClick={descargar}><Download size={17} aria-hidden /> Guardar ficha</button>
            </div>
            <small>En la primera reunión basta con describir un ejemplo. Guarda la ficha para revisarla con tu equipo.</small>
          </div>
        </section>
      </div>
    </section>
  );
}
