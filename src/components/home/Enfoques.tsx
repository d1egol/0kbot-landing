"use client";

import { useId, useState } from "react";
import { Box, ScanLine, Workflow, Zap } from "lucide-react";
import Link from "next/link";
import { enfoques, type Rubro } from "./rubros";
import css from "./enfoques.module.css";

type Clave = (typeof enfoques)[number][0];
const opciones = {
  proceso: { icono: Workflow, nombre: "Proceso" },
  gemelo: { icono: Box, nombre: "Simular" },
  video: { icono: ScanLine, nombre: "Detectar" },
  automatizacion: { icono: Zap, nombre: "Automatizar" },
};

export default function Enfoques({ caso, destinos }: {
  caso: Rubro["problemas"][number];
  destinos?: Record<Clave, string>;
}) {
  const id = useId();
  const [activo, elegir] = useState<Clave>("automatizacion");
  return (
    <div className={css.raiz}>
      <div className={css.opciones} role="group" aria-label="Cómo abordar el problema">
        {enfoques.map(([clave]) => {
          const { icono: Icono, nombre } = opciones[clave];
          return (
            <button type="button" key={clave} aria-pressed={activo === clave}
              aria-controls={id + clave} onClick={() => elegir(clave)}>
              <Icono aria-hidden size={19} strokeWidth={1.7} />{nombre}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {enfoques.map(([clave, titulo]) =>
          <div key={clave} id={id + clave} hidden={activo !== clave} className={css.respuesta}>
            <span className="sr-only">{titulo}. </span>{caso[clave]}
            {destinos && <div><Link href={destinos[clave]}>Ver servicio →</Link></div>}
          </div>
        )}
      </div>
    </div>
  );
}
