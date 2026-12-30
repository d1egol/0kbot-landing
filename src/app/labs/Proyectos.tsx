"use client";

import { useState } from "react";
import { ArrowUpRight, AudioLines, Check, Clock3, FileSearch, Route, Scissors } from "lucide-react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { cortes, reparto } from "@/lib/labs";
import { trackEvent } from "@/lib/analytics";
import { useCaso } from "./useCaso";
import css from "./labs.module.css";

const proyectos = [
  {
    id: "rutas", nombre: "Rutas de reparto", icono: Route, titulo: "¿A quién conviene entregar primero?",
    alcance: "Partimos con un día de pedidos de tu planilla o ERP. Comparamos dos rutas por vehículo y estimamos atrasos y kilómetros.",
    estados: ["Orden de ingreso", "Priorizar horarios"],
  },
  {
    id: "cortes", nombre: "Corte de material", icono: Scissors, titulo: "¿Puedes fabricar el mismo pedido con menos material?",
    alcance: "Preparamos un plan de corte por barra o rollo. Lo comparamos con el consumo y los sobrantes de tu taller.",
    estados: ["En orden", "Combinar cortes"],
  },
  {
    id: "radar", nombre: "Radar de licitaciones", icono: FileSearch, titulo: "¿Vale la pena preparar una oferta?",
    alcance: "Filtramos compras públicas por tu especialidad. Recibes una lista corta con plazos, requisitos y referencias a las bases.",
    estados: ["Sin respaldo", "Con respaldo"],
  },
  {
    id: "minutas", nombre: "Minutas locales", icono: AudioLines, titulo: "¿Quién quedó de hacer qué?",
    alcance: "Probamos la transcripción en tu equipo con una reunión autorizada. Recibes acuerdos y tareas para revisar antes de compartir.",
    estados: ["Conversación", "Ver minuta"],
  },
];

const hora = (n: number) => (n >= 60 ? "10" : "09") + ":" + String(n % 60).padStart(2, "0");

function Ejemplo({ id, ajuste }: { id: string; ajuste: boolean }) {
  if (id === "rutas") {
    const paradas = reparto(ajuste);
    const aTiempo = paradas.filter(p => !p.atraso).length;
    return <>
      <strong>{aTiempo} de 3 entregas a tiempo</strong>
      <ol className={css.ruta}>
        {paradas.map((p, i) => <li key={p.nombre} data-tarde={!!p.atraso}>
          <b>{i + 1}</b><span>{p.nombre}<small>Límite {hora(p.limite)}</small></span>
          <span>{hora(p.minutos)}</span>
          {p.atraso ? <span><Clock3 aria-hidden size={15} /> +{p.atraso} min</span> : <span><Check aria-hidden size={15} /> A tiempo</span>}
        </li>)}
      </ol>
      <p>Salida a las 09:00. Traslados fijos y 10 minutos de atención por parada.</p>
    </>;
  }
  if (id === "cortes") {
    const barras = cortes(ajuste);
    return <>
      <strong>{barras.length} barras de 10 m</strong>
      <div className={css.barras}>
        {barras.map((barra, i) => <div key={i}>
          {barra.map(largo => <span key={largo} style={{ width: largo * 10 + "%" }}>{largo} m</span>)}
        </div>)}
      </div>
      <p>Pedido de 20 m · {barras.length * 10 - 20} m de sobrante. El ejemplo omite el espesor del corte.</p>
    </>;
  }
  if (id === "radar") return <>
    <strong>{ajuste ? "Pasar a revisión comercial" : "Falta acreditar experiencia"}</strong>
    <dl>
      <dt>Compra simulada</dt><dd>Mantención de sensores</dd>
      <dt>Bases · punto 4.2</dt><dd>Dos contratos similares acreditados</dd>
      <dt>Documentos disponibles</dt><dd>{ajuste ? "2 respaldos para validar" : "0 respaldos"}</dd>
    </dl>
    <p>{ajuste ? "El equipo revisa que los respaldos cumplan las bases y decide si oferta." : "Antes de cotizar, pide los certificados al equipo de proyectos."}</p>
  </>;
  return <>
    <strong>{ajuste ? "Un acuerdo y un pendiente" : "Reunión de operaciones"}</strong>
    {ajuste ? <dl>
      <dt>Responsable · Paula</dt><dd>Enviar el plano el jueves</dd>
      <dt>Por definir</dt><dd>Quién validará los accesos y en qué fecha</dd>
    </dl> : <dl>
      <dt>Paula · 02:14</dt><dd>«Yo les envío el plano el jueves».</dd>
      <dt>Andrés · 02:21</dt><dd>«Nos queda definir quién valida los accesos».</dd>
    </dl>}
    <p>Ejemplo escrito de una minuta. La demo funciona sin micrófono.</p>
  </>;
}

export default function Proyectos() {
  const { indice, elegir } = useCaso(proyectos);
  const [ajuste, ajustar] = useState(false);
  const p = proyectos[indice];
  return <section className={css.proyectos} id="proyectos" aria-labelledby="titulo-proyectos">
    {proyectos.map(c => <span className={css.ancla} key={c.id} id={c.id} aria-hidden />)}
    <div className={css.cabecera}>
      <h2 id="titulo-proyectos">Otros proyectos</h2>
      <p>Prototipos propios · Datos ficticios</p>
    </div>
    <div className={css.catalogo} role="group" aria-label="Explorar proyectos de 0kbot">
      {proyectos.map(({ id, icono: Icono, nombre }, i) =>
        <button key={id} aria-pressed={indice === i} onClick={() => {
          elegir(i);
          ajustar(false);
          trackEvent("labs_proyecto", { proyecto: id });
        }}><Icono size={20} aria-hidden />{nombre}</button>)}
    </div>
    <div className={css.escena}>
      <div className={css.titulo}>
        <h3>{p.titulo}</h3>
        <p>{p.alcance}</p>
      </div>
      <div className={css.ejemplo}>
        <div className={css.opciones} role="group" aria-label={"Comparar escenarios de " + p.nombre}>
          {p.estados.map((s, i) => <button key={s} aria-pressed={ajuste === !!i} onClick={() => ajustar(!!i)}>{s}</button>)}
        </div>
        <div aria-live="polite"><Ejemplo id={p.id} ajuste={ajuste} /></div>
      </div>
      <div className={css.consulta}>
        <AgendaDirecta location={"labs_" + p.id} className={css.boton}>Agendar 30 min sin costo <ArrowUpRight size={17} aria-hidden /></AgendaDirecta>
      </div>
    </div>
  </section>;
}
