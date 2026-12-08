import type { Metadata } from "next";
import { Suspense } from "react";
import ContactoClient from "./ContactoClient";

export const metadata: Metadata = {
  title: "Agendar 30 minutos sin costo",
  description:
    "En 30 minutos, sin costo, entendemos tu operación y te decimos con franqueza si conviene un diagnóstico y qué esperar de él. Consultora de procesos para pymes en Chile.",
  keywords: [
    "diagnóstico procesos pymes Chile",
    "agendar consultoría procesos",
    "conversación inicial sin costo automatización",
  ],
  alternates: { canonical: "https://0kbot.com/contacto" },
  openGraph: {
    title: "Agendar 30 minutos sin costo | 0kbot",
    description:
      "En 30 minutos, sin costo, entendemos tu operación y te decimos con franqueza si conviene un diagnóstico.",
    url: "https://0kbot.com/contacto",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agendar 30 minutos sin costo | 0kbot",
    description:
      "30 minutos sin costo: entendemos tu operación y te decimos con franqueza si conviene un diagnóstico.",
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
  description: "Agenda una conversación inicial de 30 minutos sin costo con 0kbot.",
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
            Agenda 30 minutos sin costo para revisar tu operación
          </h1>
          <p className="text-lg text-primary-foreground/75 max-w-2xl font-body">
            30 minutos para entender tu operación y ver si conviene un diagnóstico.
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
