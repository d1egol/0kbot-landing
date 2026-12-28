"use client";

import { useExperiencia } from "./Experiencia";
import CopiarTema from "@/components/ui/CopiarTema";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { ArrowUpRight, Box, ScanLine, Workflow, Zap } from "lucide-react";
import Image from "next/image";
import TrackedLink from "@/components/ui/TrackedLink";
import { rutaCaso, rutaCatalogo, evaluarCaso } from "@/lib/rutas-oportunidad";
import { enfoques, rubros, type Rubro } from "./rubros";

const iconos = { proceso: Workflow, gemelo: Box, video: ScanLine, automatizacion: Zap };

export default function RubrosSection() {
  const { rubro, seleccion, elegirCaso } = useExperiencia();
  const actual = rubro ?? rubros[0];
  const caso = seleccion?.problema ?? actual.problemas[0];
  return (
    <section id="rubros" className="editorial" aria-labelledby="titulo-rubros">
      <p className="leyenda"><span /> Por rubro</p>
      <h2 id="titulo-rubros">¿Qué podemos hacer en tu industria?</h2>
      <div className="sectores">
        <div className="selector-rubro" role="group" aria-label="Elige tu rubro">
          {rubros.map(r => (
            <button type="button" key={r.slug} onClick={() => elegirCaso(r)}
              aria-pressed={r.slug === actual.slug} aria-controls="sector">
              {r.nombre}<ArrowUpRight aria-hidden />
            </button>
          ))}
        </div>
        <SolucionesPorProblema actual={actual} caso={caso} confirmado={Boolean(seleccion)} seleccionar={p => elegirCaso(actual, p)} />
        <div className="contacto-rubro">
          <p className="asunto-rubro">{actual.nombre}{seleccion && " · " + caso.tema}</p>
          <AgendaDirecta location="rubros" className="cita-rubro">
            Agendar 30 min sin costo <ArrowUpRight size={18} aria-hidden />
          </AgendaDirecta>
          <TrackedLink href={seleccion ? evaluarCaso(actual.slug, caso.tema) : "/evaluacion#" + actual.slug} ctaName="evaluar" location="rubros_evaluacion">
            {seleccion ? "Evaluar este problema" : "Explorar mi rubro"} →
          </TrackedLink>
          {seleccion && <CopiarTema key={caso.tema} texto={actual.nombre + " · " + caso.tema + " · " + caso.reunion} />}
          <TrackedLink href={rutaCatalogo} ctaName="catalogo" location="rubros_catalogo">
            Ver los 12 rubros y sus servicios →
          </TrackedLink>
          {actual.slug === "mineria" && <TrackedLink href={rutaCaso("equipos", "Horas facturables")} ctaName="maquinaria" location="rubros">
            Ver cómo revisar horas antes del cobro →
          </TrackedLink>}
          {actual.slug === "logistica" && <TrackedLink href="/casos/bodegas-inventario" ctaName="inventario" location="rubros">
            ¿Qué stock puedes prometer? →
          </TrackedLink>}
          <details>
            <summary>Más recursos</summary>
            <TrackedLink href={actual.ruta} ctaName="guia" location="detalle_rubro">
              Ver guía de {actual.nombre.toLowerCase()} →
            </TrackedLink>
            {actual.slug === "agro" && <TrackedLink href="/servicios/videoanalitica" ctaName="video" location="rubros">
              Simular una pausa en packing →
            </TrackedLink>}
            <TrackedLink href="/demos/turnos" ctaName="turnos" location="rubros_turnos">
              Turnos para seguridad privada, contact center, courier y aseo →
            </TrackedLink>
          </details>
        </div>
      </div>
    </section>
  );
}

function SolucionesPorProblema({ actual, caso, confirmado, seleccionar }: {
  confirmado: boolean;
  actual: Rubro;
  caso: Rubro["problemas"][number];
  seleccionar: (caso: Rubro["problemas"][number]) => void;
}) {
  return (
    <article id="sector" aria-labelledby="problema-rubro">
      <fieldset className="temas-rubro">
        <legend>Elige un problema</legend>
        <div>
          {actual.problemas.map(p => (
            <label key={p.tema}>
              <input type="radio" name="problema" value={p.tema} checked={confirmado && caso === p}
                onClick={() => { if (confirmado && caso === p) seleccionar(p); }} onChange={() => seleccionar(p)} aria-controls="problema-rubro soluciones-rubro" />
              <span>{p.tema}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="escena-rubro">
        <Image width={720} height={480} sizes="(max-width: 850px) 90vw, 52vw"
          src={`/red/${actual.slug}.webp`} alt="" />
        <h3 id="problema-rubro" aria-live="polite" aria-atomic="true">
          <span>{!confirmado && "Ejemplo · "}{actual.nombre}</span>{caso.problema}
        </h3>
      </div>
      <TrackedLink className="ficha-ia" href={rutaCaso(actual.slug, caso.tema)}
        ctaName="explorar_caso" location="rubros_caso_ia">
        <span>{confirmado ? "Ver cómo lo abordaríamos" : "Ver este ejemplo"}</span><ArrowUpRight size={20} aria-hidden />
      </TrackedLink>
      <dl id="soluciones-rubro" aria-label="Soluciones para el problema seleccionado">
        {enfoques.map(([clave, titulo]) => {
          const Icono = iconos[clave];
          return (
            <div key={clave}>
              <dt><Icono aria-hidden />{titulo}</dt>
              <dd>{caso[clave]}</dd>
            </div>
          );
        })}
      </dl>
    </article>
  );
}
