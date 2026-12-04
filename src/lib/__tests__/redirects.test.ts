import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FUENTES_REDIRIGIDAS, REDIRECCIONES, SLUGS_RECURSOS } from "@/lib/redirects.mjs";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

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
    expect(mapa.get("/nosotros")).toBe("/#como-trabajamos");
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

  it("cada alias /recursos/<slug> va directo al destino final (un solo salto)", () => {
    const mapa = new Map(REDIRECCIONES.map((r) => [r.source, r.destination]));
    expect(SLUGS_RECURSOS).toHaveLength(15);
    for (const slug of SLUGS_RECURSOS) {
      const dest = mapa.get(`/recursos/${slug}`);
      expect(dest, slug).toBeDefined();
      // Si el artículo se retiró o movió, /recursos/<slug> debe ir al mismo destino que /blog/<slug>.
      const viaBlog = mapa.get(`/blog/${slug}`);
      expect(dest).toBe(viaBlog ?? `/blog/${slug}`);
    }
  });

  it("los destinos internos apuntan a archivos que existen (página o artículo)", () => {
    for (const r of REDIRECCIONES) {
      const ruta = rutaDe(r.destination);
      if (ruta === "/") continue;
      const blog = ruta.match(/^\/(?:blog|research)\/(.+)$/);
      if (blog) {
        const hay = ["mdx", "md"].some((ext) =>
          fs.existsSync(path.join(RAIZ, "src/content/blog", `${blog[1]}.${ext}`)),
        );
        expect(hay, `${r.source} -> ${r.destination}`).toBe(true);
      } else {
        const tienePagina = fs.existsSync(path.join(RAIZ, "src/app", ruta, "page.tsx"));
        expect(tienePagina || ruta === "/blog", `${r.source} -> ${r.destination}`).toBe(true);
      }
    }
  });

  it("ninguna fuente redirigida conserva su archivo de página (sin código muerto)", () => {
    for (const r of REDIRECCIONES) {
      if (r.source.startsWith("/blog/") || r.source.startsWith("/recursos/")) continue;
      const pagina = path.join(RAIZ, "src/app", r.source, "page.tsx");
      if (r.source.startsWith("/casos/") || r.source === "/nosotros") continue; // casos: plantilla dinámica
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
