// JSON-LD de los servicios de la portada. Vive aquí (y no en page.tsx) para poder probarlo:
// cada servicio apunta a su ancla #servicio-<slug>, la misma que renderiza ServiciosSection.
import { PUERTAS_PORTADA } from "@/lib/servicios";

export const serviciosJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Servicios de 0kbot",
  itemListElement: PUERTAS_PORTADA.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.nombre,
      description: `${s.corto} ${s.detalle}`,
      provider: { "@id": "https://0kbot.com/#business" },
      areaServed: "CL",
      url: `https://0kbot.com/#servicio-${s.slug}`,
    },
  })),
};
