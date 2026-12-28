"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import s from "./ejemplo-caso.module.css";

const casos = {
  "Horas facturables": {
    titulo: "Revisar dos partes de una excavadora",
    registros: [["P-402 · Cierre del día", "1.353,9 h"], ["P-403 · Inicio siguiente", "1.354,4 h"]],
    hallazgo: "Hay media hora entre las lecturas.",
    decision: "Pedir el registro de traslado o uso entre jornadas y contrastarlo con el contrato. La diferencia por sí sola no acredita tiempo facturable.",
    indicador: "Partes devueltos por falta de respaldo.",
  },
  "Pedidos con error": {
    titulo: "Comparar dos códigos de repuesto",
    registros: [["Pedido · Código original", "00124"], ["Catálogo · Código importado", "124"]],
    hallazgo: "La importación pudo eliminar dos ceros.",
    decision: "Retener esta línea y verificar fabricante y código original. Confirmar que ambos identifican la misma pieza antes de sustituirla.",
    indicador: "Pedidos corregidos antes de preparar el envío.",
  },
  "Carga extraviada": {
    titulo: "Seguir el último registro de un pallet",
    registros: [["08:42 · Ingreso confirmado", "Zona A"], ["09:15 · Traslado previsto", "Andén 3"]],
    hallazgo: "El último registro confirmado es Zona A.",
    decision: "Buscar la lectura de recepción en el andén o pedir verificación física. Un traslado previsto no garantiza que el pallet llegó.",
    indicador: "Minutos hasta confirmar la ubicación.",
  },
} as const;

export default function EjemploCaso({ tema }: { tema: string }) {
  if (!Object.hasOwn(casos, tema)) return null;
  return <Detalle key={tema} tema={tema as keyof typeof casos} />;
}

function Detalle({tema}: {tema: keyof typeof casos}) {
  const [ver, mostrar] = useState(false);
  const caso = casos[tema];
  return <details className={s.ficha} onToggle={e => {
    if (e.currentTarget.open) trackEvent("muestra_caso_abierta");
  }}>
    <summary>{caso.titulo}</summary>
    <div className={s.cuerpo}>
      <small>Ejemplo con datos ficticios</small>
      {caso.registros.map(([nombre,valor]) => <div className={s.fila} key={nombre}>
        <span>{nombre}</span><b>{valor}</b>
      </div>)}
      <button type="button" aria-expanded={ver} onClick={() => mostrar(!ver)}>
        {ver ? "Ocultar revisión" : "Ver qué revisaríamos"}
      </button>
      {ver && <div className={s.hallazgo}>
        <strong>{caso.hallazgo}</strong>
        <p>{caso.decision}</p>
        <p><b>Qué medir</b> · {caso.indicador}</p>
      </div>}
    </div>
  </details>;
}
