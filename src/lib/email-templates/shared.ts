import { construirUrlWhatsapp } from "@/lib/whatsapp";

/**
 * Tokens compartidos para los 6 email templates de 0kbot.
 * Single source of truth para colores, labels reutilizables y helpers.
 */

// Brand color tokens — reusados por los 6 templates
export const EMAIL_COLORS = {
  primary: "#1E40AF",
  accent: "#1E40AF",
  bg: "#FBFBF9",
  surface: "#FFFFFF",
  border: "#E5E2DB",
  textDark: "#1A1A1A",
  textMid: "#4A4A4A",
} as const;

// Re-export desde constants.ts — single source of truth.
// Mantiene compatibilidad para los templates que ya hacían `import { TAMANO_LABELS } from "./shared"`.
export { TAMANO_LABELS } from "@/lib/constants";

export const TIMELINE_LABELS: Record<string, string> = {
  "Lo antes posible — tengo un problema urgente": "🔴 Urgente",
  "En los próximos 3 meses": "🟡 3 meses",
  "En el segundo semestre": "🟢 Segundo semestre",
  "Estoy explorando opciones": "⚪ Explorando",
};

/**
 * Escapa un dato escrito por la persona antes de ponerlo en el HTML del correo
 * (texto o atributo). Sin esto, un `<a href>` en «empresa» saldría como enlace activo
 * en un correo enviado desde hola@0kbot.com.
 */
export function escaparHtml(valor: string | null | undefined): string {
  if (valor === null || valor === undefined) return "";
  return String(valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ENLACE_OMITIDO = "[enlace omitido]";

// https://..., www..., o dominios sueltos (algo.cl, algo.com/ruta). El TLD pide 2+ letras
// después del último punto, así que «S.A.» no cae.
const PATRON_ENLACE =
  /(?:https?:\/\/|www\.)\S+|[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)*\.[a-z]{2,}(?![\p{L}\p{N}])(?:[/:?#]\S*)?/giu;

/**
 * Texto de la persona para reflejarlo en una confirmación (va al correo que ella escribió,
 * que puede ser de un tercero): omite todo lo que parezca enlace, quita caracteres de
 * control, junta espacios, corta en `max` caracteres con «…» y devuelve el resultado ya
 * escapado. Los avisos internos a hola@ NO usan esto: ahí va el dato completo.
 */
export function textoReflejable(valor: string | null | undefined, max: number): string {
  if (valor === null || valor === undefined) return "";
  const limpio = String(valor)
    .replace(PATRON_ENLACE, ENLACE_OMITIDO)
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const letras = Array.from(limpio);
  const cortado = letras.length > max ? `${letras.slice(0, max).join("").trimEnd()}…` : limpio;
  return escaparHtml(cortado);
}

/** Saludo de las confirmaciones: «Hola Ana,» o solo «Hola,» si el nombre es vacío o un enlace. */
export function saludoHtml(nombre: string | null | undefined): string {
  const primero = textoReflejable(String(nombre ?? "").trim().split(/\s+/)[0], 40);
  return !primero || primero === ENLACE_OMITIDO ? "Hola," : `Hola ${primero},`;
}

const ENTIDADES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  "#39": "'",
  nbsp: " ",
};

function decodificarEntidades(texto: string): string {
  // Una sola pasada: «&amp;lt;» queda «&lt;», no «<».
  return texto.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_m, e: string) => ENTIDADES[e]);
}

/**
 * Versión en texto plano de un correo HTML (parte `text` del envío).
 * Los enlaces conservan su URL: `<a href="U">T</a>` pasa a `T (U)`, o solo `U` si coinciden.
 */
export function htmlATexto(html: string): string {
  const sinMarcado = html
    .replace(/<head[\s\S]*?<\/head>/gi, "")
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, "")
    // El HTML no distingue saltos del código fuente: se colapsa antes de marcar los saltos reales.
    .replace(/\s+/g, " ")
    .replace(
      /<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
      (_m, url: string, texto: string) => {
        const t = texto.replace(/<[^>]+>/g, "").trim();
        const u = url.trim();
        if (!u) return t;
        if (t === u) return u;
        if (u.toLowerCase().startsWith("mailto:") && t === u.slice(7)) return t;
        return `${t} (${u})`;
      }
    )
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi, ": ")
    .replace(/<\/(?:p|h[1-6])>/gi, "\n\n")
    .replace(/<\/(?:div|tr|li|table)>/gi, "\n")
    .replace(/<[^>]+>/g, "");

  return decodificarEntidades(sinMarcado)
    .split("\n")
    .map((linea) => linea.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Enlace `https://wa.me/<dígitos>` para el teléfono que dejó la persona, o null si no sirve.
 * Deja solo dígitos. 9 dígitos son un número chileno, móvil o fijo (se antepone 56);
 * de 10 a 15 se dejan igual; con menos de 9 (o más de 15, el máximo E.164) no hay enlace.
 */
export function enlaceWhatsappTelefono(telefono: string | null | undefined): string | null {
  const digitos = (telefono ?? "").replace(/\D/g, "");
  // En Chile todo número (móvil o fijo) tiene 9 dígitos: se antepone 56. Con 8 es un formato
  // antiguo ambiguo; de 10 a 15 se asume que ya trae código de país.
  if (digitos.length === 9) return `https://wa.me/56${digitos}`;
  if (digitos.length < 10 || digitos.length > 15) return null;
  return `https://wa.me/${digitos}`;
}

/** Celda de teléfono de los avisos internos: número escapado y, si sirve, enlace a WhatsApp. */
export function telefonoHtml(telefono: string): string {
  const url = enlaceWhatsappTelefono(telefono);
  const texto = escaparHtml(telefono);
  return url
    ? `${texto} · <a href="${escaparHtml(url)}" style="color: ${EMAIL_COLORS.primary};">WhatsApp</a>`
    : texto;
}

/** Enlace de WhatsApp de las confirmaciones (con origen «correo-confirmacion»). */
export function urlWhatsappCorreo(): string {
  return construirUrlWhatsapp(null, "correo-confirmacion");
}

/** Pie común de las 3 confirmaciones, en 2 líneas. */
export function pieConfirmacionHtml(): string {
  return `<p style="color: ${EMAIL_COLORS.textMid}; font-size: 12px; margin: 0 0 6px;">0KBOT CONSULTING SPA · Santiago, Chile · <a href="https://0kbot.com" style="color: ${EMAIL_COLORS.textMid};">0kbot.com</a></p>
      <p style="color: ${EMAIL_COLORS.textMid}; font-size: 12px; margin: 0;">Usamos tus datos solo para responderte. <a href="https://0kbot.com/privacidad" style="color: ${EMAIL_COLORS.textMid};">Política de privacidad</a>.</p>`;
}

/** Bloque de contacto común de las confirmaciones de lead y diagnóstico. */
export function contactoWhatsappHtml(): string {
  return `¿Prefieres WhatsApp? <a href="${escaparHtml(urlWhatsappCorreo())}" style="color: ${EMAIL_COLORS.primary};">Escríbenos al +56 9 4082 9815</a> o responde este correo.`;
}

export function formatSantiagoTimestamp(): string {
  return new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" });
}
