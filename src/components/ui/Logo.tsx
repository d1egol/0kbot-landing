/**
 * Logo 0kbot 2027 — «red conectada» (concepto 8 elegido por Diego, 3-dic-2026):
 * un nodo que conecta tres fuentes. El logotipo va en HTML con la fuente del
 * sitio (Inter), cuyo 0 es de altura de mayúscula: no se confunde con la «o».
 */
type Props = {
  /** "claro" sobre fondo claro (navy), "oscuro" sobre fondo navy (blanco). */
  tono?: "claro" | "oscuro";
  /** Alto del ícono en px; el texto escala con él. */
  alto?: number;
  /** Solo el ícono, sin texto. */
  soloIcono?: boolean;
  className?: string;
};

export function LogoMarca({ color = "#1E40AF", acento = "#93C5FD", alto = 32 }: { color?: string; acento?: string; alto?: number }) {
  return (
    <svg width={(alto * 44) / 36} height={alto} viewBox="0 0 44 36" fill="none" aria-hidden>
      <g stroke={color} strokeWidth={3.4} strokeLinecap="round" fill="none">
        <path d="M14.5 18 C 20 18, 20.5 7, 27 7 L 32.5 7" />
        <path d="M14.5 18 L 32.5 18" />
        <path d="M14.5 18 C 20 18, 20.5 29, 27 29 L 32.5 29" />
        <circle cx="9" cy="18" r="5.6" />
        <circle cx="37" cy="18" r="3.4" />
      </g>
      <circle cx="37" cy="7" r="4.2" fill={acento} />
      <circle cx="37" cy="29" r="4.2" fill={acento} />
    </svg>
  );
}

/** Cero dibujado: óvalo alto y angosto, a la altura de las mayúsculas de Inter (0,73 em). */
function CeroDibujado() {
  return (
    <svg
      viewBox="0 0 20 30"
      style={{ height: "0.73em", width: "0.49em", display: "inline-block", verticalAlign: "baseline", marginRight: "0.03em" }}
      aria-hidden
    >
      <ellipse cx="10" cy="15" rx="7.3" ry="12.7" fill="none" stroke="currentColor" strokeWidth="4.6" />
    </svg>
  );
}

export default function Logo({ tono = "claro", alto = 30, soloIcono = false, className = "" }: Props) {
  const color = tono === "claro" ? "#1E40AF" : "#FFFFFF";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} role="img" aria-label="0kbot">
      <LogoMarca color={color} alto={alto} />
      {!soloIcono && (
        <span
          className="font-body font-extrabold tracking-[-0.03em] leading-none"
          style={{ fontSize: alto * 0.92, color: tono === "claro" ? "#0A0A0A" : "#FFFFFF" }}
          aria-hidden
        >
          <CeroDibujado />kbot
        </span>
      )}
    </span>
  );
}
