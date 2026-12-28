"use client";

import {useEffect, useRef, useState, useSyncExternalStore} from "react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { PUERTAS_PORTADA } from "@/lib/servicios";
import { inventario } from "@/lib/respuesta-whatsapp";
import { trackEvent } from "@/lib/analytics";
import css from "./guia.module.css";

function variante() {
  // Vista local por enlace. Sin sorteo, identificadores ni almacenamiento.
  if (location.hostname !== "127.0.0.1" && location.hostname !== "localhost") return "publica";
  if (location.hash === "#ficha") return "ficha";
  if (location.hash === "#interactivo") return "interactivo";
  return "publica";
}
function observar(cambio: () => void) {
  window.addEventListener("hashchange", cambio);
  return () => window.removeEventListener("hashchange", cambio);
}

export function Inventario() {
  const modo = useSyncExternalStore(observar, variante, () => "publica" as const);
  return <Ejemplo key={modo} modo={modo} />;
}

const respuestas = [
  ["En el mismo sistema", "Revisemos si la reserva se actualiza al confirmar el pedido y cómo evitas descontar dos veces una caja bloqueada."],
  ["En registros separados", "Comparemos un pedido con la última actualización de Ventas, Bodega y Calidad. ¿En qué paso cambió el saldo?"],
  ["No lo sé", "Partamos con el último pedido que tu equipo tuvo que corregir. Basta con describir qué ocurrió."],
] as const;

function Ejemplo({ modo }: { modo: ReturnType<typeof variante> }) {
  const [metodo, elegir] = useState<number | null>(null);
  const ficha = modo === "ficha";
  const panel = useRef<HTMLDivElement>(null);
  const diagnostico = PUERTAS_PORTADA.find(p => p.slug === "radiografia")!;
  useEffect(() => {
    if (!panel.current || typeof IntersectionObserver === "undefined") return;
    const observador = new IntersectionObserver(entradas => {
      if (entradas.some(e => e.isIntersecting && e.intersectionRatio >= 0.4)) {
        trackEvent("inventario_muestra_vista", { location: "inventario_" + modo });
        observador.disconnect();
      }
    }, { threshold: 0.4 });
    observador.observe(panel.current);
    return () => observador.disconnect();
  }, [modo]);
  const usado = useRef(false);
  function probar() {
    if (usado.current) return;
    usado.current = true;
    trackEvent("inventario_probar", { location: "inventario_" + modo });
  }
  const [reserva, cambiar] = useState(14);
  const [bloqueo, revisar] = useState(2);
  const {disponible, faltan} = inventario(reserva, bloqueo, 12);
  return <section className={css.inicio+" "+css.stock} id="inventario">
    <div>
      <span className={css.etiqueta}>Control de inventario industrial</span>
      <h1>Hay 24 cajas.<br />¿Puedes vender&nbsp;<em>12?</em></h1>
      <p>Un cliente pide 12 cajas. Descuenta las reservadas y las que siguen en revisión para saber cuánto puedes ofrecer hoy.</p>
      <p className={css.criterio}>En 30 minutos revisamos cómo confirmar una entrega sin prometer stock reservado. Puedes contarnos el caso sin enviar archivos.</p>
    </div>
    <div ref={panel} className={css.panel} data-vista={modo} onChange={probar}>
      <p>Ejemplo con datos ficticios · Pedido de 12 cajas</p>
      <div className={css.cajas} aria-hidden="true">
        {Array.from({length:24},(_,i)=><span key={i} data-tipo={i<reserva?"reservada":i<reserva+bloqueo?"revision":"libre"}/>)}
      </div>
      {ficha ? <div className={css.lectura}>
        <p>Reservadas para otros pedidos <b>{reserva}</b></p>
        <p>En revisión de Calidad <b>{bloqueo}</b></p>
      </div> : <>
      <label>Reservadas para otros pedidos <b>{reserva}</b>
        <input type="range" aria-label="Cajas reservadas para otros pedidos" min={0} max={24-bloqueo} value={reserva}
          onChange={e=>cambiar(Number(e.target.value))}/>
      </label>
      <label>En revisión de Calidad <b>{bloqueo}</b>
        <input type="range" aria-label="Cajas en revisión de Calidad" min={0} max={24-reserva} value={bloqueo}
          onChange={e=>revisar(Number(e.target.value))}/>
      </label>
      </>}
      <div aria-live="polite" aria-atomic="true">
        <strong>24 − {reserva} − {bloqueo} = {disponible} {disponible === 1 ? "disponible" : "disponibles"}</strong>
        <p>{faltan ? (faltan===1?"Falta una caja.":"Faltan "+faltan+" cajas.")+" Consulta otra fecha o un retiro parcial." :
          "Alcanza para el pedido. Verifica la reserva antes de confirmar el retiro."}</p>
      </div>
      <div className={css.citaStock}>
        <AgendaDirecta location={"inventario_" + modo}>Revisar un pedido en 30 min ↗</AgendaDirecta>
        <span>Primera reunión sin costo</span>
      </div>
      { !ficha && (reserva !== 14 || bloqueo !== 2) && <button type="button" onClick={()=>{
        cambiar(14);revisar(2);trackEvent("inventario_reiniciar");
      }}>Volver al ejemplo inicial</button>}
      <details className={css.consultaStock}>
        <summary>¿Dónde registras las reservas y bloqueos?</summary>
        <div role="group" aria-label="Registro de reservas">
          {respuestas.map(([titulo], i) => <button type="button" key={titulo}
            aria-pressed={metodo === i} onClick={() => elegir(i)}>{titulo}</button>)}
        </div>
        <p aria-live="polite">{metodo !== null && respuestas[metodo][1]}</p>
      </details>
      <p className={css.valorStock}>Si necesitas un diagnóstico completo, cuesta {diagnostico.desde} + IVA y toma {diagnostico.plazo}.</p>
    </div>
  </section>;
}
