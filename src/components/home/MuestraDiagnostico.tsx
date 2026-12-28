"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { trackEvent } from "@/lib/analytics";
import { PUERTAS_PORTADA } from "@/lib/servicios";
import { pasosPedido, estimarPedido } from "@/lib/muestra";
import s from "./muestra.module.css";

const pesos = (n: number) => "$" + n.toLocaleString("es-CL");

export default function MuestraDiagnostico() {
  const [volumen, cambiar] = useState(300);
  const [etapa, elegir] = useState(0);
  const paso = pasosPedido[etapa];
  const r = estimarPedido(volumen);
  const diagnostico = PUERTAS_PORTADA.find(p => p.slug === "radiografia")!;
  const frentes = pasosPedido.map(p => ({ ...p, valor: Math.round(volumen * (p.hoy - p.meta) * r.valorHora / 60) }));
  return (
    <details className={s.muestra} id="ejemplo-diagnostico"
      onToggle={e => { if (e.currentTarget.open) trackEvent("diagnostico_muestra_abierta"); }}>
      <summary><span>Ver un diagnóstico de ejemplo<small className={s.plazo}>Servicio · {diagnostico.desde} + IVA · {diagnostico.plazo}</small></span></summary>
      <div className={s.ficha}>
        <span className={s.nota}>Distribuidora ficticia · Valores en CLP</span>
        <h3>Del correo al retiro</h3>
        <p>¿Conviene automatizar la toma de pedidos? Elige un paso del mapa para revisar la propuesta.</p>
        <div className={s.pasos} role="group" aria-label="Etapas del pedido">
          {frentes.map((p, i) => <button type="button" key={p.titulo} aria-pressed={i === etapa}
            aria-controls="paso-pedido" onClick={() => elegir(i)}>
            {p.titulo}<span>{p.hoy} → {p.meta} min</span><b>{pesos(p.valor)}</b>
          </button>)}
        </div>
        <p className={s.aclaracion}>Tiempo mensual valorizado por etapa, de la situación actual a la meta.</p>
        <div id="paso-pedido" className={s.detalle} aria-live="polite">
          <p>{paso.antes}</p>
          <p><strong>Probaríamos</strong> · {paso.cambio}</p>
          <p><strong>Mediríamos</strong> · {paso.control}.</p>
          <p><strong>Complejidad estimada</strong> · {paso.dificultad}</p>
        </div>
        <div className={s.calculo}>
          <label htmlFor="pedidos-muestra">Pedidos al mes <strong>{volumen}</strong></label>
          <input id="pedidos-muestra" type="range" min="30" max="900" step="30" value={volumen}
            onChange={e => cambiar(e.currentTarget.valueAsNumber)} />
          <div aria-live="polite" aria-atomic="true">
            <strong>{r.horas} h al mes · {pesos(r.capacidad)}</strong>
            <p>De {r.hoy} a {r.meta} minutos por pedido entre los tres pasos, a {pesos(r.valorHora)} por hora.</p>
            <p>Implementación hipotética, aparte del diagnóstico · {pesos(r.inversion)} más {pesos(r.mensual)} al mes, sin IVA.
              {r.meses === null ? " Con este volumen el tiempo valorizado no cubre el costo mensual." :
                " Si cada hora evita un gasto real, recuperarías la inversión en " + (Math.ceil(r.meses * 10) / 10).toLocaleString("es-CL") + " meses."}</p>
          </div>
        </div>
        <div aria-live="polite" className={s.pasoInicial}>
          <strong>{r.meses === null ? "Primero ordenaría el registro" : "Primero probaría el registro del pedido"}</strong>
          <p>{r.meses === null
            ? "Con este volumen evitaría invertir en una integración. Probaría una plantilla compartida y revisaría los errores."
            : "Es la etapa con mayor tiempo recuperable. Revisaría 20 pedidos con Ventas y Bodega antes de conectar sistemas."}</p>
        </div>
        <p>El tiempo liberado solo reduce costos si evita un gasto real. Estas cifras ilustran una hipótesis.</p>
        <p><strong>Qué recibes por {diagnostico.desde} + IVA</strong> · Un mapa de tu proceso, al menos tres oportunidades de ahorro potencial en pesos y una propuesta a precio cerrado en {diagnostico.plazo}.</p>
        <AgendaDirecta location="muestra_diagnostico" className={s.enlace}>Revisar mi proceso en 30 min sin costo <ArrowUpRight size={17} aria-hidden /></AgendaDirecta>
      </div>
    </details>
  );
}
