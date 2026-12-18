import type { Metadata } from "next";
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

const TITULO = "0kbot — Ingeniería de sistemas e IA para empresas en Chile";
const DESCRIPCION =
  "Ordenamos la información de tu empresa, automatizamos lo que hoy se hace a mano y te ayudamos a decidir mejor. Soluciones a medida para cada rubro, con precio cerrado.";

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
