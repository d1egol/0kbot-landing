"use client";

import EjemploCaso from "@/components/home/EjemploCaso";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Compass, Workflow, Users, ChevronDown, Container, Factory,
  Fish, Forklift, HeartPulse, Mountain, RotateCcw, ShieldCheck, Snowflake, Sprout,
  Store, Truck, Utensils, type LucideIcon,
} from "lucide-react";
import { trackCTAClick } from "@/lib/analytics";
import { AGENDA_URL } from "@/lib/constants";
import { sectores, origenEvaluacion } from "@/lib/oportunidades";
import type { Sector } from "@/lib/madurez";
import { pantalla, type Opcion } from "@/lib/orientacion";
import s from "./madurez.module.css";

const iconos: Record<string, LucideIcon> = {
  logistica: Container, frio: Snowflake, transporte: Truck, agro: Sprout,
  alimentacion: Utensils, manufactura: Factory, comercio: Store, terreno: ShieldCheck,
  equipos: Forklift, servicios: HeartPulse, acuicultura: Fish, mineria: Mountain,
};

function escuchar(cambio: () => void) {
  window.addEventListener("hashchange", cambio);
  return () => window.removeEventListener("hashchange", cambio);
}
const leerRubro = () => window.location.hash.slice(1);
const inicio = () => "";

export default function Evaluacion() {
  const hash = useSyncExternalStore(escuchar, leerRubro, inicio);
  const { slug, sector, indice } = origenEvaluacion(hash);
  return (
    <div className={s.fondo}>
      {sector || slug === "otro" ? <Consulta key={hash} sector={sector} indice={indice} desdeIdeas={Boolean(sector && hash === sector.slug + "/ideas")} /> : (
        <div className={s.marco}>
          <header className={s.portada}>
            <p className={s.etiqueta}>Madurez digital e IA</p>
            <h1>¿Por dónde <em>partir?</em></h1>
            <p>Explora ideas o cuéntanos qué necesitas.</p>
          </header>
          <section className={s.panel} aria-labelledby="rubro">
            <h2 id="rubro">Elige tu rubro</h2>
            <div className={s.rubros}>
              {sectores.map(r => {
                const Icono = iconos[r.slug];
                return <a href={"#" + r.slug} key={r.slug}>
                  <Icono size={21} aria-hidden strokeWidth={1.65} />{r.nombre}
                </a>;
              })}
            </div>
            <a className={s.otro} href="#otro">Mi rubro es otro <ArrowRight size={16} aria-hidden /></a>
          </section>
        </div>
      )}
    </div>
  );
}

