"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { trackCTAClick } from "@/lib/analytics";
import { almacenConRespaldo, construirUrlWhatsapp, resolverOrigen, type AlmacenOrigen } from "@/lib/whatsapp";

// El origen no cambia dentro de una misma carga de página: no hay nada a qué suscribirse.
const suscribir = () => () => {};

// Uno por carga de página (solo se crea en el navegador): sessionStorage con copia en memoria.
let almacen: AlmacenOrigen | null = null;

function almacenDelNavegador(): AlmacenOrigen {
  if (!almacen) {
    let sesion: Storage | null = null;
    try {
      sesion = window.sessionStorage;
    } catch {
      // storage bloqueado: queda la copia en memoria
    }
    almacen = almacenConRespaldo(sesion);
  }
  return almacen;
}

function leerOrigenDelNavegador(): string | null {
  return resolverOrigen(window.location.search, almacenDelNavegador());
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
