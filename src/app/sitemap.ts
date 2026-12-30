import type { MetadataRoute } from "next";
import { getAllPosts, postHref } from "@/lib/blog";
import { escenarios } from "@/lib/casos";
import { FUENTES_REDIRIGIDAS } from "@/lib/redirects.mjs";

// Fecha de la última revisión de contenido de las páginas estáticas. Antes era `new Date()`
// en cada build, y Google deja de creerle el `lastmod` a un sitemap que cambia todos los días.
// Actualizar este valor cuando cambie el contenido de las páginas estáticas.
const ULTIMA_REVISION_ESTATICAS = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://0kbot.com";

  // Solo URLs finales e indexables: sin redirecciones 308 y sin páginas `noindex`
  // (/privacidad, /terminos y /onboarding quedan fuera a propósito).
  const actualizadas = new Set(["", "/simulador", "/blog", "/industria", "/ia-para-pymes",
    "/automatizacion-procesos-chile", "/industria/salud", "/industria/logistica"]);
  const revisionDiciembre19 = new Set(["/industria", "/demos/cadena-de-frio", "/industria/agroindustria", "/demos/whatsapp", "/automatizacion-procesos-chile",
    "/industria/logistica", "/industria/manufactura", "/industria/salud", "/servicios/gemelos-digitales", "/blog"]);
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "monthly" },
    { path: "/simulador", priority: 0.85, changeFrequency: "monthly" },
    { path: "/demos/turnos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/demos/cadena-de-frio", priority: 0.85, changeFrequency: "monthly" },
    { path: "/demos/whatsapp", priority: 0.85, changeFrequency: "monthly" },
    { path: "/contacto", priority: 0.9, changeFrequency: "monthly" },
    { path: "/labs", priority: 0.8, changeFrequency: "monthly" },
    { path: "/nosotros", priority: 0.75, changeFrequency: "monthly" },
    { path: "/evaluacion", priority: 0.85, changeFrequency: "monthly" },
    { path: "/servicios/ia-por-rubro", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ia-para-pymes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/automatizacion-procesos-chile", priority: 0.9, changeFrequency: "monthly" },
    { path: "/mejora-de-procesos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/calculadora-roi", priority: 0.85, changeFrequency: "monthly" },
    { path: "/comparar", priority: 0.8, changeFrequency: "monthly" },
    { path: "/comparar/automatizar-vs-contratar-mas-gente", priority: 0.75, changeFrequency: "monthly" },
    { path: "/taller", priority: 0.8, changeFrequency: "monthly" },
    { path: "/taller/repuestos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/taller/moodle", priority: 0.8, changeFrequency: "monthly" },
    { path: "/taller/precios", priority: 0.8, changeFrequency: "monthly" },
    { path: "/taller/editorial", priority: 0.8, changeFrequency: "monthly" },
    { path: "/taller/libros", priority: 0.8, changeFrequency: "monthly" },
    { path: "/herramientas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/herramientas/n8n", priority: 0.75, changeFrequency: "monthly" },
    { path: "/herramientas/google-workspace", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industria/manufactura", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria/salud", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria/logistica", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria/agroindustria", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industria/acuicultura", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industria/mineria", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industria/retail", priority: 0.8, changeFrequency: "monthly" },
    { path: "/servicios/levantamiento-de-procesos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/servicios/gemelos-digitales", priority: 0.8, changeFrequency: "monthly" },
    { path: "/servicios/videoanalitica", priority: 0.8, changeFrequency: "monthly" },
    { path: "/servicios/optimizacion-de-turnos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/casos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/research", priority: 0.6, changeFrequency: "monthly" },
  ];

  const estaRedirigida = (path: string) => FUENTES_REDIRIGIDAS.has(path);

  const staticRoutes = routes
    .filter(({ path }) => !estaRedirigida(path))
    .map(({ path, priority, changeFrequency }) => ({
      url: `${baseUrl}${path}`,
      lastModified: ["/labs", "/nosotros", "/demos/turnos", ""].includes(path) ? new Date("2026-12-30") :
        ["/evaluacion", "/simulador", "/servicios/ia-por-rubro", "/industria"].includes(path) ? new Date("2026-12-28") :
        ["/casos", "/demos/whatsapp", "/industria", "/industria/manufactura", "/industria/logistica", "/servicios/videoanalitica"].includes(path) ? new Date("2026-12-24") :
        path.startsWith("/taller") || ["/evaluacion", "/servicios/ia-por-rubro", "/ia-para-pymes"].includes(path) ? new Date("2026-12-21") : revisionDiciembre19.has(path) ? new Date("2026-12-19") :
        actualizadas.has(path) || path.startsWith("/servicios/") || (path.startsWith("/industria/") && path !== "/industria/manufactura") ? new Date("2026-12-18") : ULTIMA_REVISION_ESTATICAS,
      changeFrequency,
      priority,
    }));

  // /blog/<slug> para artículos y /research/<slug> para investigación (la URL canónica de cada uno).
  const blogPosts = getAllPosts()
    .filter((post) => !estaRedirigida(postHref(post)))
    .map((post) => ({
      url: `${baseUrl}${postHref(post)}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const casoPages = escenarios
    .filter((e) => !estaRedirigida(`/casos/${e.slug}`))
    .map((e) => ({
      url: `${baseUrl}/casos/${e.slug}`,
      lastModified: e.slug === "bodegas-inventario" ? new Date("2026-12-24") : ULTIMA_REVISION_ESTATICAS,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...blogPosts, ...casoPages];
}
