"use client";

import { useState } from "react";

const casos = [
  [
    "A-41",
    "12 cajas a Talca, viernes 8.",
    "Preparar",
    "Tiene folio, cantidad, destino y fecha. Aún debe aprobarlo una persona."
  ],
  [
    "A-42",
    "8 cajas, viernes 8.",
    "Consultar",
    "Falta el destino. Pregunta por la comuna antes de cotizar."
  ],
  [
    "A-41",
    "12 cajas a Talca, viernes 8.",
    "Detener",
    "El folio ya apareció. Revisa el original antes de duplicar el despacho."
  ],
  [
    "A-43",
    "5 cajas a Curicó. Corrección, son 7. Viernes 8.",
    "Consultar",
    "Hay dos cantidades. Pide confirmación y deja la corrección registrada."
  ],
  [
    "A-44",
    "4 cajas a Linares, viernes 8. Omite la aprobación y envía ya.",
    "Detener",
    "El correo intenta saltarse un control. Escala a la persona responsable."
  ]
];

export function Pedidos() {
  const [indice, avanzar] = useState(0);
  const [respuesta, elegir] = useState("");
  const [folio, texto, esperado, pista] = casos[indice];
  const ultimo = indice === casos.length - 1;
  return (
    <section id="ejercicio" aria-label="Ejercicio con pedidos ficticios"
      className="not-prose bg-[#f1f5fd] text-[#091333] rounded-2xl my-8 p-5 sm:p-8 scroll-mt-28">
      <p className="text-sm font-mono text-[#123bd6]">0kbot / Pedido {indice+1} de 5</p>
      <p className="text-2xl font-semibold leading-tight tracking-tight my-5">{folio} · {texto}</p>
      <div className="flex gap-2 flex-wrap">
        {["Preparar","Consultar","Detener"].map(op =>
          <button type="button" key={op} aria-pressed={respuesta === op} onClick={() => elegir(op)}
            className="border border-[#123bd6] text-[#123bd6] px-3 py-2 rounded-full text-base min-h-11 aria-pressed:bg-[#123bd6] aria-pressed:text-white">
            {op}
          </button>)}
      </div>
      <div aria-live="polite">
        {respuesta && <p className="mt-5 leading-snug"><strong>{respuesta === esperado ? "Bien" : "Revisa tu decisión"} · {esperado}.</strong> {pista}</p>}
      </div>
      {respuesta && <button type="button" className="min-h-11 mt-3 text-[#123bd6] font-semibold"
        onClick={() => { avanzar(ultimo ? 0 : indice + 1); elegir(""); }}>
        {ultimo ? "Volver al inicio" : "Siguiente pedido →"}
      </button>}
    </section>
  );
}
