import { renderOgImage } from "@/lib/og";

export const runtime = "edge";

// Imagen por defecto para compartir páginas que no tienen una propia (ver src/lib/seo.ts).
export function GET() {
  return renderOgImage({
    eyebrow: "Ingeniería de sistemas con IA",
    headline: "Entendemos tu operación, automatizamos y optimizamos",
    tagline: "0kbot.com",
  });
}
