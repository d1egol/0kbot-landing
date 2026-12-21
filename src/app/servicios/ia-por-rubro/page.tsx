import Link from "next/link";
import type { Metadata } from "next";
import { rutaCatalogo } from "@/lib/rutas-oportunidad";
import { PUERTAS_PORTADA } from "@/lib/servicios";
import { sectores } from "@/lib/oportunidades";
import "@/components/home/micelio.css";
import Explorador, { IrAPaquetes, IrAEvaluacion } from "./Explorador";
import s from "./catalogo.module.css";

const titulo = "IA y automatización por rubro en Chile";
const descripcion = "Explora proyectos para logística, frío, agroindustria, manufactura y servicios. Compara un diagnóstico, una prueba con casos reales y la revisión de una IA en uso.";
export const metadata: Metadata = {
  title: titulo, description: descripcion,
  alternates: { canonical: "https://0kbot.com" + rutaCatalogo },
  openGraph: { title: titulo, description: descripcion, url: "https://0kbot.com" + rutaCatalogo, locale: "es_CL", type: "website" },
};

export default function Page() {
  const diagnostico = PUERTAS_PORTADA.find(p => p.slug === "radiografia")!;
  return (
    <div className={s.pagina}>
      <header className={s.encabezado}>
        <div className={s.margen}>
          <p className={s.marca}><span /> IA y automatización</p>
          <h1>¿Qué podemos mejorar <em>en tu rubro?</em></h1>
          <p>Explora un caso o cuéntanos qué quieres mejorar.</p>
          <div className={s.entradas}><IrAEvaluacion /><IrAPaquetes /></div>
        </div>
      </header>
      <Explorador diagnostico={diagnostico} />
      <section className={s.pie}>
        <div className={s.margen}>
          <h2>¿Tu proceso cruza varias áreas?</h2>
          <p>Cuéntanos qué pasa desde que llega una solicitud hasta que se completa. Podemos partir por el paso que más demora, aunque tu rubro no aparezca aquí.</p>
          <Link href="/blog/checklist-pyme-lista-para-automatizar#evaluacion">Evaluar mi proceso en 12 preguntas →</Link>
          <details>
            <summary>Ver los {sectores.length} rubros y sus oportunidades</summary>
            <ul>
              {sectores.map(r => <li key={r.slug}><strong>{r.nombre}</strong> · {r.casos.map(c => c.tema).join(" · ")}</li>)}
            </ul>
          </details>
        </div>
      </section>
    </div>
  );
}
