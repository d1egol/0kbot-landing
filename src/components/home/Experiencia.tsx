"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Area } from "./casosRed";

type Sesion = {
  interes: Area | null;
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
  // La selección explícita solo vive en esta vista. El ejemplo inicial no implica interés.
  const [interes, elegir] = useState<Area | null>(null);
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
    <Contexto.Provider value={{ interes, elegir, liviano, pausa, alternar: () => pausar(p => !p) }}>
      <div className="inicio-micelio" data-animar={!liviano && !pausa}>{children}</div>
    </Contexto.Provider>
  );
}
