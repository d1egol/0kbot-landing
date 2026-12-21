"use client";

import { useRef, useState } from "react";
import { ArrowRight, CornerDownRight, RotateCcw, Waypoints, MessagesSquare } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { casos, resolver } from "@/lib/respuesta-whatsapp";
import css from "./whatsapp.module.css";

export function Conversacion() {
  const [caso, cambiar] = useState(0);
  const [estado, seleccionar] = useState(0);
  const [seguido, continuar] = useState(false);
  const botones = useRef<HTMLDivElement>(null);
  const casoActual = casos[caso];
  const resultado = resolver(caso,estado);
  const paso = resultado.continuar;
  function elegir(c:number,e:number) {
    cambiar(c);
    seleccionar(e);
    continuar(false);
    trackEvent("demo_whatsapp_escenario",{caso:casos[c].nombre,estado:casos[c].estados[e]});
  }
  return <section className={css.sim} aria-label="Conversación simulada">
    <div className={css.menu}>
      <div className={css.tabs} ref={botones} role="group" aria-label="Tipo de consulta">
        {casos.map((x,i)=><button type="button" key={x.nombre} aria-pressed={i===caso} onClick={()=>elegir(i,0)}>{x.nombre}</button>)}
      </div>
      <button type="button" aria-label="Reiniciar demo" className={css.reset} onClick={()=>{elegir(0,0);botones.current?.querySelector("button")?.focus()}}>
        <RotateCcw aria-hidden size={17}/><span>Reiniciar</span>
      </button>
    </div>
    <div className={css.distribucion}>
      <div className={css.panel}>
        <label htmlFor="sistema">¿Qué informa el sistema?</label>
        <div className={css.opciones} role="group" aria-label="Cambiar datos del sistema">
          {casoActual.estados.map((nombre,i)=><button type="button" key={nombre} aria-pressed={estado===i} onClick={()=>elegir(caso,i)}>{nombre}</button>)}
        </div>
        <select id="sistema" className={css.selector} value={estado} onChange={e=>elegir(caso,+e.target.value)}>
          {casoActual.estados.map((nombre,i)=><option key={nombre} value={i}>{nombre}</option>)}
        </select>
        <ol className={css.flujo} aria-live="polite">
          <li><span>{casoActual.origen}</span><strong>{resultado.dato}</strong></li>
          <li><span>Criterio de respuesta</span>{resultado.criterio}</li>
          <li><span>Siguiente paso · {resultado.responsable}</span>{seguido && paso ? paso.resultado : paso ? "Esperar la respuesta del cliente antes de avanzar." : "Revisar la consulta con su historial y responder al cliente."}</li>
        </ol>
      </div>
      <div className={css.chat}>
        <div className={css.chatTitulo}><MessagesSquare aria-hidden size={20}/> Conversación de ejemplo</div>
        <div className={css.hilo} aria-live="polite" aria-atomic="true">
          <p className={css.cliente}><b>Cliente</b>{casoActual.mensaje}</p>
          <p className={css.sistema}><b>Respuesta automática</b>{resultado.respuesta}</p>
          {paso && seguido && <>
            <p className={css.cliente}><b>Cliente</b>{paso.mensaje}</p>
            <p className={css.sistema}><b>Respuesta automática</b>{paso.respuesta}</p>
          </>}
        </div>
        {paso ? <button className={css.siguiente} type="button" onClick={()=>{
          continuar(!seguido);
          if(!seguido)trackEvent("demo_whatsapp_continuar",{caso:casoActual.nombre,estado:casoActual.estados[estado]});
        }}>
          {seguido ? <><RotateCcw size={16}/> Repetir conversación</> : <><CornerDownRight size={17}/> Ver respuesta del cliente <ArrowRight size={17}/></>}
        </button> : <p className={css.transferir}><Waypoints size={18} aria-hidden/> Derivado a {resultado.responsable}</p>}
      </div>
    </div>
  </section>;
}
