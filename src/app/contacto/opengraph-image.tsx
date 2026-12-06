import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const runtime = "edge";
export const alt = "Contacto — 0kbot";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return renderOgImage({
    eyebrow: "Contacto",
    headline: "Conversemos sobre tu operación",
    badge: "30 min sin costo",
    tagline: "Sin compromiso",
  });
}
