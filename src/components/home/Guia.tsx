import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guias, rutasServicio } from "@/lib/guias";
import { rubros } from "./rubros";
import Enfoques from "./Enfoques";
import Senales from "./Senales";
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
    <Image src={(industria ? "/visual/" : "/red/") + imagen + ".webp"} alt="" width={industria ? 1280 : 720} height={industria ? 720 : 480} priority
      sizes="(max-width:760px) 90vw, 40vw" />
  </header>;
}

export function GuiaSector({ slug }: { slug: string }) {
  const r = sector(slug);
  const casoSensor = slug === "logistica" ? "bodega" : slug === "agro" ? "packing" :
    slug === "acuicultura" ? "frio" : null;
  return <>
    <div className={css.guia}>
      <Cabecera imagen={slug} titulo={r.nombre} resumen={r.medicion} industria>
        {casoSensor && <div><a href="#sensores">Probar la simulación ↓</a></div>}
        {slug === "logistica" && <div><Link href="/casos/bodegas-inventario">Probar el control de inventario →</Link></div>}
        <TrackedLink href={"/evaluacion#" + slug} ctaName="evaluar" location={"industria_" + slug}>Evaluar mi operación →</TrackedLink>
      </Cabecera>
      <section className={css.cuerpo}>
        <div><h2>¿Qué quieres mejorar?</h2>
          <TrackedLink href={AGENDA_URL} ctaName="Agendar 30 minutos" location={"industria_"+slug}>Agendar 30 minutos sin costo ↗</TrackedLink>
        </div>
        <div>{r.problemas.map((p, i) =>
          <details name="situacion" key={p.tema} open={i === 0}>
            <summary>{p.tema}</summary>
            <p>{p.problema}</p>
            <Enfoques caso={p} destinos={destinos} />
          </details>
        )}</div>
      </section>
    </div>
    {casoSensor && <Senales inicial={casoSensor} />}
    <div className={css.guia}>
      {(slug === "logistica" || slug === "acuicultura") && <SerieIndustrial rubro={slug} />}
      {slug === "logistica" && <section id="inventario" className={css.cuerpo + " " + css.stock}>
        <h2>¿Qué stock puedes prometer?</h2>
        <div><Link href="/casos/bodegas-inventario">Calcular stock disponible →</Link></div>
      </section>}
      {(slug === "logistica" || slug === "agro") && <section className={css.cuerpo}>
        <h2>¿Qué lote estuvo expuesto?</h2>
        <div>
          <Link href="/demos/cadena-de-frio">Simular la cadena de frío →</Link><br />
          <Link href="/blog/trazabilidad-cadena-de-frio">Cruzar temperatura e inventario →</Link>
        </div>
      </section>}
      <nav aria-label="Otras industrias">{rubros.filter(d => d !== r).map(d =>
        <Link key={d.slug} href={d.ruta}>{d.nombre} ↗</Link>)}</nav>
    </div>
  </>;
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
