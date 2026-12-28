import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { LogoMarca } from "@/components/ui/Logo";

import { areas, casos, escenarios, type Area } from "./casosRed";
import { useExperiencia } from "./Experiencia";

function Rama({ indice, rol }: { indice: number; rol: "origen" | "destino" | "fondo" }) {
  const y = [38, 150, 262][Math.floor(indice / 2)];
  const medio = y + (150 - y) * 0.29;
  // Las dos curvas comparten tangente. Invertirlas invierte también la flecha y los pulsos.
  const trayecto = rol === "destino"
    ? `M300 150 C255 150 245 ${2 * medio - y} 218 ${medio} S155 ${y} 90 ${y}`
    : `M90 ${y} C155 ${y} 191 ${y} 218 ${medio} S255 150 300 150`;
  return (
    <g transform={indice % 2 ? "translate(600 0) scale(-1 1)" : undefined} data-rol={rol}>
      <path className="fibra" d={`M90 ${y} C225 ${y - 35} 214 183 300 150`} />
      <path className="fibra" d={`M90 ${y} C224 ${y + 35} 213 117 300 150`} />
      <path className="canal" d={trayecto} markerMid={rol !== "fondo" ? "url(#direccion-red)" : undefined} />
      <path className="flujo" d={trayecto} pathLength="100" />
    </g>
  );
}

export default function Red() {
  const { interes, elegir } = useExperiencia();
  const mapa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodo = mapa.current;
    if (!nodo || typeof IntersectionObserver === "undefined") return;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      nodo.dataset.visible = "true";
      observador.disconnect();
    }, { threshold: .3 });
    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);
  const origen = interes ?? areas[0];
  const caso = casos[origen];
  function rol(nombre: Area) {
    if (nombre === origen) return "origen";
    return caso.destinos.some(d => d.area === nombre) ? "destino" : "fondo";
  }
  const pasos = [{ area: origen, accion: caso.entrada }, ...caso.destinos];

  return (
    <section id="enfoque" aria-labelledby="titulo-enfoque">
      <div id="soluciones">
        <div className="rotulo"><p className="leyenda"><span /> Cómo funciona</p></div>
        <h2 id="titulo-enfoque">Un dato conecta a tu equipo.</h2>
        <p className="instruccion">Elige un área y sigue el dato hasta los equipos que lo usan.</p>
        <div className="conexion" style={{ "--senal": caso.color } as CSSProperties}>
          <div ref={mapa} className="mapa" role="group" aria-label="Área de origen">
            <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <marker id="direccion-red" viewBox="0 0 16 16" refX="8" refY="8"
                  markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto">
                  <path d="M2 1 L14 8 L2 15 L5 8 Z" fill="var(--senal)" />
                </marker>
              </defs>
              {areas.map((nombre, i) => <Rama key={nombre} indice={i} rol={rol(nombre)} />)}
            </svg>
            <div className="centro" key={origen} aria-hidden="true">
              <LogoMarca color="white" alto={25} />
              <span>{caso.dato}</span>
            </div>
            {areas.map(nombre => (
              <button key={nombre} type="button" aria-pressed={nombre === origen} aria-controls="ejemplo"
                data-rol={rol(nombre)} onClick={() => elegir(nombre)}>{nombre}</button>
            ))}
            {pasos.map((paso, i) => (
              <span key={origen + paso.area} className={`hito posicion-${areas.indexOf(paso.area)} paso-${i}`}
                aria-hidden="true">{caso.hitos[i]}</span>
            ))}
          </div>
          <div id="ejemplo" aria-live="polite" aria-atomic="true">
            <p className="dato-comun">Dato compartido · {caso.dato}</p>
            <h3>{caso.titulo}</h3>
            <ol key={origen}>{pasos.map((paso, i) =>
              <li key={paso.area}>
                <span aria-hidden="true">{i === 0 ? "●" : "→"}</span>
                <div><strong>{paso.area}</strong> <span className="sr-only">{caso.hitos[i]}. </span>{paso.accion}</div>
              </li>
            )}</ol>
            <div className="acciones-caso">
              <a href="#contacto" onClick={() => elegir(origen)}>Conversar sobre este caso ↓</a>
              <a href={"/simulador#" + escenarios[origen]}>{origen === "RR. HH." ? "Simular turnos" : "Simular horas y costos"} <ArrowUpRight aria-hidden size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
