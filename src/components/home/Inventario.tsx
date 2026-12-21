"use client";

import {useState} from "react";
import TrackedLink from "@/components/ui/TrackedLink";
import { inventario } from "@/lib/respuesta-whatsapp";
import { trackEvent } from "@/lib/analytics";
import css from "./guia.module.css";

export function Inventario() {
  const [reserva, cambiar] = useState(14);
  const [bloqueo, revisar] = useState(2);
  const {disponible, faltan} = inventario(reserva, bloqueo, 12);
  return <section className={css.cuerpo+" "+css.stock} id="inventario">
    <div>
      <h2>Control de inventario en bodega</h2>
      <p>Un cliente pide 12 cajas. Hay 24 en bodega, pero algunas ya tienen dueño y otras esperan una revisión de Calidad. Mueve los controles para calcular cuánto puedes ofrecer.</p>
      <TrackedLink href="/demos/whatsapp" ctaName="Probar pedidos de WhatsApp" location="logistica_inventario">Ver cómo responder por WhatsApp →</TrackedLink>
    </div>
    <div>
      <p>Ejemplo con datos ficticios · 24 cajas</p>
      <div className={css.cajas} aria-hidden="true">
        {Array.from({length:24},(_,i)=><span key={i} data-tipo={i<reserva?"reservada":i<reserva+bloqueo?"revision":"libre"}/>)}
      </div>
      <label>Reservadas para otros pedidos <b>{reserva}</b>
        <input type="range" min={0} max={24-bloqueo} value={reserva}
          onChange={e=>cambiar(Number(e.target.value))}/>
      </label>
      <label>En revisión de Calidad <b>{bloqueo}</b>
        <input type="range" min={0} max={24-reserva} value={bloqueo}
          onChange={e=>revisar(Number(e.target.value))}/>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <strong>24 − {reserva} − {bloqueo} = {disponible} disponibles</strong>
        <p>{faltan ? (faltan===1?"Falta una caja.":"Faltan "+faltan+" cajas.")+" Consulta otra fecha o un retiro parcial." :
          "Alcanza para el pedido. Verifica la reserva antes de confirmar el retiro."}</p>
      </div>
      <button type="button" onClick={()=>{cambiar(14);revisar(2);trackEvent("inventario_reiniciar");}}>Volver al ejemplo inicial</button>
    </div>
  </section>;
}
