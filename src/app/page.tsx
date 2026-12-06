import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import DemoPreviewSection from "@/components/home/DemoPreviewSection";
import SolucionesSection from "@/components/home/SolucionesSection";
import AntesDespuesSection from "@/components/home/AntesDespuesSection";
import RubrosSection from "@/components/home/RubrosSection";
import AbanicoSection from "@/components/home/AbanicoSection";
import ServiciosSection from "@/components/home/ServiciosSection";
import GarantiasSection from "@/components/home/GarantiasSection";
import ComoTrabajamosSection from "@/components/home/ComoTrabajamosSection";
import FAQSection from "@/components/home/FAQSection";
import CTAFinalSection from "@/components/home/CTAFinalSection";
import FloatingCTA from "@/components/ui/FloatingCTA";
import { FAQ_HOME } from "@/lib/faq-home";
import { PUERTAS_PORTADA } from "@/lib/servicios";

const TITULO = "0kbot — Ingeniería de sistemas con IA: automatización y optimización en Chile";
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

const serviciosJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Servicios de 0kbot",
  itemListElement: PUERTAS_PORTADA.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.nombre,
      description: `${s.corto} ${s.detalle}`,
      provider: { "@id": "https://0kbot.com/#business" },
      areaServed: "CL",
      url: `https://0kbot.com/#servicio-${s.slug}`,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviciosJsonLd) }} />
      <HeroSection />
      <SolucionesSection />
      <AntesDespuesSection />
      <RubrosSection />
      <DemoPreviewSection />
      <ComoTrabajamosSection />
      <ServiciosSection />
      <GarantiasSection />
      <AbanicoSection />
      <FAQSection />
      <CTAFinalSection />
      <FloatingCTA />
    </>
  );
}
