import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guias, rutasServicio } from "@/lib/guias";
import { enfoques, rubros } from "./rubros";
import SerieIndustrial from "./SerieIndustrial";
import css from "./guia.module.css";
import { AGENDA_URL } from "@/lib/constants";
import TrackedLink from "@/components/ui/TrackedLink";

const destinos = {
  proceso: rutasServicio.radiografia, gemelo: rutasServicio["gemelo-de-proceso"],
  video: rutasServicio["diseno-a-medida"], automatizacion: rutasServicio.automatizacion,
};

function sector(slug: string) {
  const dato = rubros.find(r => r.slug === slug);
  if (!dato) throw Error("Rubro desconocido " + slug);
  return dato;
}

export function meta(title: string, description: string, ruta: string, img: string): Metadata {
  const url = "https://0kbot.com" + ruta;
  return { title, description, alternates: { canonical: url },
    twitter: { card: "summary_large_image", title, description, images: ["/red/" + img + ".webp"] },
    openGraph: { title, description, url, images: ["/red/" + img + ".webp"], locale: "es_CL" },
  };
}

export function metaSector(slug: string) {
  const r = sector(slug);
  return meta("Automatización en " + r.nombre.toLowerCase() + " en Chile", r.medicion, r.ruta, slug);
}

type Servicio = keyof typeof guias;
export function metaServicio(slug: Servicio) {
  const g = guias[slug];
  return meta(g.titulo + " para empresas en Chile", g.resumen, "/servicios/" + slug, g.imagen);
}

function Cabecera({ imagen, titulo, resumen, industria, children }: {
  children?: React.ReactNode;
  imagen: string; titulo: string; resumen: string; industria?: boolean;
}) {
  return <header className={css.inicio}>
    <div>
      <Link href={industria ? "/industria" : "/#servicios"}>← {industria ? "Por industria" : "Servicios"}</Link>
      <h1>{titulo}</h1>
      <p>{resumen}</p>
      {children}
    </div>
    <Image src={"/red/" + imagen + ".webp"} alt="" width={720} height={480} priority
      sizes="(max-width:760px) 90vw, 40vw" />
  </header>;
}

export function GuiaSector({ slug }: { slug: string }) {
  const r = sector(slug);
  return <div className={css.guia}>
    <Cabecera imagen={slug} titulo={r.nombre} resumen={r.medicion} industria>
      {slug === "logistica" && <div><Link href="/casos/bodegas-inventario">Probar el control de inventario →</Link></div>}
      <TrackedLink href={"/evaluacion#" + slug} ctaName="evaluar" location={"industria_" + slug}>Evaluar mi operación →</TrackedLink>
    </Cabecera>
    <section className={css.cuerpo}>
      <div><h2>Tres problemas que puedes abordar.</h2>
        <p>Ejemplos de cómo aplicar la automatización en {r.nombre.toLowerCase()}. Elige una situación para explorar las alternativas.</p>
        <TrackedLink href={AGENDA_URL} ctaName="Agendar 30 minutos" location={"industria_"+slug}>Agendar 30 minutos sin costo ↗</TrackedLink>
      </div>
      <div>{r.problemas.map((p, i) =>
        <details key={p.tema} open={i === 0}>
          <summary>{p.tema}</summary>
          <p>{p.problema}</p>
          <dl>{enfoques.map(([k, titulo]) =>
            <div key={k}><dt><Link href={destinos[k]}>{titulo} →</Link></dt><dd>{p[k]}</dd></div>
          )}</dl>
        </details>
      )}</div>
    </section>
    {(slug === "logistica" || slug === "acuicultura") && <SerieIndustrial rubro={slug} />}
    {slug === "logistica" && <section id="inventario" className={css.cuerpo + " " + css.stock}>
      <h2>¿Cuánta carga puedes comprometer hoy?</h2>
      <div><p>Compara lo que hay en bodega con lo reservado y lo que sigue en control de calidad.</p>
        <Link href="/casos/bodegas-inventario">Probar el cálculo de stock disponible →</Link></div>
    </section>}
    {(slug === "logistica" || slug === "agro") && <section className={css.cuerpo}>
      <div>
        <h2>Una alerta de frío, dos cámaras y cuatro pallets.</h2>
        <Link href="/demos/cadena-de-frio">Probar el simulador de cadena de frío →</Link>
      </div>
      <div>
        <p>Una carga cambió de cámara mientras el sensor registraba una desviación. Reconstruye el movimiento y prueba cómo una espera cambia la prioridad de despacho.</p>
        <Link href="/blog/trazabilidad-cadena-de-frio">Cómo cruzar temperatura e inventario por lote →</Link>
      </div>
    </section>}
    <nav aria-label="Otras industrias">{rubros.filter(d => d !== r).map(d =>
      <Link key={d.slug} href={d.ruta}>{d.nombre} ↗</Link>)}</nav>
  </div>;
}

export function GuiaServicio({ slug }: { slug: Servicio }) {
  const g = guias[slug], r = sector(g.rubro);
  return <div className={css.guia}>
    <Cabecera imagen={g.imagen} titulo={g.titulo} resumen={g.resumen}>
      <TrackedLink href="/evaluacion" ctaName="evaluar" location={"servicio_" + slug}>Evaluar oportunidades en mi empresa →</TrackedLink>
    </Cabecera>
    <section className={css.cuerpo}>
      <div><h2>{g.pregunta}</h2><Link href={g.destino}>{g.prueba} ↗</Link></div>
      <div>
        <ol>{g.pasos.map(p => <li key={p}>{p}</li>)}</ol>
        <h3>Qué recibe tu equipo</h3><p>{g.entrega}</p>
        {slug === "gemelos-digitales" && <p><Link href="/demos/cadena-de-frio">Simular una alerta y un despacho en frío →</Link></p>}
        <TrackedLink href="/contacto" ctaName="Revisar mi caso" location={"servicio_"+slug}>Revisar mi caso con 0kbot ↗</TrackedLink>
      </div>
    </section>
    <nav aria-label="Explorar"><Link href={r.ruta}>Ejemplos en {r.nombre.toLowerCase()} →</Link>
      <Link href="/#servicios">Precios y plazos →</Link><Link href="/blog">Guías del blog →</Link></nav>
  </div>;
}