function Consulta({ sector, indice, desdeIdeas }: { sector?: Sector; indice: number; desdeIdeas: boolean }) {
  const [ruta, guardar] = useState<Opcion[]>(() => {
    if (desdeIdeas) {
      const ideas = pantalla({ tipo: "inicio" }, sector).opciones?.find(o => o.destino.tipo === "ideas");
      return ideas ? [ideas] : [];
    }
    if (!sector || indice < 0) return [];
    const opcion = pantalla({ tipo: "ideas" }, sector).opciones?.[indice];
    return opcion ? [opcion] : [];
  });
  const medido = useRef(false);
  useEffect(() => {
    if (indice >= 0 && !medido.current) {
      medido.current = true;
      trackCTAClick("iniciar", "evaluacion");
    }
  }, [indice]);
  const [copiado, copiar] = useState(false);
  const zona = useRef<HTMLDivElement>(null);
  const estado = ruta[ruta.length - 1]?.destino ?? { tipo: "inicio" };
  const vista = pantalla(estado, sector);
  const inicio = estado.tipo === "inicio";
  const final = Boolean(vista.pasos);
  const ideas = estado.tipo === "ideas";
  const Icono = sector ? iconos[sector.slug] : Compass;
  const rubro = sector?.nombre ?? "Otro rubro";
  const historial = ruta.map(o => o.texto);
  const resumen = [
    rubro, ...historial, "", [vista.titulo, vista.destacado].join(" "), vista.bajada,
    "Así te ayuda 0kbot",
    ...(vista.pasos ?? []).map((p, i) => (i+1) + ". " + p.titulo + " · " + p.paso),
    ...(vista.indicador ? ["Qué medir · " + vista.indicador] : []),
    ...(vista.reunion ? ["", "Reunión de 30 minutos sin costo", vista.reunion, AGENDA_URL] : []),
  ].join("\n");

  useEffect(() => {
    const titulo = zona.current?.querySelector<HTMLElement>("#pregunta");
    titulo?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [ruta]);

  function mover(nueva: Opcion[]) {
    copiar(false);
    guardar(nueva);
  }

  function avanzar(opcion: Opcion) {
    // Solo hitos de navegación. No se envían respuestas ni se atribuyen reservas al clic.
    if (opcion.agenda) {
      trackCTAClick("abrir_agenda", "evaluacion_directa");
    } else if (inicio) {
      trackCTAClick("iniciar", "evaluacion");
    } else if (opcion.destino.tipo === "resultado" || opcion.destino.tipo === "plan") {
      trackCTAClick("ver_propuesta", "evaluacion");
    }
    mover([...ruta, opcion]);
  }

  async function copiarResumen() {
    try {
      await navigator.clipboard.writeText(resumen);
      copiar(true);
    } catch {
      const campo = document.getElementById("texto-resumen") as HTMLTextAreaElement;
      campo.hidden = false;
      campo.select();
    }
  }

  return (
    <div ref={zona} className={[s.marco, !inicio && s.final, final && s.propuesta].filter(Boolean).join(" ")}>
      <header className={s.portada}>
        {!final && <>
          <p className={s.etiqueta}>Madurez digital e IA</p>
          <h1>¿Por dónde <em>partir?</em></h1>
        </>}
        <a href="#rubros" className={s.cambiar} aria-label={"Cambiar rubro. Actual, " + rubro}>
          <Icono size={18} aria-hidden />{rubro}<ChevronDown size={16} aria-hidden />
        </a>
        {final && <>
          <h1 id="pregunta" tabIndex={-1}>{vista.titulo} <em>{vista.destacado}</em></h1>
          <p className={s.bajada}>{vista.bajada}</p>
          <div className={s.invitacion}>
            <p className={s.etiqueta}>Reunión sin costo · 30 min</p>
            <p>{vista.reunion}</p>
          </div>
        </>}
        {!inicio && <>
          <a href={AGENDA_URL} target="_blank" rel="noopener noreferrer" className={s.agenda}
            onClick={() => trackCTAClick("abrir_agenda", final ? "evaluacion_propuesta" : "evaluacion_preguntas")}>
            {final ? "Revisar mi caso en 30 min" : "Agendar reunión"} <ArrowUpRight size={19} aria-hidden />
          </a>
          <p className={s.nota}>{!final && "30 minutos sin costo. "}Tus respuestas no se envían.</p>
        </>}
      </header>
      <section className={s.panel + (final ? " " + s.resultado : "")} aria-labelledby={final ? "ayuda-0kbot" : "pregunta"}>
        {"caso" in estado && !final && sector && <p className={s.contexto}>{sector.casos[estado.caso].tema}</p>}
        {final ? <h2 id="ayuda-0kbot" className={s.titulo}>Así te ayuda 0kbot</h2> :
          <h2 id="pregunta" className={s.titulo} tabIndex={-1}>{vista.titulo}</h2>}
        {vista.opciones && <>
          {ideas && <p className={s.ayuda}>Elige una para ver cómo empezar.</p>}
          <div className={s.opciones} role="group" aria-labelledby="pregunta">
            {vista.opciones.map((o, i) => {
              const texto = <span>{o.texto}{o.pista && <small>{o.pista}</small>}</span>;
              if (o.agenda) return (
                <a key={o.texto} href={AGENDA_URL} target="_blank" rel="noopener noreferrer"
                  onClick={() => avanzar(o)}>{texto}<ArrowUpRight aria-hidden size={20} /></a>
              );
              const Figura = inicio ? [Compass, Workflow, Users][i] : null;
              return <button type="button" key={o.texto} onClick={() => avanzar(o)}>
                {Figura && <Figura size={21} aria-hidden />}{texto}<ArrowRight size={18} aria-hidden />
              </button>;
            })}
          </div>
          {vista.salida && <button type="button" className={s.salida} onClick={() => avanzar(vista.salida!)}>
            {vista.salida.texto}
          </button>}
        </>}
        {vista.pasos && <>
          <ol>
            {vista.pasos.map((p, i) => (
              <li key={p.titulo}>
                <span className={s.numero} aria-hidden>0{i + 1}</span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.paso}</p>
                </div>
              </li>
            ))}
          </ol>
          {vista.indicador && <p className={s.metrica}>
            <strong>{estado.tipo === "resultado" && estado.medicion === 1 ? "Para comparar con tu indicador de cierre" : "Qué medir"}</strong>
            {vista.indicador}
          </p>}
          {"caso" in estado && sector && <EjemploCaso tema={sector.casos[estado.caso].tema} />}
          {vista.demo && <Link className={s.demo} href={vista.demo[0]} target="_blank" rel="noopener noreferrer">
            {vista.demo[1]} <ArrowUpRight size={16} aria-hidden />
          </Link>}
          <details className={s.resumen}>
            <summary>Mis respuestas</summary>
            {(vista.digital || vista.ia) && <dl className={s.niveles}>
              {vista.digital && <div><dt>Base digital</dt><dd>{vista.digital}</dd></div>}
              {vista.ia && <div><dt>Uso de IA</dt><dd>{vista.ia}</dd></div>}
            </dl>}
            {vista.pasos.some(p => p.motivo) && <div className={s.criterios}>
              <h3>¿Por qué estas prioridades?</h3>
              {vista.pasos.map(p => <p key={p.titulo}>
                <strong>{p.titulo}</strong> · {p.motivo}
                {p.enlace && <Link href={p.enlace} target="_blank" rel="noopener noreferrer">
                  Ver servicio <ArrowUpRight size={15} aria-hidden />
                </Link>}
              </p>)}
            </div>}
            <ul>{historial.map((respuesta, i) => <li key={i}>
              <button type="button" onClick={() => mover(ruta.slice(0, i))}>
                {respuesta}<span>Editar</span>
              </button>
            </li>)}</ul>
            <button type="button" className={s.copiar} onClick={copiarResumen} aria-live="polite">
              {copiado ? "Resumen copiado" : "Copiar respuestas y propuesta"}
            </button>
            <textarea hidden readOnly id="texto-resumen" aria-label="Copia el resumen" value={resumen} />
          </details>
        </>}
        <div className={s.controles}>
          {indice >= 0 && ruta.length === 1 ? <a href={"#" + sector?.slug + "/ideas"}><ArrowLeft size={16} aria-hidden /> Cambiar problema</a> :
          inicio ? <a href="#rubros"><ArrowLeft size={16} aria-hidden /> Cambiar rubro</a> :
            <button type="button" onClick={() => mover(ruta.slice(0,-1))}><ArrowLeft size={16} aria-hidden /> Volver</button>}
          {final ? <button type="button" onClick={() => { if (indice >= 0 && sector) window.location.hash = sector.slug; else mover([]); }}><RotateCcw size={15} aria-hidden /> Reiniciar</button> : <span>Sin registro</span>}
        </div>
      </section>
    </div>
  );
}
