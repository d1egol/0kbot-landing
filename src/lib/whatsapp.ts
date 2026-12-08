/**
 * Enlaces de WhatsApp con origen: el mensaje prellenado termina con
 * «Vengo de: <página>» (y, si el visitante llegó por un correo o una campaña,
 * «· <origen>») para saber desde dónde escribió cada persona.
 *
 * Todo es función pura (sin window ni next/*), así que sirve igual en servidor y en cliente.
 */
import { WHATSAPP_MENSAJE_BASE, WHATSAPP_NUMBER } from "@/lib/constants";

/** Claves de la URL que marcan el origen, en orden de prioridad. */
export const CLAVES_ORIGEN = ["origen", "utm_source"] as const;

/** Clave de sessionStorage donde se recuerda el origen durante la visita. */
export const CLAVE_ORIGEN_SESION = "okbot_origen";

const LARGO_MAX_ORIGEN = 40;
const LARGO_MAX_PAGINA = 80;

/** Deja el origen en un texto corto y seguro: letras, números, guion, punto, guion bajo. */
export function limpiarOrigen(valor: string | null | undefined): string | null {
  if (!valor) return null;
  const limpio = valor
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, LARGO_MAX_ORIGEN)
    .replace(/-+$/g, "");
  return limpio || null;
}

/** Lee el origen de una query string (`?origen=` gana sobre `?utm_source=`). */
export function leerOrigen(search: string | null | undefined): string | null {
  if (!search) return null;
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search);
  } catch {
    return null;
  }
  for (const clave of CLAVES_ORIGEN) {
    const origen = limpiarOrigen(params.get(clave));
    if (origen) return origen;
  }
  return null;
}

/** Nombre legible de la página: la ruta sin query ni ancla; la portada se muestra como «/ (inicio)». */
export function nombrePagina(ruta: string | null | undefined): string {
  // Sin caracteres de control: un salto de línea en la ruta no debe agregar líneas al mensaje.
  const base = (ruta ?? "").split(/[?#]/)[0].replace(/[\u0000-\u001f\u007f]+/g, "").trim();
  if (!base || base === "/") return "/ (inicio)";
  const normal = (base.startsWith("/") ? base : `/${base}`).replace(/\/+$/, "");
  return normal.slice(0, LARGO_MAX_PAGINA);
}

/** Texto del mensaje: base + «Vengo de: /servicios · correo». */
export function construirMensajeWhatsapp(ruta?: string | null, origen?: string | null): string {
  const etiqueta = origen ? `${nombrePagina(ruta)} · ${origen}` : nombrePagina(ruta);
  return `${WHATSAPP_MENSAJE_BASE}\nVengo de: ${etiqueta}`;
}

/** URL wa.me con el mensaje prellenado. */
export function construirUrlWhatsapp(ruta?: string | null, origen?: string | null): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(construirMensajeWhatsapp(ruta, origen))}`;
}

/** Subconjunto de Storage que usamos (permite probarlo sin navegador). */
export interface AlmacenOrigen {
  getItem(clave: string): string | null;
  setItem(clave: string, valor: string): void;
}

/**
 * Envuelve el almacén del navegador con una copia en memoria. Si sessionStorage está
 * bloqueado (cookies bloqueadas, algunos modos privados), el origen igual sobrevive a la
 * navegación interna dentro de la misma carga de página. Nunca lanza.
 */
export function almacenConRespaldo(principal?: AlmacenOrigen | null): AlmacenOrigen {
  const memoria = new Map<string, string>();
  return {
    getItem(clave) {
      try {
        const valor = principal?.getItem(clave);
        if (valor != null) return valor;
      } catch {
        // almacén bloqueado: seguimos con la memoria
      }
      return memoria.get(clave) ?? null;
    },
    setItem(clave, valor) {
      memoria.set(clave, valor);
      try {
        principal?.setItem(clave, valor);
      } catch {
        // almacén bloqueado: queda solo en memoria
      }
    },
  };
}

/**
 * Origen de la visita: el de la URL actual si lo trae (y lo recuerda para el resto
 * de la visita) o, si no, el que quedó guardado al entrar. Nunca lanza.
 */
export function resolverOrigen(search: string | null | undefined, almacen?: AlmacenOrigen | null): string | null {
  const deUrl = leerOrigen(search);
  try {
    if (deUrl) {
      almacen?.setItem(CLAVE_ORIGEN_SESION, deUrl);
      return deUrl;
    }
    return limpiarOrigen(almacen?.getItem(CLAVE_ORIGEN_SESION));
  } catch {
    return deUrl;
  }
}
