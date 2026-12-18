"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { LogoMarca } from "@/components/ui/Logo";
import OpenModalButton from "@/components/ui/OpenModalButton";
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
  const { interes } = useExperiencia();
  const caso = interes ? casos[interes] : null;
  return (
    <section id="contacto" aria-labelledby="invitacion"
      style={{ "--acento": caso?.color ?? "#80ddff" } as CSSProperties}>
      <span id="cta-diagnostico" aria-hidden />
      <Firma />
      <div className="invitacion">
        <p className="leyenda"><span /> 0kbot · {interes ?? "Ingeniería de sistemas"}</p>
        <h2 id="invitacion">{caso?.invitacion ?? "Tus datos se conectan. Tu equipo actúa."}</h2>
        <p>Cuéntanos qué te quita tiempo. En 30 minutos revisamos por dónde empezar, sin costo.</p>
        <div className="cierre-acciones">
          <OpenModalButton location="cta_final">
            Agendar reunión <ArrowUpRight aria-hidden size={19} />
          </OpenModalButton>
          <WhatsAppLink ctaName="WhatsApp" location="cta_final">Escríbenos por WhatsApp</WhatsAppLink>
        </div>
        <div className="cierre-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={BROCHURE_URL} download>Descargar brochure (PDF)</a>
        </div>
      </div>
    </section>
  );
}
