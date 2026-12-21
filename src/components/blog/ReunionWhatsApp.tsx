"use client";

import { AGENDA_URL } from "@/lib/constants";
import { trackCTAClick } from "@/lib/analytics";

export function ReunionWhatsApp({origen="guia_whatsapp"}:{origen?:string}) {
  return <a href={AGENDA_URL} target="_blank" rel="noopener noreferrer"
    className="not-prose inline-flex min-h-12 items-center justify-center rounded-full bg-[#123bd6] px-5 py-3 text-center text-base font-semibold !text-white hover:bg-[#0b2ca7] focus-visible:outline-2 focus-visible:outline-offset-4"
    onClick={()=>trackCTAClick("Agendar 30 minutos",origen)}>Agendar 30 minutos sin costo ↗</a>;
}
