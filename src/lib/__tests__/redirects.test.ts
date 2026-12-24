import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FUENTES_REDIRIGIDAS, REDIRECCIONES, SLUGS_RECURSOS } from "@/lib/redirects.mjs";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { getAllPosts, getPostBySlug, postHref } from "@/lib/blog";

const RAIZ = process.cwd();
const origen = (r: { source: string }) => r.source;

/** Convierte un destino ("/blog/x", "/#servicios") en ruta sin ancla. */
const rutaDe = (destino: string) => destino.split("#")[0] || "/";

describe("tabla de redirecciones 308", () => {
  it("todas son permanentes (308) y de ruta a ruta interna", () => {
    for (const r of REDIRECCIONES) {
      expect(r.permanent).toBe(true);
      expect(r.source.startsWith("/")).toBe(true);
      expect(r.destination.startsWith("/")).toBe(true);
    }
  });

  it("no repite fuentes ni redirige una ruta a sí misma", () => {
    const fuentes = REDIRECCIONES.map(origen);
    expect(new Set(fuentes).size).toBe(fuentes.length);
    for (const r of REDIRECCIONES) expect(rutaDe(r.destination)).not.toBe(r.source);
  });

  it("no encadena saltos: ningún destino es otra fuente de la tabla", () => {
    for (const r of REDIRECCIONES) {
      expect(FUENTES_REDIRIGIDAS.has(rutaDe(r.destination)), `${r.source} -> ${r.destination}`).toBe(false);
    }
  });

  it("las redirecciones pedidas por Diego y la auditoría están", () => {
    const mapa = new Map(REDIRECCIONES.map((r) => [r.source, r.destination]));
    expect(mapa.get("/servicios")).toBe("/#servicios");
    expect(mapa.get("/como-trabajamos")).toBe("/#como-trabajamos");
    expect(mapa.get("/soluciones")).toBe("/#soluciones");
    expect(mapa.has("/nosotros")).toBe(false);
    expect(mapa.has("/casos/bodegas-inventario")).toBe(false);
    expect(mapa.get("/casos/distribuidoras")).toBe("/industria/logistica");
  });

  it("no redirige a páginas que todavía no existen (van en el PR 3)", () => {
    const pendientes = ["/industria/agro-y-packing", "/industria/servicios-turnos", "/industria/servicios-con-turnos"];
    for (const r of REDIRECCIONES) expect(pendientes).not.toContain(rutaDe(r.destination));
    const fuentes = new Set(REDIRECCIONES.map(origen));
    // Se quedan como están hasta que exista su destino.
    expect(fuentes.has("/industria/salud")).toBe(false);
    expect(fuentes.has("/industria/manufactura")).toBe(false);
  });

  it("comprueba los destinos de artículos y alias contra la auditoría", () => {
    const esperados: Record<string, string> = {
      "3-herramientas-gratuitas-pyme": "/blog/3-herramientas-gratuitas-pyme",
      "5-senales-operacion-sangrando-plata": "/mejora-de-procesos",
      "automatizacion-whatsapp-pymes": "/blog/automatizacion-whatsapp-pymes",
      "checklist-pyme-lista-para-automatizar": "/blog/checklist-pyme-lista-para-automatizar",
      "comprar-software-no-arregla-proceso-roto": "/blog/comprar-software-no-arregla-proceso-roto",
      "cuanto-cuesta-automatizar-pyme-chile": "/blog/cuanto-cuesta-automatizar-pyme-chile",
      "erp-vs-mejora-procesos-cual-primero": "/blog/erp-vs-mejora-procesos-cual-primero",
      "herramientas-ia-chile": "/blog/herramientas-ia-chile",
      "ia-para-pymes-chile": "/blog/ia-para-pymes-chile",
      "ia-para-pymes-lo-que-realmente-sirve": "/blog/ia-para-pymes-chile",
      "mcp-atlas-tool-use-benchmark-latam-2026-W21": "/research/mcp-atlas-tool-use-benchmark-latam-2026-W21",
      "mejora-de-procesos-pymes-chilenas": "/mejora-de-procesos",
      "por-que-tu-empresa-vive-en-whatsapp": "/blog/por-que-tu-empresa-vive-en-whatsapp",
      "reducir-horas-extras-automatizacion": "/blog/reducir-horas-extras-automatizacion",
      "roi-automatizacion-procesos-pyme": "/blog/roi-automatizacion-procesos-pyme",
    };
    const mapa = new Map(REDIRECCIONES.map((r) => [r.source, r.destination]));
    expect([...SLUGS_RECURSOS].sort()).toEqual(Object.keys(esperados).sort());
    for (const [slug, destino] of Object.entries(esperados)) {
      expect(mapa.get(`/recursos/${slug}`), slug).toBe(destino);
      if (destino !== `/blog/${slug}`) expect(mapa.get(`/blog/${slug}`), slug).toBe(destino);
    }
  });

  it("los destinos existen y los fragmentos de portada están presentes", () => {
    const posts = new Set(getAllPosts().map(postHref));
    const portada = fs.readFileSync(path.join(RAIZ, "src/app/page.tsx"), "utf8");
    const secciones = ["ServiciosSection", "ComoTrabajamosSection", "SolucionesSection", "RubrosSection"];
    const contenidoPortada = portada + secciones.map((nombre) =>
      fs.readFileSync(path.join(RAIZ, "src/components/home", `${nombre}.tsx`), "utf8"),
    ).join("");
    for (const r of REDIRECCIONES) {
      const [ruta, fragmento] = r.destination.split("#");
      if (ruta === "/") {
        expect(fragmento, r.source).toBeTruthy();
        expect(contenidoPortada, r.destination).toContain(`id="${fragmento}"`);
      } else if (/^\/(blog|research)\//.test(ruta)) {
        expect(posts.has(ruta), `${r.source} -> ${r.destination}`).toBe(true);
      } else {
        expect(fs.existsSync(path.join(RAIZ, "src/app", ruta, "page.tsx")), r.destination).toBe(true);
      }
    }
  });

  it("no redirige ni publica un slug desconocido", () => {
    const slug = "slug-desconocido-control-seo";
    expect(getPostBySlug(slug)).toBeNull();
    for (const prefijo of ["/blog/", "/recursos/", "/research/"]) {
      expect(FUENTES_REDIRIGIDAS.has(`${prefijo}${slug}`)).toBe(false);
      expect(sitemap().some((e) => new URL(e.url).pathname === `${prefijo}${slug}`)).toBe(false);
    }
  });

  it("ninguna fuente redirigida conserva su archivo de página (sin código muerto)", () => {
    for (const r of REDIRECCIONES) {
      if (r.source.startsWith("/blog/") || r.source.startsWith("/recursos/")) continue;
      const pagina = path.join(RAIZ, "src/app", r.source, "page.tsx");
      if (r.source.startsWith("/casos/")) continue; // casos: plantilla dinámica
      expect(fs.existsSync(pagina), r.source).toBe(false);
    }
  });
});

