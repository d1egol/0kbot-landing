import type { Metadata } from "next";
import { Suspense } from "react";
import ContactoClient from "./ContactoClient";

export const metadata: Metadata = {
  title: "Agendar diagnóstico gratuito de procesos",
  description:
    "Agenda una llamada de 30 minutos sin compromiso. Te mostramos dónde pierde tiempo y dinero tu empresa con números reales. Consultora de procesos para pymes en Chile.",
  keywords: [
    "diagnóstico procesos pymes Chile",
    "agendar consultoría procesos",
    "diagnóstico gratuito automatización",
    "consultoría gratis pymes Chile",
  ],
  alternates: { canonical: "https://0kbot.com/contacto" },
  openGraph: {
    title: "Agendar Diagnóstico Gratuito de Procesos | 0kbot",
    description:
      "Agenda una llamada de 30 minutos sin compromiso. Te mostramos dónde pierde tiempo y dinero tu empresa.",
    url: "https://0kbot.com/contacto",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agendar Diagnóstico Gratuito de Procesos | 0kbot",
    description:
      "30 minutos sin compromiso. Te mostramos dónde pierde tiempo y dinero tu empresa con números reales.",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://0kbot.com" },
    { "@type": "ListItem", position: 2, name: "Contacto", item: "https://0kbot.com/contacto" },
  ],
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contacto — 0kbot",
  description: "Agenda tu diagnóstico gratuito de procesos con 0kbot.",
  url: "https://0kbot.com/contacto",
  mainEntity: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "hola@0kbot.com",
    availableLanguage: "Spanish",
  },
};

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {/* El H1 va fuera del Suspense: ContactoClient lee ?dolor= y sin esto el HTML inicial salía sin H1. */}
      <section className="hero-gradient text-primary-foreground py-20 md:py-28">
        <div className="container-wide">
          <span className="text-sm font-medium text-primary-foreground/60 uppercase tracking-wider">
            Contacto
          </span>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 max-w-3xl">
            Agenda tu diagnóstico gratuito de procesos
          </h1>
          <p className="text-lg text-primary-foreground/75 max-w-2xl font-body">
            30 minutos para entender dónde pierde tiempo y dinero tu empresa.
            Sin compromiso. Sin teoría.
          </p>
        </div>
      </section>

      <Suspense>
        <ContactoClient />
      </Suspense>
    </>
  );
}
