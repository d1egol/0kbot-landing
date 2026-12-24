"use client";

import {useRef, useState} from "react";
import TrackedLink from "@/components/ui/TrackedLink";
import { inventario } from "@/lib/respuesta-whatsapp";
import { trackEvent } from "@/lib/analytics";
import css from "./guia.module.css";

export function Inventario() {
  const usado = useRef(false);
  function probar() {
    if (usado.current) return;
    usado.current = true;
    trackEvent("inventario_probar");
  }
  const [reserva, cambiar] = useState(14);
  const [bloqueo, revisar] = useState(2);
  const {disponible, faltan} = inventario(reserva, bloqueo, 12);
  return <section className={css.inicio+" "+css.stock} id="inventario">
    <div>
      <span className={css.etiqueta}>Control de inventario industrial</span>
      <h1>Hay 24 cajas.<br />¿Puedes vender&nbsp;<em>12?</em></h1>
      <p>Un cliente pide 12 cajas. Descuenta las reservadas y las que siguen en revisión para saber cuánto puedes ofrecer hoy.</p>
      <TrackedLink href="/evaluacion#logistica" ctaName="evaluar" location="inventario">Evaluar mi bodega →</TrackedLink>
    </div>
    <div className={css.panel} onChange={probar}>
      <p>Ejemplo con datos ficticios · Pedido de 12 cajas</p>
      <div className={css.cajas} aria-hidden="true">
        {Array.from({length:24},(_,i)=><span key={i} data-tipo={i<reserva?"reservada":i<reserva+bloqueo?"revision":"libre"}/>)}
      </div>
      <label>Reservadas para otros pedidos <b>{reserva}</b>
        <input type="range" aria-label="Cajas reservadas para otros pedidos" min={0} max={24-bloqueo} value={reserva}
          onChange={e=>cambiar(Number(e.target.value))}/>
      </label>
      <label>En revisión de Calidad <b>{bloqueo}</b>
        <input type="range" aria-label="Cajas en revisión de Calidad" min={0} max={24-reserva} value={bloqueo}
          onChange={e=>revisar(Number(e.target.value))}/>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <strong>24 − {reserva} − {bloqueo} = {disponible} {disponible === 1 ? "disponible" : "disponibles"}</strong>
        <p>{faltan ? (faltan===1?"Falta una caja.":"Faltan "+faltan+" cajas.")+" Consulta otra fecha o un retiro parcial." :
          "Alcanza para el pedido. Verifica la reserva antes de confirmar el retiro."}</p>
      </div>
      <button type="button" onClick={()=>{cambiar(14);revisar(2);trackEvent("inventario_reiniciar");}}>Volver al ejemplo inicial</button>
    </div>
  </section>;
}
