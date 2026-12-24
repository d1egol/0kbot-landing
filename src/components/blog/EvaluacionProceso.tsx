"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Printer, RefreshCw } from "lucide-react";
import { bloques, evaluar, preguntas, procesos, type Respuesta, type Respuestas } from "@/lib/evaluar-proceso";
import { AGENDA_URL } from "@/lib/constants";
import { trackCTAClick, trackEvent } from "@/lib/analytics";
import s from "./evaluacion.module.css";

const opciones: Respuesta[] = ["Sí", "No", "Por revisar"];

export function EvaluacionProceso() {
  const [indice, proceso] = useState(0);
  const [pagina, ir] = useState(0);
  const [datos, guardar] = useState<Respuestas>({});
  const [aviso, avisar] = useState(false);
  const [reinicio, confirmar] = useState(false);
  const zona = useRef<HTMLDivElement>(null);
  const finalizado = useRef(false);
  const cantidad = Object.keys(datos).length;
  const actual = procesos[indice];
  const grupo = preguntas.slice(pagina * 3, pagina * 3 + 3);
  const resultado = pagina === bloques.length ? evaluar(datos) : null;
  const faltante = grupo.find(p => !datos[p.id]);
  const negativas = resultado ? preguntas.length - resultado.afirmativas - resultado.dudas : 0;

  // El artículo puede montarse después de que el navegador haya buscado el ancla.
  useEffect(() => {
    if (window.location.hash !== "#evaluacion") return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === "#evaluacion") {
        zona.current?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function cambiar(n: number) {
    ir(n);
    avisar(false);
    confirmar(false);
    requestAnimationFrame(() => {
      zona.current?.focus({ preventScroll: true });
      zona.current?.scrollIntoView({ block: "start" });
    });
  }

  function siguiente() {
    if (faltante) {
      avisar(true);
      zona.current?.querySelector<HTMLInputElement>('input[name="' + faltante.id + '"]')?.focus();
      return;
    }
    if (pagina === bloques.length - 1 && !finalizado.current) {
      trackEvent("evaluacion_completada");
      finalizado.current = true;
    }
    cambiar(pagina + 1);
  }

  function empezar() {
    guardar({});
    proceso(0);
    finalizado.current = false;
    cambiar(0);
  }

  const plan = resultado && <ol className={s.plan}>{resultado.acciones.map(accion =>
    <li key={accion}>{accion}</li>
  )}</ol>;

  return <div className={"not-prose " + s.raiz} id="evaluacion">
    <div className={s.caja} ref={zona} tabIndex={-1} role="region"
      aria-label={resultado ? "Tu resultado" : "Evaluación de automatización. " + bloques[pagina]}>
      <div className={s.cabecera}>
        <span>{resultado ? "Tu evaluación" : "Paso " + (pagina + 1) + " de 4"}</span>
        <span aria-live="polite">{cantidad} de 12 respuestas</span>
      </div>
      <div aria-hidden="true" className={s.progreso}>
        {preguntas.map(p => <i key={p.id} data-listo={!!datos[p.id]} />)}
      </div>
      {resultado ? <>
        <div className={s.resultado}>
          <div className={s.sello}><strong>{resultado.afirmativas}</strong><span>/ 12</span></div>
          <div><span className={s.kicker}>{actual.nombre}</span>
            <h2>{resultado.titulo}</h2></div>
        </div>
        <p>{resultado.afirmativas} {resultado.afirmativas === 1 ? "afirmativa" : "afirmativas"} · {negativas} {negativas === 1 ? "negativa" : "negativas"} · {resultado.dudas} por revisar</p>
        <p>{resultado.motivo}</p>
        <h3>Tu plan de tres pasos</h3>
        {plan}
        <div className={s.medida}><strong>Qué medir</strong><p>{actual.medida}.</p>
          <a href={actual.recurso} onClick={() => trackCTAClick("Ver ejemplo", "evaluacion_proceso")}>{actual.enlace} <ArrowRight size={15}/></a>
        </div>
        <h3>Revisemos un caso juntos</h3>
        <p>Trae un ejemplo sin datos personales. En 30 minutos revisamos el primer paso y cómo medir el cambio. Tú decides si compartes tu resultado.</p>
        <div className={s.fila}>
          <a className={s.principal} href={AGENDA_URL} target="_blank" rel="noopener noreferrer"
            onClick={() => trackCTAClick("Agendar 30 minutos", "evaluacion_proceso")}>
            Agendar sin costo <ArrowUpRight size={18}/>
          </a>
          <button className={s.secundario} type="button" onClick={() => {
            trackEvent("evaluacion_imprimir"); window.print();
          }}><Printer size={17}/> Imprimir o guardar PDF</button>
        </div>
        {createPortal(<div className={s.hoja}>
          <div className={s.cabecera}><b>0kbot</b> Evaluación de automatización</div>
          <h1>{actual.nombre}</h1>
          <h2>{resultado.afirmativas} de 12 · {resultado.titulo}</h2>
          <p>{resultado.motivo}</p>
          <h3>Tu plan de tres pasos</h3>{plan}
          <p><strong>Qué medir</strong> · {actual.medida}.</p>
          <h3>Tus respuestas</h3>
          {preguntas.map(p => <div key={p.id} className={s.registro}><span>{p.texto}</span><b>{datos[p.id]}</b></div>)}
          <p>Esta guía es orientativa. Valida permisos, costos y condiciones de prueba con tu equipo.</p>
          <p><strong>0kbot.com</strong> · hola@0kbot.com · <a href={AGENDA_URL}>Agendar 30 minutos sin costo</a></p>
        </div>, document.body)}
      </> : <>
        {pagina === 0 && <div className={s.selector}>
          <label htmlFor="proceso-0kbot">¿Qué proceso quieres evaluar?</label>
          <select id="proceso-0kbot" value={indice} disabled={cantidad > 0}
            onChange={e => proceso(Number(e.target.value))}>
            {procesos.map((p,i) => <option key={p.nombre} value={i}>{p.nombre}</option>)}
          </select>
          <p>{cantidad ? "Para cambiar el proceso, reinicia la evaluación." : actual.ejemplo}</p>
        </div>}
        <h2>{bloques[pagina]}</h2>
        {grupo.map((p,i) => <fieldset key={p.id} className={s.pregunta} data-falta={aviso && !datos[p.id]}>
          <legend><span>{String(pagina * 3 + i + 1).padStart(2, "0")}</span> {p.texto}</legend>
          <div className={s.respuestas}>
            {opciones.map(op => <label key={op}>
              <input type="radio" name={p.id} checked={datos[p.id] === op} value={op}
                onChange={() => {
                  if (!cantidad) trackEvent("evaluacion_iniciada");
                  guardar({ ...datos, [p.id]: op });
                  avisar(false);
                }}/>
              <span>{datos[p.id] === op && <Check size={15} aria-hidden="true" />}{op}</span>
            </label>)}
          </div>
        </fieldset>)}
        {aviso && faltante && <p role="alert" className={s.error}>Falta una respuesta. Si tienes dudas, elige «Por revisar».</p>}
      </>}
      <div className={s.navegar}>
        {pagina > 0 && <button type="button" className={s.texto} onClick={() => cambiar(pagina - 1)}>
          <ArrowLeft size={16}/>{resultado ? "Revisar respuestas" : "Atrás"}</button>}
        {!resultado && <button type="button" className={s.principal} onClick={siguiente}>
          {pagina === 3 ? "Ver mi plan" : "Continuar"} <ArrowRight size={17}/>
        </button>}
        {resultado && !reinicio && <button type="button" className={s.texto} onClick={() => confirmar(true)}>
          <RefreshCw size={15}/>Reiniciar</button>}
      </div>
      {!resultado && <div className={s.privado}>
        <span>Sin registro. Tus respuestas quedan en esta pestaña.</span>
        {cantidad > 0 && !reinicio && <button type="button" className={s.texto} onClick={() => confirmar(true)}>Reiniciar</button>}
      </div>}
      {reinicio && <div className={s.medida} role="group" aria-label="Confirmar reinicio">
        <strong>¿Borrar tus respuestas para empezar de nuevo?</strong>
        <div className={s.fila}><button type="button" className={s.secundario} onClick={() => confirmar(false)}>Conservar</button>
        <button type="button" className={s.texto} onClick={empezar}>Sí, reiniciar</button></div>
      </div>}
    </div>
    <details className={s.resumen}>
      <summary>Leer las 12 preguntas juntas</summary>
      <ol>{preguntas.map(p => <li key={p.id}>{p.texto}</li>)}</ol>
    </details>
  </div>;
}

export function AgendaProceso({ origen, lateral = false }: { origen: string; lateral?: boolean }) {
  return <a href={AGENDA_URL} target="_blank" rel="noopener noreferrer"
    className={lateral ? "block text-center bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-accent transition-colors" : "not-prose " + s.principal + " !text-white"}
    onClick={() => trackCTAClick("Agendar 30 minutos", origen)}>
    {lateral ? "Agendar 30 minutos sin costo ↗" : <>Agendar 30 minutos sin costo <ArrowUpRight size={18} /></>}
  </a>;
}
