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
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "monthly" },
    { path: "/simulador", priority: 0.85, changeFrequency: "monthly" },
    { path: "/demos/turnos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contacto", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ia-para-pymes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/automatizacion-procesos-chile", priority: 0.9, changeFrequency: "monthly" },
    { path: "/mejora-de-procesos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/calculadora-roi", priority: 0.85, changeFrequency: "monthly" },
    { path: "/comparar", priority: 0.8, changeFrequency: "monthly" },
    { path: "/comparar/automatizar-vs-contratar-mas-gente", priority: 0.75, changeFrequency: "monthly" },
    { path: "/herramientas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/herramientas/n8n", priority: 0.75, changeFrequency: "monthly" },
    { path: "/herramientas/google-workspace", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industria/manufactura", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria/salud", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industria/logistica", priority: 0.75, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/casos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/research", priority: 0.6, changeFrequency: "monthly" },
  ];

  const estaRedirigida = (path: string) => FUENTES_REDIRIGIDAS.has(path);

  const staticRoutes = routes
    .filter(({ path }) => !estaRedirigida(path))
    .map(({ path, priority, changeFrequency }) => ({
      url: `${baseUrl}${path}`,
      lastModified: path === "/simulador" || path === "" ? new Date("2026-12-18") : ULTIMA_REVISION_ESTATICAS,
      changeFrequency,
      priority,
    }));

  // /blog/<slug> para artículos y /research/<slug> para investigación (la URL canónica de cada uno).
  const blogPosts = getAllPosts()
    .filter((post) => !estaRedirigida(postHref(post)))
    .map((post) => ({
      url: `${baseUrl}${postHref(post)}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const casoPages = escenarios
    .filter((e) => !estaRedirigida(`/casos/${e.slug}`))
    .map((e) => ({
      url: `${baseUrl}/casos/${e.slug}`,
      lastModified: ULTIMA_REVISION_ESTATICAS,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...blogPosts, ...casoPages];
}
