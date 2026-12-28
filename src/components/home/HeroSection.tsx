"use client";

import { useExperiencia } from "./Experiencia";
import Cristal from "./Cristal";
import { areas } from "./casosRed";
import { ArrowDown, ArrowUpRight, Pause, Play, Plus } from "lucide-react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import TrackedLink from "@/components/ui/TrackedLink";
import Red from "./Red";
import { evaluarCaso } from "@/lib/rutas-oportunidad";
import "./micelio.css";

export default function HeroSection() {
  const { elegir, liviano, pausa, alternar, ultimo, seleccion, rubro } = useExperiencia();

  const control = !liviano && (
    <button className="pausa" type="button" onClick={alternar}
      aria-label={pausa ? "Reanudar movimiento" : "Pausar movimiento"}>
      {pausa ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
    </button>
  );

  return (
    <div className="recorrido" data-movimiento={!liviano && !pausa}>
      <section id="inicio" aria-labelledby="titular">
        <div className="mensaje">
          <p className="leyenda"><span /> Ingeniería de sistemas e IA · Chile</p>
          <h1 id="titular">Tus datos,<br /><em>en acción.</em></h1>
          <p className="bajada">Descubrimos dónde tu empresa pierde tiempo y dinero. Conectamos tus datos y simulamos qué conviene cambiar antes de invertir.</p>
          <div className="acciones">
            <AgendaDirecta location="hero" className="cita">Revisar mi proceso <ArrowUpRight aria-hidden size={20} /></AgendaDirecta>
            {ultimo === "rubro" && seleccion ?
              <TrackedLink href={evaluarCaso(seleccion.rubro.slug, seleccion.problema.tema)} ctaName="evaluar" location="hero">Evaluar este caso <ArrowUpRight aria-hidden size={19} /></TrackedLink> :
              ultimo === "rubro" && rubro ? <TrackedLink href={"/evaluacion#" + rubro.slug} ctaName="evaluar" location="hero">Explorar mi rubro <ArrowUpRight aria-hidden size={19} /></TrackedLink> :
              <TrackedLink href="/evaluacion" ctaName="evaluar" location="hero">Evaluar mi empresa <ArrowUpRight aria-hidden size={19} /></TrackedLink>}
          </div>
          <p className="nota">30 minutos sin costo · Acordemos qué revisar y cómo medirlo.</p>
        </div>
        <div className="organismo">
          {/* El micelio es decorativo. Los enlaces están fuera de la imagen. */}
          <picture>
            <source media="(max-width: 600px)" srcSet="/red/micelio-640.webp" />
            <img alt="" fetchPriority="high" width="1280" height="1280" src="/red/micelio-1280.webp" />
          </picture>
          <div className="optica" aria-hidden="true">
            <i /><i /><i /><i /><i /><i />
          </div>
          <svg className="via" viewBox="0 0 1000 1000" aria-hidden="true">
            <path pathLength="100" d="M250 294 C392 238 524 103 667 140 S840 359 758 456 S335 650 173 773" />
          </svg>
          {areas.slice(0, 3).map((nombre, i) =>
            <a href="#enfoque" key={nombre} className={"punto nodo" + i}
              onClick={() => elegir(nombre)} aria-label={"Explorar " + nombre}>
              <span>{nombre}<Plus size={14} aria-hidden /></span>
            </a>
          )}
        </div>
        <div className="pie-portada">
          <a href="#enfoque"><ArrowDown size={18} aria-hidden /> Explora la red</a>
        </div>
      </section>
      <div className="banda-pausa">{control}</div>
      <Cristal activo={!liviano && !pausa} />
      <Red />
    </div>
  );
}