describe("sitemap y robots coherentes con las redirecciones", () => {
  const urls = sitemap().map((e) => e.url);
  const rutas = urls.map((u) => new URL(u).pathname);

  it("no lista ninguna URL que redirija", () => {
    for (const ruta of rutas) expect(FUENTES_REDIRIGIDAS.has(ruta), ruta).toBe(false);
  });

  it("no lista páginas noindex y sí la demo y la investigación", () => {
    expect(rutas).not.toContain("/privacidad");
    expect(rutas).not.toContain("/terminos");
    expect(rutas).not.toContain("/onboarding");
    expect(rutas).toContain("/demos/turnos");
    expect(rutas).toContain("/research/mcp-atlas-tool-use-benchmark-latam-2026-W21");
    expect(rutas).not.toContain("/blog/mcp-atlas-tool-use-benchmark-latam-2026-W21");
  });

  it("publica las fichas recuperadas con una sola URL cada una", () => {
    for (const ruta of ["/casos/bodegas-inventario", "/nosotros", "/servicios/videoanalitica"]) {
      expect(rutas.filter(r => r === ruta)).toHaveLength(1);
      expect(FUENTES_REDIRIGIDAS.has(ruta)).toBe(false);
    }
  });

  it("no repite URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("robots no bloquea ninguna ruta redirigida ni el sitemap queda sin declarar", () => {
    const r = robots();
    const reglas = Array.isArray(r.rules) ? r.rules : [r.rules];
    for (const regla of reglas) {
      const bloqueos = ([] as string[]).concat(regla.disallow ?? []);
      for (const fuente of FUENTES_REDIRIGIDAS) {
        expect(bloqueos.some((b) => fuente.startsWith(b)), fuente).toBe(false);
      }
    }
    expect(String(r.sitemap)).toContain("/sitemap.xml");
  });
});
