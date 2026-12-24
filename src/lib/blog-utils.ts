// Utilidades y tipos del blog SIN dependencias de Node (`fs`, `path`).
// Vive separado de `blog.ts` para que los componentes del grafo cliente
// (BlogCard, BlogGrid, RelatedPosts) puedan importar tipos + `formatDate`
// sin que webpack arrastre el módulo server-only `blog.ts` (que usa `fs`)
// al bundle del cliente. `blog.ts` re-exporta todo esto para mantener
// compatibilidad con los importadores server existentes (`@/lib/blog`).

export interface BlogPost {
  slug: string;
  title: string;
  /** Título corto para <title> (máx. 52 caracteres + « — 0kbot»). Si falta, se usa `title`. */
  seoTitle?: string;
  excerpt: string;
  date: string;
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  readingTime: string;
  featured: boolean;
  coverImage?: string;
  content: string;
}

export interface BlogPostMeta extends Omit<BlogPost, "content"> {}

/** Ruta pública definitiva de un artículo: la investigación vive en /research, el resto en /blog. */
export function postHref(post: { slug: string; category: string }): string {
  return post.category === "AI Research" ? `/research/${post.slug}` : `/blog/${post.slug}`;
}

export const CATEGORIES = [
  "Todos",
  "Automatización",
  "IA para Pymes",
  "Mejora de Procesos",
  "Casos y Resultados",
  "Metodología",
  "AI Research",
] as const;

export type Category = (typeof CATEGORIES)[number];

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("es-CL", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
