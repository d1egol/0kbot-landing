"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function CopiarTema({ texto }: { texto: string }) {
  const [copiado, actualizar] = useState("");
  const campo = useRef<HTMLTextAreaElement>(null);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      actualizar(texto);
      trackEvent("tema_copiado");
    } catch {
      if (campo.current) {
        campo.current.hidden = false;
        campo.current.select();
      }
    }
  }
  return <>
    <button type="button" className="copiar-tema" onClick={copiar} aria-live="polite">
      {copiado === texto ? "Tema copiado" : "Copiar tema para la reunión"}
    </button>
    <textarea ref={campo} readOnly hidden value={texto} aria-label="Tema para copiar"
      className="w-full min-h-20 bg-white text-slate-950 p-3 rounded-lg" />
  </>;
}
