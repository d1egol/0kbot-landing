"use client";

import Image from "next/image";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import css from "@/components/home/guia.module.css";

export function Prueba() {
  const [umbral, cambiar] = useState(30);
  const pausa = 45;
  const alerta = pausa >= umbral;
  return <figure className={css.camara}>
    <div className={css.escena}>
      <Image src="/red/agro.webp" alt="Cámara sobre una línea de selección de cerezas" width={619} height={410}
        sizes="(max-width:760px) 88vw, 42vw" priority />
      <span>Simulación · Packing 01</span>
    </div>
    <figcaption>
      <fieldset>
        <legend>Si deja de pasar fruta, ¿cuánto esperarías para avisar?</legend>
        <div>{[15, 30, 60].map(seg => <button type="button" key={seg}
          aria-pressed={umbral === seg} onClick={() => {
            cambiar(seg);
            trackEvent("videoanalitica_umbral", { segundos: seg });
          }}>{seg} s</button>)}</div>
      </fieldset>
      <p aria-live="polite" aria-atomic="true"><b>Pausa de 45 s.</b> {alerta
        ? "El equipo recibió el aviso a los " + umbral + " s."
        : "Faltan " + (umbral - pausa) + " s para avisar al equipo."}</p>
    </figcaption>
  </figure>;
}
