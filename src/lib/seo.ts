/**
 * Imagen para compartir (Open Graph / Twitter) por defecto.
 *
 * Next.js reemplaza el bloque `openGraph` completo cuando una página define el suyo, así que
 * las páginas sin `opengraph-image.tsx` propio quedaban sin imagen. Ellas la declaran con esta
 * constante. La imagen se genera en `src/app/og-default/route.tsx`.
 */
export const OG_DEFAULT_IMAGES = [
  {
    url: "/og-default",
    width: 1200,
    height: 630,
    alt: "0kbot — Ingeniería de sistemas con IA",
  },
];
