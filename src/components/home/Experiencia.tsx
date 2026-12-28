"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Rubro } from "./rubros";
import type { Area } from "./casosRed";

import { explorar, guardarFoco, leerFoco, type Foco } from "@/lib/interes";
import { trackEvent } from "@/lib/analytics";

// La entrada del historial solo conserva opciones públicas del catálogo.
// Volver a la portada desde otra pestaña o una visita nueva no atribuye interés.
const marca = "0kbot:interes";
const inicial = () => "";
const actual = () => typeof history.state?.[marca] === "string" ? history.state[marca] as string : "";
function observar(cambio: () => void) {
  let previo = actual();
  const refrescar = () => {
    // Un ancla nativa del mismo documento puede crear una entrada sin estado.
    if (!history.state && previo) history.replaceState({ [marca]: previo }, "");
    previo = actual();
    cambio();
  };
  window.addEventListener("popstate", refrescar);
  window.addEventListener("hashchange", refrescar);
  window.addEventListener(marca, refrescar);
  return () => {
    window.removeEventListener("popstate", refrescar);
    window.removeEventListener("hashchange", refrescar);
    window.removeEventListener(marca, refrescar);
  };
}
function recordar(foco: Foco) {
  history.replaceState({ ...history.state, [marca]: guardarFoco(foco) }, "");
  window.dispatchEvent(new Event(marca));
}

type Sesion = Foco & {
  elegirCaso: (rubro: Rubro, problema?: Rubro["problemas"][number]) => void;
  elegir: (area: Area) => void;
  liviano: boolean;
  pausa: boolean;
  alternar: () => void;
};
const Contexto = createContext<Sesion | null>(null);

export function useExperiencia() {
  const sesion = useContext(Contexto);
  if (!sesion) throw new Error("Falta el contexto de la portada");
  return sesion;
}

export default function Experiencia({ children }: { children: ReactNode }) {
  const foco = leerFoco(useSyncExternalStore(observar, actual, inicial));
  function elegir(area: Area) {
    recordar({ ...foco, interes: area, ultimo: "area" });
  }
  function elegirCaso(rubro: Rubro, problema?: Rubro["problemas"][number]) {
    const siguiente = explorar(foco, rubro, problema);
    recordar(siguiente.foco);
    if (siguiente.evento) trackEvent(siguiente.evento, { location: "rubros" });
  }
  const [liviano, simplificar] = useState(true);
  const [pausa, pausar] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const equipo = navigator as Navigator & { deviceMemory?: number; connection?: { saveData: boolean } };
    const actualizar = () => simplificar(media.matches || !!equipo.connection?.saveData ||
      (equipo.deviceMemory ?? 8) <= 2 || (equipo.hardwareConcurrency || 8) <= 2);
    actualizar();
    media.addEventListener("change", actualizar);
    return () => media.removeEventListener("change", actualizar);
  }, []);

  return (
    <Contexto.Provider value={{ ...foco, elegir, elegirCaso, liviano, pausa, alternar: () => pausar(p => !p) }}>
      <div className="inicio-micelio" data-animar={!liviano && !pausa}>{children}</div>
    </Contexto.Provider>
  );
}
