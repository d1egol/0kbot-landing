import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const runtime = "edge";
export const alt = "Pre-reunión de diagnóstico — 0kbot";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return renderOgImage({
    eyebrow: "Pre-reunión",
    headline: "Cuéntanos sobre tu empresa en 5 minutos",
    badge: "Antes de tu conversación",
    tagline: "Sin compromiso",
  });
}
