"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw, Thermometer, Truck } from "lucide-react";
import { alertas, enPrimera, evaluar, hora, lectura, lista, pallets } from "@/lib/frio";
import { Camaras } from "./Camaras";
import css from "./frio.module.css";

export function Simulacion() {
  const demo = useRef<HTMLElement>(null);
  const [min, mover] = useState(40);
  const [play, reproducir] = useState(false);
  const [escenario, cambiar] = useState(0);
  const [despacho, avanzar] = useState(false);
  const [viaje, ajustar] = useState(24);
  const [minimo, exigir] = useState(48);
  const [inicio, fin] = alertas[escenario];
  const sensor = lectura(min, alertas[escenario]).toFixed(1).replace(".",",")+" °C";
  const altura = (t:number) => 36 - 7 * (lectura(t,alertas[escenario])-2);
  const {filas, revisar, candidatos} = evaluar([inicio,Math.min(fin,min)],viaje,minimo);
  const propuesto = candidatos.at(0);
  const ahora = lista(pallets.filter(p => enPrimera(p,min)));
  const activa = min >= inicio && min < fin;
  const periodo = hora(inicio)+" a "+hora(fin);
  const resumen = revisar.length ? "Revisar "+lista(revisar) : "Sin coincidencias aún";
  const estado = despacho ? (propuesto ? "Priorizar el pallet "+propuesto.id : "Sin candidatos") : resumen;
  const relato = min<15 ? "A y B siguen en la cámara 1." : min<35 ? "A pasó a la cámara 2 a las 08:15." : "A salió a las 08:15. C entró a las 08:35.";

  useEffect(() => {
    if (!play || min === 40) return;
    const id = window.setTimeout(() => {
      mover(min+1);
      if(min+1===40) reproducir(false);
    }, 225);
    return () => window.clearTimeout(id);
  }, [play,min]);

  function ir(envio:boolean) {
    reproducir(false);
    mover(40);
    avanzar(envio);
  }

  return <section ref={demo} className={css.demo} aria-label="Simulación de trazabilidad">
    <div className={css.barra}>
      <div className={css.pasos} role="group" aria-label="Etapa de la simulación">
        <button type="button" aria-pressed={!despacho} onClick={()=>ir(false)}><Thermometer size={18}/>1. Alerta</button>
        <button type="button" aria-pressed={despacho} onClick={()=>ir(true)}><Truck size={18}/>2. Despacho</button>
      </div>
      <button type="button" className={css.reiniciar} onClick={()=>{ir(false);cambiar(0);ajustar(24);exigir(48);}} aria-label="Reiniciar simulación">
        <RotateCcw size={17}/><span>Reiniciar</span>
      </button>
    </div>

    <div className={css.panel}>
      <div className={css.vista}>
        <div className={css.momento}><span>{despacho ? "Antes del despacho" : "C1 · "+sensor+" · "+(activa ? "En alerta" : min<inicio ? "En rango" : "Fin de alerta")}</span>
          <strong>{hora(min)}</strong>
        </div>
        <Camaras min={min} activa={activa} revisar={revisar.map(p=>p.id)}
          ganador={despacho ? propuesto?.id : undefined}
          descripcion={`A las ${hora(min)}, la cámara 1 contiene ${ahora} y la cámara 2 contiene ${lista(pallets.filter(p=>!enPrimera(p,min)))}. ${estado}.`}/>
        <div className={css.claves}>
          <span>Sin coincidencia</span><span>En revisión</span>{despacho && propuesto && <span>Prioridad</span>}
        </div>
        {!despacho ? <>
          <div className={css.reloj}>
            <button type="button" className={css.play} aria-label={play?"Pausar recorrido":"Reproducir recorrido"} onClick={()=>{
              if(min===40)mover(0);
              reproducir(!play);
            }}>{play ? <Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
            <div className={css.tiempo}>
              <svg aria-hidden="true" className={css.curva} viewBox="0 0 400 40" preserveAspectRatio="none">
                <rect x={inicio*10} width={(fin-inicio)*10} height="40" rx="2" fill="#ffdfbc" opacity=".55" />
                <path d="M0 22H400" stroke="#c05e23" strokeDasharray="3 4" vectorEffect="non-scaling-stroke"/>
                <polyline points={Array.from({length:41},(_,n)=>n*10+","+altura(n)).join(" ")} stroke="#2658d2" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
                <path d={`M${min*10} ${altura(min)}V40`} stroke="#123bd6" vectorEffect="non-scaling-stroke"/>
                <circle cx={min*10} cy={altura(min)} r="3.7" fill={activa?"#c54a0b":"#123bd6"} stroke="white"/>
              </svg>
              <div className={css.riel}><span style={{left:inicio*2.5+"%",width:(fin-inicio)*2.5+"%"}} /></div>
              <input aria-label="Hora de observación" type="range" min={0} max={40} value={min} aria-valuetext={hora(min)+", "+sensor}
                onChange={e=>{reproducir(false);mover(+e.target.value);}}/>
              <div className={css.ticks}>{[0,10,20,30,40].map(n=><span key={n}>{hora(n)}</span>)}</div>
            </div>
          </div>
          <p className={css.guia}>Arrastra el reloj o reproduce el recorrido. En este ejemplo, la alerta se activa sobre 4 °C.</p>
        </> : <div className={css.ruta}>
          <label htmlFor="transito">Viaje y esperas <strong>{viaje} h</strong></label>
          <input type="range" id="transito" min="12" max="72" value={viaje} aria-valuetext={viaje+" horas"} onChange={e=>ajustar(+e.target.value)}/>
          <div className={css.opciones}>{[24,36,64].map(t=>
            <button key={t} type="button" aria-pressed={viaje===t} onClick={()=>ajustar(t)}>{t} h</button>)}</div>
        </div>}
      </div>

      <div className={css.decision}>
        {despacho ? <div className={css.selector}>
          <label htmlFor="vida">Vida útil mínima al recibir</label>
          <select id="vida" value={minimo} onChange={e=>exigir(+e.target.value)}>
            {[36,48,72].map(n=><option value={n} key={n}>{n} horas</option>)}
          </select>
        </div> : <div className={css.selector}>
          <label htmlFor="periodo">Alerta en cámara 1</label>
          <select id="periodo" value={escenario} onChange={e=>{ir(false);cambiar(+e.target.value);}}>
            {alertas.map(([a,b],i)=><option key={i} value={i}>{hora(a)} a {hora(b)}</option>)}
          </select>
        </div>}
        <div aria-live={play?"off":"polite"} aria-atomic="true">
          <h2>{estado}</h2>
          <p>{despacho ?
            propuesto ? `Llegaría con ${propuesto.restante} h de vida útil. Entre los que cumplen, vence primero.` :
            "Los pallets disponibles no cumplen el mínimo al llegar. Prueba acortar el traslado." :
            `En C1 a las ${hora(min)} · ${ahora}. ${relato}`}</p>
        </div>
        <table>
          <thead><tr><th>Pallet</th><th>{despacho ? "Al salir" : "Ubicación"}</th><th>{despacho ? "Al recibir" : "En alerta"}</th></tr></thead>
          <tbody>{filas.map(p=>
            <tr key={p.id} className={p.duracion ? css.alerta : despacho && p.id===propuesto?.id ? css.elegido : undefined}>
              <th scope="row">{p.id}</th><td>{despacho ? p.vida+" h" : enPrimera(p,min)?"Cámara 1":"Cámara 2"}</td>
              <td>{!despacho ? p.duracion+" min" : p.duracion ? "En revisión" : p.restante+" h"+(p.cumple?" ✓":" · Insuficiente")}</td>
            </tr>)}</tbody>
        </table>
        {despacho ? <p className={css.nota}>Se excluyen los pallets en revisión por la alerta de {periodo}. Solo Calidad puede liberarlos.</p>
        : <p className={css.nota}>Los minutos indican coincidencia de horarios. Calidad evalúa la condición del producto.</p>}
        <button type="button" className={css.accion} onClick={()=>{
          ir(!despacho);
          if ((demo.current?.getBoundingClientRect().top ?? 0)<64) demo.current?.scrollIntoView({block:"start"});
          requestAnimationFrame(() => demo.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus({preventScroll:true}));
        }}>
          {despacho ? "Volver a la alerta" : "Simular el despacho"} <ArrowRight size={18}/>
        </button>
      </div>
    </div>
  </section>;
}
