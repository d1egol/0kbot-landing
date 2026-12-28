"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { LogoMarca } from "@/components/ui/Logo";
import CopiarTema from "@/components/ui/CopiarTema";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { BROCHURE_URL, CONTACT_EMAIL } from "@/lib/constants";
import { useExperiencia } from "./Experiencia";
import { casos } from "./casosRed";

function Firma() {
  const figura = useRef<SVGSVGElement>(null);
  const [vista, mostrar] = useState(false);
  useEffect(() => {
    const svg = figura.current;
    if (!svg || typeof IntersectionObserver === "undefined") return;
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        mostrar(true);
        observador.disconnect();
      }
    }, { threshold: .32 });
    observador.observe(svg);
    return () => observador.disconnect();
  }, []);

  return (
    <svg className="firma" ref={figura} data-vista={vista} viewBox="0 0 640 340" aria-hidden="true">
      <g className="hilos">
        {[16, 73, 120, 220, 267, 324].map((y, i) => (
          <path key={y} pathLength="1" d={`M-5 ${y} C115 ${y} ${90 + i * 17} 170 210 170`} />
        ))}
      </g>
      <g className="trazo" transform="translate(188 62)">
        <LogoMarca alto={216} color="#f6fbff" acento="var(--acento)" />
      </g>
      <g className="hilos salida">
        {[104, 170, 236].map((y,i) => (
          <path key={y} pathLength="1" d={`M435 ${y} C542 ${y} 512 ${26 + i * 144} 645 ${26 + i * 144}`} />
        ))}
      </g>
    </svg>
  );
}

export default function CTAFinalSection() {
  const { interes, rubro, seleccion, ultimo } = useExperiencia();
  const foco = ultimo === "rubro" ? seleccion : null;
  const sector = ultimo === "rubro" ? rubro : null;
  const caso = !sector && interes ? casos[interes] : null;
  const etiqueta = foco ? foco.rubro.nombre + " · " + foco.problema.tema : sector?.nombre ?? interes;
  return (
    <section id="contacto" aria-labelledby="invitacion"
      style={{ "--acento": caso?.color ?? "#80ddff" } as CSSProperties}>
      <span id="cta-diagnostico" aria-hidden />
      <Firma />
      <div className="invitacion">
        <p className="leyenda"><span /> 0kbot · {etiqueta ?? "Ingeniería de sistemas"}</p>
        <h2 id="invitacion">{foco?.problema.problema ?? caso?.invitacion ?? (sector ? "¿Qué decisión te cuesta tomar en " + sector.nombre.toLowerCase() + "?" : "¿Qué proceso te gustaría mejorar?")}</h2>
        <p>{foco ? foco.problema.reunion + " 30 minutos sin costo." :
          "En 30 minutos definimos qué revisar primero y cómo medir si mejora. Sin costo. Basta con contarnos un ejemplo."}</p>
        <div className="cierre-acciones">
          <AgendaDirecta location="cta_final">
            {foco ? "Revisar este caso en 30 min" : "Revisar mi proceso en 30 min"} <ArrowUpRight aria-hidden size={19} />
          </AgendaDirecta>
          <WhatsAppLink ctaName="WhatsApp" location="cta_final">Escríbenos por WhatsApp</WhatsAppLink>
        </div>
        <div className="cierre-links">
          {foco && <>
            <CopiarTema key={foco.problema.tema} texto={etiqueta + " · " + foco.problema.reunion} />
            <a href="#rubros">Cambiar problema</a>
          </>}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={BROCHURE_URL} download>Descargar brochure (PDF)</a>
        </div>
      </div>
    </section>
  );
}
