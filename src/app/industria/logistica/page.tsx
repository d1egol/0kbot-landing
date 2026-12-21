import { GuiaSector } from "@/components/home/Guia";
import type { Metadata } from "next";
import Link from "next/link";
import MotionSection from "@/components/ui/MotionSection";
import { CALENDLY_URL } from "@/lib/constants";
import {
  Route,
  MapPin,
  FileSignature,
  PackageX,
  Coins,
  Gauge,
  ArrowRight,
} from "lucide-react";
import { OG_DEFAULT_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Control de inventario y logística en Chile",
  description:
    "Calcula qué stock puedes ofrecer en bodega. Explora el control de inventario, la trazabilidad por lote y la planificación de rutas con ejemplos en Chile.",
  keywords: [
    "consultoría logística Chile",
    "automatización last mile pyme",
    "track and trace pyme Chile",
    "POD digital pyme Chile",
    "ruteo pyme distribuidora",
    "liquidación proveedores logística",
    "pymes logísticas Chile",
  ],
  alternates: { canonical: "https://0kbot.com/industria/logistica" },
  openGraph: {
    images: OG_DEFAULT_IMAGES,
    title: "Control de inventario y logística en Chile | 0kbot",
    description:
      "Prueba el control de inventario en bodega y simula despachos en frío.",
    url: "https://0kbot.com/industria/logistica",
    siteName: "0kbot",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Control de inventario y logística en Chile | 0kbot",
    description:
      "Prueba el control de inventario en bodega y simula despachos en frío.",
  },
};

const dolores = [
  {
    icon: Route,
    title: "Rutas armadas en planilla",
    desc: "Cada mañana alguien acomoda rutas en Excel a pulso. Cambios de última hora implican rehacer todo y pedirle al conductor que se las arregle.",
  },
  {
    icon: MapPin,
    title: "Track & trace manual",
    desc: "El cliente llama a preguntar dónde va su pedido y el operador tiene que llamar al conductor. Horas perdidas en estados de entregas.",
  },
  {
    icon: Coins,
    title: "Liquidación a proveedores lenta",
    desc: "Transportistas subcontratados o conductores esperan semanas por su pago porque los respaldos están desparramados en correos y WhatsApp.",
  },
  {
    icon: PackageX,
    title: "Daños y faltantes sin registro",
    desc: "Cuando el cliente reclama un daño, nadie tiene foto ni respaldo. Se termina reponiendo de bolsillo o discutiendo con el proveedor.",
  },
  {
    icon: FileSignature,
    title: "POD en papel",
    desc: "Guías firmadas en papel que llegan días después, con letra ilegible, mojadas o perdidas. Facturación y cobranza trabadas.",
  },
  {
    icon: Gauge,
    title: "KPIs operacionales a ojo",
    desc: "Cumplimiento, tiempo en ruta, devoluciones, productividad por conductor: todo a estimación. No se puede mejorar lo que no se mide.",
  },
];

const herramientas = [
  { name: "Routific / Circuit", desc: "Optimización de rutas para flotas pyme, integrable por API o CSV." },
  { name: "Airtable", desc: "Base de datos de envíos, estados, POD digital y evidencia fotográfica." },
  { name: "n8n", desc: "Notificaciones automáticas al cliente: salió en ruta, entregado, incidencia." },
  { name: "WhatsApp Business API", desc: "Canal de comunicación con clientes y conductores, estructurado." },
  { name: "Looker Studio", desc: "Tablero de KPIs: cumplimiento, tiempo en ruta, incidencias por causa." },
];

const ejemplos = [
  {
    title: "Distribuidora de 30 personas",
    desc: "Una distribuidora podría conectar la planificación de rutas con los comprobantes de entrega. Atención al cliente vería qué pedidos siguen en camino y cuáles necesitan revisión.",
  },
  {
    title: "Last-mile pyme",
    desc: "Un equipo de última milla podría reunir los viajes, sus respaldos y las incidencias por conductor. La propuesta de liquidación quedaría disponible para revisión antes de pagar.",
  },
  {
    title: "Operador logístico mediano",
    desc: "Para clientes con compromisos de entrega distintos, se podría reunir el estado de cada pedido y destacar las entregas próximas a vencer.",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://0kbot.com" },
    { "@type": "ListItem", position: 2, name: "Industria", item: "https://0kbot.com/industria" },
    { "@type": "ListItem", position: 3, name: "Logística", item: "https://0kbot.com/industria/logistica" },
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Consultoría de procesos para logística en Chile",
  serviceType: "Consultoría de procesos y automatización",
  provider: {
    "@type": "Organization",
    name: "0kbot",
    url: "https://0kbot.com",
  },
  areaServed: { "@type": "Country", name: "Chile" },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Pymes de logística y distribución en Chile",
  },
  description:
    "Rutas optimizadas, track & trace, POD digital y liquidación a proveedores para pymes logísticas chilenas. Método Lean.",
};

