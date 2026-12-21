"use client";

import { useState } from "react";
import { ArrowUpRight, Box, ScanLine, Workflow, Zap } from "lucide-react";
import Image from "next/image";
import TrackedLink from "@/components/ui/TrackedLink";
import OpenModalButton from "@/components/ui/OpenModalButton";
import { rutaCaso, rutaCatalogo } from "@/lib/rutas-oportunidad";
import { enfoques, rubros, type Rubro } from "./rubros";

const iconos = { proceso: Workflow, gemelo: Box, video: ScanLine, automatizacion: Zap };

export default function RubrosSection() {
  const [actual, elegir] = useState(rubros[0]);
  return (
    <section id="rubros" className="editorial" aria-labelledby="titulo-rubros">
      <p className="leyenda"><span /> Por rubro</p>
      <h2 id="titulo-rubros">¿Qué podemos hacer en tu industria?</h2>
      <div className="sectores">
        <div className="selector-rubro" role="group" aria-label="Elige tu rubro">
          {rubros.map(r => (
            <button type="button" key={r.slug} onClick={() => elegir(r)}
              aria-pressed={r.slug === actual.slug} aria-controls="sector">
              {r.nombre}<ArrowUpRight aria-hidden />
            </button>
          ))}
        </div>
        <SolucionesPorProblema key={actual.slug} actual={actual} />
        <div className="contacto-rubro">
          <TrackedLink href={"/evaluacion#" + actual.slug} ctaName="Evaluar madurez" location="rubros_evaluacion">
            Encontrar oportunidades para mi equipo →
          </TrackedLink>
          <TrackedLink href={rutaCatalogo} ctaName="Explorar servicios por rubro" location="rubros_catalogo">
            Ver los 12 rubros y sus servicios →
          </TrackedLink>
          <TrackedLink href={actual.ruta} ctaName={actual.nombre} location="detalle_rubro">
            Ver guía de {actual.nombre.toLowerCase()} →
          </TrackedLink>
          <OpenModalButton location="rubros" className="enlace-cita">
            Conversar sobre mi rubro ↗
          </OpenModalButton>
          <p>
            ¿Seguridad privada, contact center, courier o aseo?{" "}
            <TrackedLink href="/demos/turnos" ctaName="Probar demo de turnos" location="rubros_turnos">
              Prueba el optimizador de turnos →
            </TrackedLink>
          </p>
        </div>
      </div>
    </section>
  );
}

function SolucionesPorProblema({ actual }: { actual: Rubro }) {
  const [caso, seleccionar] = useState(actual.problemas[0]);
  return (
    <article id="sector" aria-labelledby="problema-rubro">
      <fieldset className="temas-rubro">
        <legend>Elige un problema</legend>
        <div>
          {actual.problemas.map(p => (
            <label key={p.tema}>
              <input type="radio" name="problema" value={p.tema} checked={caso === p}
                onChange={() => seleccionar(p)} aria-controls="problema-rubro soluciones-rubro" />
              <span>{p.tema}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="escena-rubro">
        <Image width={720} height={480} sizes="(max-width: 850px) 90vw, 52vw"
          src={`/red/${actual.slug}.webp`} alt="" />
        <h3 id="problema-rubro" aria-live="polite" aria-atomic="true">
          <span>{actual.nombre}</span>{caso.problema}
        </h3>
      </div>
      <TrackedLink className="ficha-ia" href={rutaCaso(actual.slug, caso.tema)}
        ctaName={caso.tema} location="rubros_caso_ia">
        <span>Explora este caso con IA y automatización</span><ArrowUpRight size={20} aria-hidden />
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
