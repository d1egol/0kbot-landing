import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as serviciosMod from "../servicios";
import { FAQ_HOME } from "../faq-home";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ServiciosSection from "../../components/home/ServiciosSection";
import { serviciosJsonLd } from "../servicios-jsonld";

const ROOT = resolve(__dirname, "../../..");
const leer = (rel: string) => readFileSync(resolve(ROOT, rel), "utf8");

describe("alineación comercial PR #2 (4-dic / salida 7-dic)", () => {
  it("catálogo sin precio de lista y con 3 cupos de diagnóstico en diciembre dentro de 5", () => {
    expect((serviciosMod as Record<string, unknown>).CUPOS_DIAGNOSTICO_DICIEMBRE).toBe(3);
    expect(serviciosMod.CUPOS_LANZAMIENTO).toBe(5);
    for (const s of serviciosMod.SERVICIOS) {
      expect("lista" in s).toBe(false);
    }
  });

  it("diagnóstico refleja la versión breve aprobada (1 proceso, 3 frentes, descontable y garantía)", () => {
    const diag = serviciosMod.SERVICIOS.find((s) => s.slug === "radiografia");
    expect(diag).toBeDefined();
    expect(diag!.plazo).toBe("5 a 7 días hábiles");
    expect(diag!.queTeLlevas).toMatch(/proceso/i);
    expect(diag!.queTeLlevas).toMatch(/tres frentes de ahorro/i);
    expect(diag!.queTeLlevas).toMatch(/descontable/i);
    expect(diag!.queTeLlevas).toMatch(/devolución/i);
    expect(diag!.queTeLlevas).not.toMatch(/3 procesos/i);
    expect(diag!.queTeLlevas).not.toMatch(/plan de 90 días/i);
  });

  it("PUERTAS_PORTADA está reordenado de menor a mayor compromiso y tiene slugs válidos", () => {
    const orden = serviciosMod.PUERTAS_PORTADA.map((p) => (p as { slug?: string }).slug);
    expect(orden).toEqual([
      "radiografia",
      "automatizacion",
      "diseno-a-medida",
      "optimizacion",
      "gemelo-de-proceso",
    ]);
    const slugsValidos = new Set(serviciosMod.SERVICIOS.map((s) => s.slug));
    for (const slug of orden) {
      expect(slugsValidos.has(slug ?? "")).toBe(true);
    }
  });

  it("JSON-LD: cada servicio apunta a un #servicio-<slug> distinto que existe en la sección renderizada", () => {
    const urls = serviciosJsonLd.itemListElement.map((e) => e.item.url);
    expect(urls.length).toBe(serviciosMod.PUERTAS_PORTADA.length);
    expect(new Set(urls).size).toBe(urls.length);
    const html = renderToStaticMarkup(createElement(ServiciosSection));
    for (const u of urls) {
      const ancla = u.split("#")[1];
      expect(ancla, u).toMatch(/^servicio-/);
      expect(html, u).toContain(`id="${ancla}"`);
    }
  });

  it("la portada conserva servicios y permite abrir el simulador sin montar los dos bloques de prueba", () => {
    const page = leer("src/app/page.tsx");
    expect(page).toContain("<ServiciosSection");
    expect(page).not.toMatch(/<(CapacidadSection|DemoPreviewSection)\b/);
    expect(leer("src/components/home/HeroSection.tsx")).toContain('href="/evaluacion"');
    expect(leer("src/components/layout/Navbar.tsx")).toContain('href: "/simulador"');
  });

  it("la página del simulador incluye el cálculo de horas y después la demo de turnos", () => {
    const pagina = leer("src/app/simulador/page.tsx");
    expect(pagina.indexOf("<CapacidadSection")).toBeGreaterThan(-1);
    expect(pagina.indexOf("<DemoPreviewSection")).toBeGreaterThan(pagina.indexOf("<CapacidadSection"));
    expect(leer("src/components/home/DemoPreviewSection.tsx")).toContain('href="/demos/turnos"');
  });

  it("FAQ #1 refleja los 3 cupos de diciembre, descuento a 30 días y garantía", () => {
    const faqPrecio = FAQ_HOME[0];
    expect(faqPrecio.respuesta).toMatch(/\$290\.000 \+ IVA/);
    expect(faqPrecio.respuesta).toMatch(/3 cupos/i);
    expect(faqPrecio.respuesta).toMatch(/100 % descontable si avanzas en 30 días/i);
    expect(faqPrecio.respuesta).toMatch(/devolución del anticipo/i);
    expect(faqPrecio.respuesta).toMatch(/entregable/i);
    expect(faqPrecio.respuesta).toMatch(/conversación de 30 minutos no tiene costo/i);
  });

  it("la tarjeta renderizada del diagnóstico muestra $290.000 + IVA como precio fijo, sin «desde»", () => {
    const html = renderToStaticMarkup(createElement(ServiciosSection));
    const i = html.indexOf("servicio-radiografia");
    expect(i).toBeGreaterThan(-1);
    const tarjeta = html.slice(i, html.indexOf("</li>", i));
    expect(tarjeta).toMatch(/\$290\.000 \+ IVA/);
    expect(tarjeta).not.toMatch(/desde/i);
    // las demás puertas con precio variable conservan «desde»
    const j = html.indexOf("servicio-automatizacion");
    expect(html.slice(j, html.indexOf("</li>", j))).toMatch(/desde/i);
  });

  it("páginas públicas no ofrecen «diagnóstico gratuito», 12 semanas ni 3 procesos gratis", () => {
    for (const f of [
      "src/app/contacto/page.tsx",
      "src/app/automatizacion-procesos-chile/page.tsx",
      "src/content/blog/reducir-horas-extras-automatizacion.mdx",
      "src/content/blog/cuanto-cuesta-automatizar-pyme-chile.mdx",
      "src/app/contacto/ContactoClient.tsx",
      "src/app/calculadora-roi/page.tsx",
      "src/app/casos/page.tsx",
      "src/app/casos/[industry]/page.tsx",
      "src/app/industria/page.tsx",
      "src/app/ia-para-pymes/page.tsx",
      "src/app/industria/logistica/page.tsx",
      "src/app/industria/manufactura/page.tsx",
      "src/app/industria/salud/page.tsx",
      "src/app/herramientas/n8n/page.tsx",
      "src/app/herramientas/google-workspace/page.tsx",
      "src/components/home/SolucionSection.tsx",
      "src/app/herramientas/page.tsx",
      "src/app/comparar/page.tsx",
      "src/app/comparar/automatizar-vs-contratar-mas-gente/page.tsx",
      "src/lib/email-templates/diagnostico-confirmation.ts",
    ]) {
      // JSX y MDX parten las frases con saltos de línea y sangría: se colapsa el
      // espacio en blanco antes de buscar (si no, un «12» seguido de un salto de línea y «semanas» se escapaba).
      const t = leer(f).replace(/\s+/g, " ");
      expect(t, f).not.toMatch(/diagnóstico gratuito|diagnostico gratuito|diagnóstico gratis|diagnóstico inicial es gratuito|12 semanas|doce semanas|semanas 11|sem\. 11|plan de implementación gratis|en\s+60 minutos|30 minutos de diagnóstico|diagnóstico de 30 minutos|llamada de diagnóstico|propuesta con supuestos verificados|Agendar diagnóstico/i);
    }
  });

  it("ContactModal no pasa nombre ni correo por la URL de la agenda", () => {
    const modal = leer("src/components/ui/ContactModal.tsx");
    expect(modal).not.toMatch(/URLSearchParams/);
    expect(modal).not.toMatch(/window\.location\.href = `\$\{AGENDA_URL\}\$\{sep\}/);
  });

  it("demo de turnos: CTA con condiciones completas, 40 horas y sin «no se envía ningún dato»", () => {
    const demo = leer("src/app/demos/turnos/page.tsx");
    expect(demo).toMatch(/3 cupos/i);
    expect(demo).toMatch(/devol(?:vemos el|ución del) anticipo/i);
    expect(demo).toMatch(/valor del diagnóstico/i);
    expect(demo).not.toMatch(/malla de turnos 42 horas/);
    expect(demo).not.toMatch(/no se envía ningún dato/i);
  });

  it("folleto: 5–7 días hábiles y condición de la garantía", () => {
    const b = leer("docs/brochure/brochure.html");
    expect(b).toMatch(/5.{1,3}7 días hábiles/);
    expect(b).not.toMatch(/5.7 d</);
    expect(b).toMatch(/entregable/i);
  });

  it("llms.txt y brochure.html están sincronizados (sin precio de lista ni 3 procesos / 90 días)", () => {
    const llms = leer("public/llms.txt");
    const brochure = leer("docs/brochure/brochure.html");

    expect(llms).not.toMatch(/Lista \$490\.000|3 procesos mapeados|plan de 90 días/i);
    expect(llms).toMatch(/3 cupos/i);
    expect(llms).toMatch(/descontable/i);

    expect(brochure).toMatch(/\+56 9 4082 9815/);
    expect(brochure).toMatch(/3 cupos/i);
    expect(brochure).not.toMatch(/plan de 90 días/i);
    // Reordenado: Automatización antes de Diseño de solución a medida
    expect(brochure.indexOf("Automatización")).toBeLessThan(
      brochure.indexOf("Diseño de solución a medida")
    );
  });

  it("Footer no tiene enlaces duplicados en la misma columna, usa 6 columnas en lg y <a> para el PDF", () => {
    const footer = leer("src/components/layout/Footer.tsx");
    const ocurrenciasComo = footer.match(/label:\s*"Cómo trabajamos"/g) ?? [];
    expect(ocurrenciasComo.length).toBe(1);
    expect(footer).not.toMatch(/lg:grid-cols-5/);
    // El PDF debe evitar Next.js <Link> para no disparar prefetch ?_rsc= 404
    expect(footer).toMatch(/download/);
  });

  it("la agenda es la página de citas de Google de hola@ y no quedan URLs de Calendly", async () => {
    const c = await import("../constants");
    expect(c.AGENDA_URL).toBe("https://calendar.app.google/v8hHLpWoJGjQs1sX7");
    expect(c.CALENDLY_URL).toBe(c.AGENDA_URL);
    expect(leer("src/lib/constants.ts")).not.toMatch(/calendly\.com/);
    expect(leer("src/components/ui/DiagnosticoWizard.tsx")).not.toMatch(/\?name=/);
  });

  it("ContactModal usa AGENDA_URL y texto neutro (sin hardcodear Calendly)", () => {
    const modal = leer("src/components/ui/ContactModal.tsx");
    expect(modal).toMatch(/AGENDA_URL/);
    expect(modal).not.toMatch(/CALENDLY_URL/);
    expect(modal).not.toMatch(/Redirigiendo a Calendly/i);
  });

  it("/demos/turnos captura leads con OpenModalButton, no promete 42 h en <title> ni usa nombre viejo de servicio", () => {
    const demoPage = leer("src/app/demos/turnos/page.tsx");
    expect(demoPage).toMatch(/OpenModalButton/);
    expect(demoPage).not.toMatch(/Prueba de valor de optimización/i);
    expect(demoPage).not.toMatch(/const TITULO = .*42 horas/i);
  });

  it("FloatingCTA observa también <footer> para no superponerse sobre el pie de página móvil", () => {
    const floating = leer("src/components/ui/FloatingCTA.tsx");
    expect(floating).toMatch(/querySelector\(["']footer["']\)/);
  });
});

describe("blog alineado con los correos del 9-dic (auditoría del 8-dic, B1 y B2)", () => {
  const BLOG = "src/content/blog";
  const articulos = () =>
    readdirSync(resolve(ROOT, BLOG))
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => ({ f, t: leer(`${BLOG}/${f}`) }));

  it("B1: ningún artículo trae testimonios o citas de clientes inventados", () => {
    for (const { f, t } of articulos()) {
      expect(t, f).not.toMatch(/El dueño me dijo|Recibo a un emprendedor|La empresa que mencioné|Hace poco me senté con/i);
      expect(t, f).not.toMatch(/"Diego,/);
    }
  });

  it("B2: el diagnóstico tiene un solo plazo y precio (5 a 7 días hábiles, $290.000 + IVA)", () => {
    for (const { f, t } of articulos()) {
      expect(t, f).not.toMatch(/Diagnóstico operacional\*\* \(2.4 semanas/i);
      expect(t, f).not.toMatch(/15.40 UF|40.80 UF en estandarización y diagnóstico/i);
    }
    const precios = leer(`${BLOG}/cuanto-cuesta-automatizar-pyme-chile.mdx`);
    const seccion = precios.split("### 1. Diagnóstico operacional")[1].split("### 2.")[0];
    expect(seccion).toMatch(/5 a 7 días hábiles/);
    expect(seccion).not.toMatch(/2 a 4 semanas/);
  });
});

describe("ajustes de texto para los correos del 9-dic (auditoría del 8-dic, C1, C2, C3, C6, C7 y C10)", () => {
  const plano = (rel: string) => leer(rel).replace(/\s+/g, " ");

  it("C1: la tarjeta de datos no promete algo absoluto sobre el entrenamiento de modelos", () => {
    for (const f of ["src/components/home/GarantiasSection.tsx", "public/llms.txt"]) {
      const t = plano(f);
      expect(t, f).not.toMatch(/Nada de lo tuyo alimenta/i);
      expect(t, f).not.toMatch(/Tus datos no entrenan IA/i);
    }
    expect(plano("src/components/home/GarantiasSection.tsx")).toMatch(/Tus datos no entrenan modelos/);
    expect(plano("src/components/home/GarantiasSection.tsx")).toMatch(/solo servicios que no entrenan con ellos; lo sensible se anonimiza/i);
  });

  it("C2: privacidad y términos hablan de la página de citas de Google, no de Calendly, con fecha de diciembre de 2026", () => {
    for (const f of ["src/app/privacidad/page.tsx", "src/app/terminos/page.tsx"]) {
      const t = plano(f);
      expect(t, f).not.toMatch(/Calendly/i);
      expect(t, f).toMatch(/Última actualización: diciembre de 2026/);
    }
    // el formulario de diagnóstico no se renderiza en ninguna página: no se menciona
    expect(plano("src/app/privacidad/page.tsx")).not.toMatch(/formulario de diagnóstico/i);
  });

  it("C3: /herramientas no vende el proyecto Lean de 12 semanas (también con salto de línea en medio)", () => {
    const t = plano("src/app/herramientas/page.tsx");
    expect(t).not.toMatch(/12 semanas/i);
    expect(t).toMatch(/con plazo y precio cerrados según el diagnóstico/);
  });

  it("C6: la portada nombra seguridad privada, contact center, courier y aseo y lleva a la demo de turnos", () => {
    const rubros = plano("src/components/home/RubrosSection.tsx");
    expect(rubros).toMatch(/\/demos\/turnos/);
    for (const r of ["Seguridad privada", "contact center", "courier", "aseo"]) {
      expect(rubros).toMatch(new RegExp(r, "i"));
    }
    const llms = plano("public/llms.txt");
    for (const r of ["seguridad privada", "contact center", "courier", "aseo"]) {
      expect(llms).toMatch(new RegExp(r, "i"));
    }
  });

  it("C7: la conversación gratis de 30 minutos no promete lo que entrega el diagnóstico pagado", () => {
    for (const f of [
      "src/app/contacto/page.tsx",
      "src/app/contacto/ContactoClient.tsx",
      "src/app/automatizacion-procesos-chile/page.tsx",
      "src/content/blog/comprar-software-no-arregla-proceso-roto.mdx",
    ]) {
      const t = plano(f);
      expect(t, f).not.toMatch(/números reales/i);
      expect(t, f).not.toMatch(/exactamente cómo/i);
      expect(t, f).not.toMatch(/consultoría gratis/i);
      expect(t, f).not.toMatch(/dónde pierde(?:s)? (?:tiempo y dinero|plata)/i);
      expect(t, f).not.toMatch(/dónde se te está yendo el tiempo/i);
    }
    expect(plano("src/app/contacto/page.tsx")).toMatch(/entendemos tu operación/i);
  });

  it("C10: mejora-de-procesos habla de quien dirige el proyecto (Green Belt), no de un «equipo», y sin «probada»", () => {
    const t = plano("src/app/mejora-de-procesos/page.tsx");
    expect(t).not.toMatch(/El equipo tiene formación/i);
    expect(t).toMatch(/Los proyectos los dirige un ingeniero civil industrial con certificación Lean Six Sigma Green Belt/);
    expect(t).toMatch(/equipos en terreno/);
    expect(t).not.toMatch(/cada proyecto/i);
    expect(t).not.toMatch(/Lean probada/i);
  });
});
