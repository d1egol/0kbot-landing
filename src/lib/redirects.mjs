// Tabla única de redirecciones 308 del sitio (fuente: auditoría de rutas de Codex,
// 3-dic-2026, e instrucciones de Diego del 4-dic-2026). La usan next.config.mjs, el
// sitemap, el RSS y las pruebas. Regla: el destino NUNCA es otra fuente de la tabla
// (cero saltos dobles) y NUNCA es una ruta que no exista hoy.
//
// Pendientes que NO están acá a propósito (el destino todavía no existe; van en el PR 3):
//   /industria/manufactura            -> /industria/agro-y-packing
//   /industria/salud                  -> /industria/servicios-turnos
//   /casos/empresas-servicios-tecnicos -> /industria/servicios-turnos
//   /casos/empresas-facilities         -> /industria/servicios-turnos

/** Retiradas antes de este PR (sin información personal / casos sin respaldo). */
const HEREDADAS = [
  ["/nosotros", "/#como-trabajamos"],
  ["/blog/caso-real-distribuidora-ahorro-5-8-millones", "/blog"],
  ["/blog/casos-exito-automatizacion", "/blog"],
  ["/blog/ia-para-pymes-2025", "/blog/ia-para-pymes-chile"],
];

/** Páginas que se retiran en el PR 1 (SEO técnico, diciembre 2026). */
const PAGINAS = [
  ["/servicios", "/#servicios"],
  ["/como-trabajamos", "/#como-trabajamos"],
  ["/soluciones", "/#soluciones"],
  ["/transformacion-digital-pymes", "/#servicios"],
  ["/industria/retail", "/#rubros"],
  ["/industria/servicios-profesionales", "/#servicios"],
  ["/comparar/0kbot-vs-consultoras-tradicionales", "/#como-trabajamos"],
  ["/comparar/software-erp-vs-mejora-de-procesos", "/blog/erp-vs-mejora-procesos-cual-primero"],
  ["/comparar/hacerlo-interno-vs-consultora-externa", "/#servicios"],
  ["/herramientas/make", "/automatizacion-procesos-chile"],
  ["/herramientas/airtable", "/herramientas"],
  ["/recursos", "/blog"],
  ["/casos/distribuidoras", "/industria/logistica"],
  ["/casos/clinicas-centros-salud", "/#servicios"],
  ["/casos/empresas-constructoras", "/#servicios"],
  ["/casos/bodegas-inventario", "/industria/logistica"],
];

/** Artículos del blog fusionados, retirados o trasladados a /research. */
const ARTICULOS = [
  ["5-senales-operacion-sangrando-plata", "/mejora-de-procesos"],
  ["mejora-de-procesos-pymes-chilenas", "/mejora-de-procesos"],
  ["ia-para-pymes-lo-que-realmente-sirve", "/blog/ia-para-pymes-chile"],
  ["mcp-atlas-tool-use-benchmark-latam-2026-W21", "/research/mcp-atlas-tool-use-benchmark-latam-2026-W21"],
];

/** Slugs publicados bajo /blog que existieron como alias /recursos/<slug>. */
export const SLUGS_RECURSOS = [
  "3-herramientas-gratuitas-pyme",
  "5-senales-operacion-sangrando-plata",
  "automatizacion-whatsapp-pymes",
  "checklist-pyme-lista-para-automatizar",
  "comprar-software-no-arregla-proceso-roto",
  "cuanto-cuesta-automatizar-pyme-chile",
  "erp-vs-mejora-procesos-cual-primero",
  "herramientas-ia-chile",
  "ia-para-pymes-chile",
  "ia-para-pymes-lo-que-realmente-sirve",
  "mcp-atlas-tool-use-benchmark-latam-2026-W21",
  "mejora-de-procesos-pymes-chilenas",
  "por-que-tu-empresa-vive-en-whatsapp",
  "reducir-horas-extras-automatizacion",
  "roi-automatizacion-procesos-pyme",
];

const destinoArticulo = new Map(ARTICULOS);

/** /recursos/<slug> va directo al destino final de /blog/<slug> (un solo salto). */
const ALIAS_RECURSOS = SLUGS_RECURSOS.map((slug) => [
  `/recursos/${slug}`,
  destinoArticulo.get(slug) ?? `/blog/${slug}`,
]);

const TABLA = [
  ...HEREDADAS,
  ...PAGINAS,
  ...ARTICULOS.map(([slug, destino]) => [`/blog/${slug}`, destino]),
  ...ALIAS_RECURSOS,
];

/** Formato que consume `redirects()` de next.config.mjs (permanent: true => 308). */
export const REDIRECCIONES = TABLA.map(([source, destination]) => ({
  source,
  destination,
  permanent: true,
}));

/** Rutas retiradas: no deben ir en el sitemap ni enlazarse como canónicas. */
export const FUENTES_REDIRIGIDAS = new Set(TABLA.map(([source]) => source));
