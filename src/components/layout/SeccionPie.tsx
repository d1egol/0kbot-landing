"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export default function SeccionPie({ titulo, children }: { titulo: string; children: ReactNode }) {
  const [abierto, cambiar] = useState(false);
  const fijo = titulo === "Contacto";
  const id = "pie-" + titulo;
  return <div>
    <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-primary-foreground/80">
      <span className={fijo ? "block mb-4" : "hidden md:block md:mb-4"}>{titulo}</span>
      {!fijo && <button type="button" aria-expanded={abierto} aria-controls={id}
        onClick={() => cambiar(!abierto)}
        className="flex w-full min-h-11 items-center justify-between border-t border-white/20 uppercase tracking-wider md:hidden">
        {titulo}<ChevronDown size={18} aria-hidden className={abierto ? "rotate-180" : ""} />
      </button>}
    </h4>
    <div id={id} className={fijo || abierto ? "" : "hidden md:block"}>{children}</div>
  </div>;
}
