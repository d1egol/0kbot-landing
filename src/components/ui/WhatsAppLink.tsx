"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { trackCTAClick } from "@/lib/analytics";
import { construirUrlWhatsapp, resolverOrigen } from "@/lib/whatsapp";

// El origen no cambia dentro de una misma carga de página: no hay nada a qué suscribirse.
const suscribir = () => () => {};

function leerOrigenDelNavegador(): string | null {
  let almacen: Storage | null = null;
  try {
    almacen = window.sessionStorage;
  } catch {
    // storage bloqueado: seguimos solo con la URL
  }
  return resolverOrigen(window.location.search, almacen);
}

interface WhatsAppLinkProps {
  ctaName: string;
  location: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
  nuevaPestana?: boolean;
}

/**
 * Enlace a WhatsApp con mensaje prellenado «… Vengo de: <página>».
 * Servidor e hidratación usan solo la ruta (sin desajuste de hidratación); ya en el navegador,
 * suma el origen de la URL (`?origen=` / `?utm_source=`) o el recordado durante la visita.
 */
export default function WhatsAppLink({
  ctaName,
  location,
  className,
  children,
  "aria-label": ariaLabel,
  nuevaPestana,
}: WhatsAppLinkProps) {
  const ruta = usePathname() ?? "/";
  const origen = useSyncExternalStore(suscribir, leerOrigenDelNavegador, () => null);

  return (
    <a
      href={construirUrlWhatsapp(ruta, origen)}
      className={className}
      aria-label={ariaLabel}
      target={nuevaPestana ? "_blank" : undefined}
      rel={nuevaPestana ? "noopener noreferrer" : undefined}
      onClick={() => trackCTAClick(ctaName, location)}
    >
      {children}
    </a>
  );
}
