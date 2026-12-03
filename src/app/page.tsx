import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BasesSection from "@/components/home/BasesSection";
import TresVerbosSection from "@/components/home/TresVerbosSection";
import PainPointsSection from "@/components/home/PainPointsSection";
import DemoPreviewSection from "@/components/home/DemoPreviewSection";
import ServiciosSection from "@/components/home/ServiciosSection";
import ComoTrabajamosSection from "@/components/home/ComoTrabajamosSection";
import CredencialesSection from "@/components/home/CredencialesSection";
import FAQSection from "@/components/home/FAQSection";
import CTAFinalSection from "@/components/home/CTAFinalSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import FloatingCTA from "@/components/ui/FloatingCTA";
import { FAQ_HOME } from "@/lib/faq-home";
import { SERVICIOS } from "@/lib/servicios";

const TITULO = "0kbot — Ingeniería de sistemas con IA: automatización y optimización en Chile";
const DESCRIPCION =
  "Analizamos tu operación, automatizamos el trabajo manual y optimizamos turnos, rutas, producción e inventario con modelos matemáticos que puedes revisar. Precio fijo.";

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
  itemListElement: SERVICIOS.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.nombre,
      description: s.queTeLlevas,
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
      <BasesSection />
      <TresVerbosSection />
      <PainPointsSection />
      <DemoPreviewSection />
      <ServiciosSection />
      <ComoTrabajamosSection />
      <CredencialesSection />
      <FAQSection />
      <BlogPreviewSection />
      <CTAFinalSection />
      <FloatingCTA />
    </>
  );
}
