import type { Metadata } from "next";
import DemoTurnos from "@/components/demos/DemoTurnos";
import OpenModalButton from "@/components/ui/OpenModalButton";
import { CUPOS_LANZAMIENTO, FIN_LANZAMIENTO } from "@/lib/servicios";
import TrackedLink from "@/components/ui/TrackedLink";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { OG_DEFAULT_IMAGES } from "@/lib/seo";

const TITULO = "Optimizador de turnos de 40 horas (demo gratis) — 0kbot";
const DESCRIPCION =
  "Prueba un modelo de optimización real en el navegador: cuántas personas necesitas por turno y qué días libres darles, al menor costo, con datos de ejemplo.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  keywords: [
    "optimización de turnos",
    "malla de turnos 40 horas",
    "dotación por turno",
    "programación lineal entera",
    "investigación de operaciones Chile",
  ],
  alternates: { canonical: "https://0kbot.com/demos/turnos" },
  openGraph: {
    images: OG_DEFAULT_IMAGES,
    title: "Optimizador de turnos (demo) | 0kbot",
    description: DESCRIPCION,
    url: "https://0kbot.com/demos/turnos",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://0kbot.com" },
    { "@type": "ListItem", position: 2, name: "Optimizador de turnos", item: "https://0kbot.com/demos/turnos" },
  ],
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Optimizador de turnos — demo de 0kbot",
  url: "https://0kbot.com/demos/turnos",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description:
    "Modelo de programación lineal entera resuelto con HiGHS en el navegador: dotación mínima por turno con dos días libres seguidos y 40 horas semanales. Datos sintéticos.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CLP" },
  provider: { "@type": "Organization", name: "0KBOT CONSULTING SPA", url: "https://0kbot.com" },
};

export default function DemoTurnosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="bg-background pt-28 pb-10 lg:pt-36">
        <div className="container-content max-w-4xl space-y-4">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
            Demo · optimización
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-foreground">
            ¿Cuánta gente necesitas por turno? Que lo calcule un modelo, no la planilla.
          </h1>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            Cambia la demanda y mira cómo un solver de optimización arma la dotación más barata que la cubre,
            con dos días libres seguidos por persona y 40 horas a la semana. La demanda que ingresas se calcula en tu navegador y no se envía a ningún servidor.
          </p>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            En un piloto podemos incorporar tus reglas de jornada, descansos, rotación y domingos libres.
            Primero revisamos esas condiciones con tu equipo.
          </p>
        </div>
      </section>

      <section className="bg-background pb-16">
        <div className="container-content max-w-5xl">
          <DemoTurnos />
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="container-content max-w-3xl text-center space-y-5">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            ¿Y con las reglas de tu operación?
          </h2>
          <p className="text-white/75 font-body leading-relaxed">
            En la primera reunión de 30 minutos revisamos tu caso sin costo.
            Si decides avanzar, el <strong>diagnóstico operativo cuesta $290.000 + IVA y toma de 5 a 7 días hábiles</strong>.
            Mapeamos un proceso, estimamos al menos tres oportunidades de ahorro potencial en pesos y entregamos una propuesta a precio cerrado.
          </p>
          <details className="mt-4 text-white/90">
            <summary className="cursor-pointer py-2">Condiciones del diagnóstico</summary>
            <p>El lanzamiento contempla {CUPOS_LANZAMIENTO} cupos en total hasta el {FIN_LANZAMIENTO}, incluidos los 3 cupos anunciados en diciembre. Consulta disponibilidad.</p>
            <p>Si contratas el proyecto dentro de 30 días, descontamos el 100 % del valor del diagnóstico.
              Si a la fecha pactada falta un entregable comprometido, no cobramos el saldo y devolvemos el anticipo.</p>
          </details>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <OpenModalButton
              location="demo_turnos"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary rounded-md font-semibold font-body text-sm hover:bg-white/90 transition-colors"
            >
              Solicitar reunión de 30 min →
            </OpenModalButton>
            <WhatsAppLink
              ctaName="Escribir por WhatsApp"
              location="demo_turnos"
              className="inline-flex items-center justify-center px-6 py-3 border border-white/50 text-white rounded-md font-medium font-body text-sm hover:bg-white/10 transition-colors"
            >
              Escribir por WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
