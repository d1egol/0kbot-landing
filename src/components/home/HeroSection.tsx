"use client";

import { useExperiencia } from "./Experiencia";
import Cristal from "./Cristal";
import { areas } from "./casosRed";
import { ArrowDown, ArrowUpRight, Pause, Play, Plus } from "lucide-react";
import OpenModalButton from "@/components/ui/OpenModalButton";
import Red from "./Red";
import "./micelio.css";

export default function HeroSection() {
  const { elegir, liviano, pausa, alternar } = useExperiencia();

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
          <p className="leyenda"><span /> Ingeniería de sistemas e IA</p>
          <h1 id="titular">Tus datos,<br /><em>en acción.</em></h1>
          <p className="bajada">Automatizamos procesos con IA para pymes y empresas en Chile. Un pedido por correo puede quedar en tu sistema, listo para revisar.</p>
          <div className="acciones">
            <OpenModalButton location="hero" className="cita">Agendar reunión <ArrowUpRight aria-hidden size={20} /></OpenModalButton>
            <a href="/simulador">Ir al simulador <ArrowUpRight aria-hidden size={19} /></a>
          </div>
          <p className="nota">30 minutos sin costo · Revisemos un caso tuyo</p>
        </div>
        <div className="organismo">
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
