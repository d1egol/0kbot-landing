import TrackedLink from "@/components/ui/TrackedLink";
import type { Metadata } from "next";
import SerieIndustrial from "@/components/home/SerieIndustrial";
import Experiencia from "@/components/home/Experiencia";
import HeroSection from "@/components/home/HeroSection";
import RubrosSection from "@/components/home/RubrosSection";
import AbanicoSection from "@/components/home/AbanicoSection";
import ServiciosSection from "@/components/home/ServiciosSection";
import GarantiasSection from "@/components/home/GarantiasSection";
import ComoTrabajamosSection from "@/components/home/ComoTrabajamosSection";
import FAQSection from "@/components/home/FAQSection";
import CTAFinalSection from "@/components/home/CTAFinalSection";
import { FAQ_HOME } from "@/lib/faq-home";
import { serviciosJsonLd } from "@/lib/servicios-jsonld";

const TITULO = "0kbot | Automatización de procesos e IA para pymes en Chile";
const DESCRIPCION =
  "Ingeniería de sistemas, automatización e inteligencia artificial para pymes y empresas en Chile. Conectamos tus datos y simulamos cambios antes de invertir.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "https://0kbot.com" },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "https://0kbot.com",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_HOME.map((p) => ({
    "@type": "Question",
    name: p.pregunta,
    acceptedAnswer: { "@type": "Answer", text: p.respuesta },
  })),
};


export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviciosJsonLd) }} />
      <Experiencia>
        <HeroSection />
        <RubrosSection />
        <SerieIndustrial />
        <aside className="terreno" aria-labelledby="titulo-terreno">
          <div>
            <p className="leyenda"><span /> Experiencia en terreno</p>
            <h2 id="titulo-terreno">De la cámara a la decisión.</h2>
          </div>
          <div>
            <p>Antes de fundar 0kbot, Diego López participó en la implementación de una sala de CCTV y en la instalación de cámaras en una operación portuaria.</p>
            <p>Esa experiencia guía lo que preguntamos hoy en una planta. Si se detiene una línea, ¿qué debe detectar la cámara y cuándo conviene avisar al supervisor?</p>
            <div className="terreno-links">
              <TrackedLink href="/servicios/videoanalitica" ctaName="video" location="terreno">Probar la simulación de packing →</TrackedLink>
              <TrackedLink href="/nosotros" ctaName="equipo" location="terreno">Conocer a Diego →</TrackedLink>
            </div>
          </div>
        </aside>
        <ServiciosSection />
        <div className="consultas editorial">
          <section aria-label="Sobre el proyecto" className="proyecto">
            <p className="leyenda"><span /> Tu proyecto</p>
            <AbanicoSection />
            <ComoTrabajamosSection />
            <GarantiasSection />
          </section>
          <FAQSection />
        </div>
        <CTAFinalSection />
      </Experiencia>
    </>
  );
}
