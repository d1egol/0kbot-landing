import { AGENDA_URL } from "@/lib/constants";
import { rubros } from "@/components/home/rubros";
import type { Metadata } from "next";
import TrackedLink from "@/components/ui/TrackedLink";
import Link from "next/link";
import MotionSection from "@/components/ui/MotionSection";
import {
  Factory,
  Stethoscope, Leaf, Waves, HardHat, Store,
  Truck,
  ArrowRight,
  Building2,
} from "lucide-react";
import { OG_DEFAULT_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Consultoría en optimización de procesos en Chile",
  description:
    "Consultoría para empresas en Chile. Explora ejemplos por industria y evalúa en 12 preguntas si conviene ordenar, integrar o automatizar un proceso.",
  keywords: [
    "consultoría procesos por industria Chile",
    "automatización pymes Chile",
    "mejora procesos retail Chile",
    "automatización manufactura pyme",
    "procesos servicios profesionales Chile",
    "operación pymes salud Chile",
    "logística pymes Chile",
  ],
  alternates: { canonical: "https://0kbot.com/industria" },
  openGraph: {
    images: OG_DEFAULT_IMAGES,
    title: "Consultoría en optimización de procesos en Chile | 0kbot",
    description:
      "Evalúa tu proceso y revisa ejemplos de automatización, simulación y análisis de datos por industria.",
    url: "https://0kbot.com/industria",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultoría en optimización de procesos en Chile | 0kbot",
    description:
      "Compara proyectos por sector y guarda un plan de tres pasos para tu equipo.",
  },
};

const industrias = [
  {
    slug: "manufactura",
    icon: Factory,
    title: "Manufactura y producción",
    desc: "Órdenes de trabajo en papel, trazabilidad de lote y mermas. Llevamos planta a tableros con datos reales.",
  },
  ...rubros.map(({ slug, ruta, nombre, medicion }) => ({
    slug: ruta.split("/").pop(),
    icon: ({ agro: Leaf, acuicultura: Waves, mineria: HardHat, comercio: Store, servicios: Stethoscope } as Record<string, typeof Truck>)[slug] ?? Truck,
    title: nombre,
    desc: medicion,
  })),
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://0kbot.com" },
    { "@type": "ListItem", position: 2, name: "Industria", item: "https://0kbot.com/industria" },
  ],
};

export default function IndustriaHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-20 md:py-28">
        <div className="container-wide">
          <span className="text-sm font-medium text-primary-foreground/60 uppercase tracking-wider">
            Industria
          </span>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 max-w-3xl">
            Consultoría en optimización de procesos por industria
          </h1>
          <p className="text-lg text-primary-foreground/75 max-w-2xl font-body">
            Comparamos cómo se trabaja hoy con una alternativa concreta. Medimos tiempos, costos y errores antes de recomendar una inversión.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-background">
        <div className="container-narrow space-y-5">
          <MotionSection>
            <p className="text-muted-foreground font-body leading-relaxed">
              ¿Cuánto demora confirmar un pedido? Medimos el tiempo entre la consulta de ventas y la respuesta de bodega.
              Luego probamos un cambio y comparamos pedidos similares.
            </p>
            <TrackedLink href="/casos/bodegas-inventario" ctaName="inventario" location="industria"
              className="mt-4 block py-2 font-semibold text-primary hover:underline">
              Ver cómo calcular el stock disponible para un pedido →
            </TrackedLink>
            <TrackedLink href="/evaluacion" ctaName="evaluar" location="industria"
              className="mt-5 inline-flex items-center gap-2 py-3 font-semibold text-primary hover:underline">
              Encontrar una mejora para mi rubro <ArrowRight size={17} />
            </TrackedLink>
            <Link href="/servicios/ia-por-rubro" className="block py-2 font-semibold text-primary underline underline-offset-4">
              Explora proyectos de IA y automatización en 12 rubros →
            </Link>
            <TrackedLink href="/blog/checklist-pyme-lista-para-automatizar#evaluacion"
              ctaName="Evaluar un proceso" location="industria"
              className="inline-flex items-center gap-2 text-primary font-semibold mt-5 hover:underline">
              Evaluar un proceso en 12 preguntas <ArrowRight size={17} />
            </TrackedLink>
          </MotionSection>
        </div>
      </section>

      {/* Grid de industrias */}
      <section className="section-padding surface-warm">
        <div className="container-wide">
          <MotionSection>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-10">
              Industrias en las que trabajamos
            </h2>
          </MotionSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrias.map((ind, i) => (
              <MotionSection key={ind.slug} delay={i * 0.06}>
                <Link
                  href={`/industria/${ind.slug}`}
                  className="block bg-card border border-border rounded-xl p-6 h-full hover:border-primary/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <ind.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
                    {ind.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-primary font-medium font-body">
                    Ver industria <ArrowRight size={14} />
                  </span>
                </Link>
              </MotionSection>
            ))}

            <MotionSection delay={industrias.length * 0.06}>
              <Link
                href="/contacto"
                className="block bg-card border border-dashed border-border rounded-xl p-6 h-full hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  ¿Otra industria? Conversemos
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
                  Cuéntanos qué proceso te interesa revisar y qué indicador te gustaría mejorar.
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-primary font-medium font-body">
                  Agendar conversación <ArrowRight size={14} />
                </span>
              </Link>
            </MotionSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 md:py-20 text-center">
        <div className="container-narrow">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Quieres ver cómo aplicaría a tu operación?
          </h2>
          <p className="text-white/75 font-body mb-8 max-w-xl mx-auto">
            En una conversación inicial de 30 minutos sin costo revisamos tu caso y te
            decimos si conviene hacer el diagnóstico de tu operación.
          </p>
          <TrackedLink
            href={AGENDA_URL} ctaName="Agendar 30 minutos" location="industria"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-md font-semibold font-body text-sm hover:bg-accent/90 transition-colors"
          >
            Agendar 30 minutos sin costo <ArrowRight size={16} />
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
