"use client";

import { type ReactNode } from "react";
import { AGENDA_URL } from "@/lib/constants";
import { trackCTAClick } from "@/lib/analytics";

type Props = {
  location: string;
  children: ReactNode;
  className?: string;
  onBeforeOpen?: () => void;
};

// El usuario elige si quiere compartir su caso. Sin respuestas ni identificadores en la URL.
export default function AgendaDirecta({ children, className, location, onBeforeOpen }: Props) {
  return <a className={className} href={AGENDA_URL} target="_blank" rel="noopener noreferrer"
    onClick={() => { trackCTAClick("abrir_agenda", location); onBeforeOpen?.(); }}>
    {children}
  </a>;
}