export default function LogisticaPage() {
  return (
    <>
      {[breadcrumbJsonLd, serviceJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <GuiaSector slug="logistica" />

      {/* Dolores */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <MotionSection>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Procesos logísticos que podemos revisar
            </h2>
            <p className="text-muted-foreground font-body mb-10 max-w-2xl">
              Desde el ingreso de una carga hasta la entrega, cada equipo necesita datos distintos.
              Estos ejemplos ayudan a elegir qué conviene medir primero.
            </p>
          </MotionSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dolores.map((d, i) => (
              <MotionSection key={d.title} delay={i * 0.05}>
                <div className="bg-card border border-border rounded-xl p-6 h-full">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <d.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">
                    {d.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="section-padding surface-warm">
        <div className="container-narrow">
          <MotionSection>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Cómo trabajamos en logística
            </h2>
            <p className="text-muted-foreground font-body mb-8 leading-relaxed">
              Acompañamos un turno completo de salida y llegada de ruta. Ahí se ven los
              dolores reales. Recién ahí diseñamos. Método Lean, cuatro fases.
            </p>
            <div className="space-y-4">
              {[
                { num: "01", title: "Diagnóstico", desc: "Acompañamos ruta, mapeamos flujo de pedido, despacho, entrega y liquidación. Medimos tiempos reales." },
                { num: "02", title: "Priorización", desc: "Elegimos palanca: suele ser POD digital + track & trace, o liquidación a proveedores." },
                { num: "03", title: "Implementación", desc: "Configuramos ruteador, app de conductor, notificaciones automáticas y tablero operacional." },
                { num: "04", title: "Medición", desc: "Medimos cumplimiento, ciclo de cobro e incidencias." },
              ].map((step) => (
                <div key={step.num} className="flex gap-4 items-start">
                  <span className="text-2xl font-heading font-bold text-primary/20 flex-shrink-0 w-8">
                    {step.num}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground font-body">{step.title}</p>
                    <p className="text-sm text-muted-foreground font-body">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Ejemplos */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <MotionSection>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ejemplos de proyectos en logística
            </h2>
            <p className="text-muted-foreground font-body mb-10 max-w-2xl">
              Estos escenarios son hipotéticos. Podemos revisar con tu equipo cuál tendría sentido probar y cómo medir su aporte.
            </p>
          </MotionSection>
          <div className="grid md:grid-cols-3 gap-6">
            {ejemplos.map((e, i) => (
              <MotionSection key={e.title} delay={i * 0.08}>
                <div className="bg-muted rounded-xl p-6 h-full">
                  <h3 className="font-heading font-bold text-foreground mb-2">
                    {e.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {e.desc}
                  </p>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* Herramientas */}
      <section className="section-padding surface-warm">
        <div className="container-narrow">
          <MotionSection>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Herramientas frecuentes
            </h2>
            <p className="text-muted-foreground font-body mb-8">
              Primero revisamos qué registros y sistemas tienes. A partir de eso evaluamos qué integrar y qué conviene mantener.
            </p>
            <div className="space-y-4">
              {herramientas.map((h) => (
                <div
                  key={h.name}
                  className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 bg-card border border-border rounded-lg p-5"
                >
                  <span className="font-heading font-bold text-foreground md:w-48 flex-shrink-0">
                    {h.name}
                  </span>
                  <span className="text-sm text-muted-foreground font-body">{h.desc}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground font-body mt-6">
              Si ya tienes TMS o WMS, nos integramos a él. No cambiamos lo que funciona.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 md:py-20 text-center">
        <div className="container-narrow">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Tu operación depende de la memoria del despachador?
          </h2>
          <p className="text-white/75 font-body mb-8 max-w-xl mx-auto">
            En una conversación inicial de 30 minutos sin costo revisamos tu operación en
            ruta y te decimos si conviene hacer el diagnóstico.
          </p>
          <Link
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-md font-semibold font-body text-sm hover:bg-accent/90 transition-colors"
          >
            Agendar 30 minutos sin costo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
