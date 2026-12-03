import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Brand v1.1 (2026-05-15): slab serif + sans neutro — display canónico
// Fuentes servidas desde el repo (variables, subconjunto latin, de @fontsource).
// Antes venían de Google Fonts en el build y la descarga falló varias veces
// (next/font: «Cannot read properties of null») tumbando la CI y un despliegue.
const robotoSlab = localFont({
  src: "./fonts/roboto-slab-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-roboto-slab",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = localFont({
  src: "./fonts/playfair-display-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "0kbot — Ingeniería de sistemas con IA en Chile",
    template: "%s — 0kbot",
  },
  description:
    "Ingeniería de sistemas con IA en Chile: análisis y diseño de soluciones a medida, automatización de procesos y optimización de turnos, rutas, producción e inventario. Precio fijo.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://0kbot.com"
  ),
  keywords: [
    "automatización de procesos",
    "mejora de procesos pymes Chile",
    "eficiencia operacional",
    "optimización de procesos en pymes",
    "consultoría de procesos",
    "diagnóstico operacional pymes",
    "consultoría procesos Chile",
    "mejora procesos pymes",
    "Lean para pymes Chile",
    "digitalización pymes Santiago",
    "automatización procesos Chile",
  ],
  openGraph: {
    title: "0kbot — Ingeniería de sistemas con IA en Chile",
    description:
      "Analizamos tu operación, automatizamos lo repetitivo y optimizamos tus decisiones con modelos que puedes revisar.",
    url: "https://0kbot.com",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "0kbot — Ingeniería de sistemas con IA en Chile",
    description:
      "Analizamos tu operación, automatizamos lo repetitivo y optimizamos tus decisiones con modelos que puedes revisar.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://0kbot.com",
  },
  authors: [{ name: "Diego López", url: "https://0kbot.com/nosotros" }],
  creator: "Diego López",
  publisher: "0kbot",
  category: "Ingeniería de sistemas y optimización",
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
    other: {
      ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : {}),
    },
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TKKTNXBS";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://0kbot.com/#business",
      // "0kbot" usa el dígito cero (0), no la letra O — desambiguación explícita
      name: "0kbot",
      alternateName: ["cero-kbot", "0kbot consultoría", "okbot Chile"],
      legalName: "0KBOT CONSULTING SPA",
      taxID: "78.389.758-K",
      description:
        "Ingeniería de sistemas con IA: análisis de procesos, diseño de soluciones a medida, automatización con revisión humana y optimización matemática (turnos, rutas, producción, inventario) para empresas que operan en Chile.",
      url: "https://0kbot.com",
      email: "hola@0kbot.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Santiago",
        addressRegion: "Región Metropolitana",
        addressCountry: "CL",
      },
      areaServed: [
        { "@type": "Country", name: "Chile" },
        { "@type": "AdministrativeArea", name: "Región Metropolitana" },
        { "@type": "City", name: "Santiago" },
        { "@type": "City", name: "Ñuñoa" },
        { "@type": "City", name: "Providencia" },
        { "@type": "City", name: "Las Condes" },
        { "@type": "City", name: "Vitacura" },
        { "@type": "City", name: "Lo Barnechea" },
      ],
      serviceType: "Ingeniería de sistemas, automatización y optimización con IA",
      knowsAbout: [
        "Investigación de operaciones",
        "Optimización matemática",
        "Simulación de procesos",
        "Análisis y diseño de sistemas",
        "Lean Manufacturing",
        "Six Sigma",
        "Mejora de procesos",
        "Automatización de procesos",
        "Eficiencia operacional",
        "Consultoría operacional para pymes",
      ],
      sameAs: [
        "https://www.linkedin.com/company/0kbot",
        "https://share.google/O2Ax7yYq4m3cszu4W",
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      priceRange: "$$",
      knowsLanguage: "es-CL",
      image: "https://0kbot.com/opengraph-image",
      logo: {
        "@type": "ImageObject",
        url: "https://0kbot.com/icon.png",
        width: 1024,
        height: 1024,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -33.4489,
        longitude: -70.6693,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "hola@0kbot.com",
        telephone: "+56998727835",
        availableLanguage: "Spanish",
      },
    },
    {
      "@type": "Person",
      "@id": "https://0kbot.com/#founder",
      name: "Diego López",
      jobTitle: "Fundador",
      sameAs: "https://www.linkedin.com/in/diego-lopez-dinamarca/",
      worksFor: { "@id": "https://0kbot.com/#business" },
      hasCredential: [
        "Ingeniero Civil Industrial, Universidad del Desarrollo",
        "Diplomado en Big Data y Data Science, Pontificia Universidad Católica",
        "Lean Six Sigma Green Belt",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://0kbot.com/#website",
      url: "https://0kbot.com",
      name: "0kbot",
      publisher: { "@id": "https://0kbot.com/#business" },
      inLanguage: "es-CL",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const fontVars = [
    robotoSlab.variable,
    inter.variable,
    playfairDisplay.variable,
    jetbrainsMono.variable,
  ].join(" ");

  return (
    <html lang="es-CL" className={fontVars}>
      <head>
        <Script id="gtm-head" strategy="lazyOnload">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}</Script>
      </head>
      <body className="font-body antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>

      {META_PIXEL_ID && (
        <>
          <Script id="meta-pixel" strategy="lazyOnload">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window,document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        </>
      )}

      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}
    </html>
  );
}
