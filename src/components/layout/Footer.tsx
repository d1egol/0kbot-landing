import AgendaDirecta from "@/components/ui/AgendaDirecta";
import SeccionPie from "./SeccionPie";
import Link from "next/link";
import { Linkedin, Mail, MapPin } from "lucide-react";
import { CONTACT_EMAIL, AGENDA_URL, BROCHURE_URL } from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import WhatsAppLink from "@/components/ui/WhatsAppLink";

// Marca interna: el enlace de WhatsApp se arma con WhatsAppLink (mensaje con la página de origen).
const HREF_WHATSAPP = "#whatsapp";

const footerLinks = [
  {
    title: "Servicios",
    links: [
      { label: "Diagnóstico de tu operación", href: "/#servicio-radiografia" },
      { label: "Automatización de procesos", href: "/#servicio-automatizacion" },
      { label: "Diseño de solución a medida", href: "/#servicio-diseno-a-medida" },
      { label: "Planificación óptima", href: "/#servicio-optimizacion" },
      { label: "Simulador de cambios", href: "/#servicio-gemelo-de-proceso" },
      { label: "Videoanalítica con CCTV", href: "/servicios/videoanalitica" },
      { label: "Control de inventario", href: "/casos/bodegas-inventario" },
      { label: "Demo: optimizador de turnos", href: "/demos/turnos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Nosotros", href: "/nosotros" },
      { label: "0kbot Labs", href: "/labs" },
      { label: "Evaluación por rubro", href: "/evaluacion" },
      { label: "Preguntas frecuentes", href: "/#preguntas" },
      { label: "Cómo trabajamos", href: "/#como-trabajamos" },
      { label: "Escenarios y soluciones", href: "/casos" },
      { label: "Calculadora ROI", href: "/calculadora-roi" },
      { label: "Comparativas", href: "/comparar" },
      { label: "Taller de archivos gratis", href: "/taller" },
      { label: "Herramientas", href: "/herramientas" },
      { label: "Por industria", href: "/industria" },
    ],
  },
  {
    title: "Guías",
    links: [
      { label: "Mejora de procesos pymes", href: "/mejora-de-procesos" },
      { label: "Cuándo conviene IA en tu pyme", href: "/ia-para-pymes" },
      { label: "Automatización de procesos", href: "/automatizacion-procesos-chile" },
    ],
  },
  {
    title: "Blog",
    links: [
      { label: "IA para pymes Chile 2026", href: "/blog/ia-para-pymes-chile" },
      { label: "Automatizar WhatsApp en pymes", href: "/blog/automatizacion-whatsapp-pymes" },
      { label: "Herramientas IA para empresas chilenas", href: "/blog/herramientas-ia-chile" },
      { label: "Reducir horas extras con automatización", href: "/blog/reducir-horas-extras-automatizacion" },
      { label: "Por qué tu empresa vive en WhatsApp", href: "/blog/por-que-tu-empresa-vive-en-whatsapp" },
      { label: "Ver todos los artículos", href: "/blog" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Agendar 30 minutos", href: AGENDA_URL },
      { label: "WhatsApp", href: HREF_WHATSAPP },
      { label: "Brochure (PDF)", href: BROCHURE_URL },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_repeat(5,minmax(0,1fr))] gap-3 md:gap-10 lg:gap-6">
          {/* Brand */}
          <div>
            <h3 className="sr-only">0kbot</h3>
            <Logo tono="oscuro" alto={30} className="mb-4" />
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs mb-5">
              Ingeniería de sistemas con IA: entendemos tu operación,
              automatizamos lo repetitivo y optimizamos tus decisiones.
            </p>
            <div className="flex items-center gap-3 text-primary-foreground/70">
              <MapPin size={14} />
              <span className="text-xs">Santiago, Chile</span>
            </div>
            <div className="flex items-center gap-3 text-primary-foreground/70 mt-2">
              <Mail size={14} />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-xs hover:text-primary-foreground transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <SeccionPie key={col.title} titulo={col.title}>
              <ul className="space-y-2.5">
                {col.links.map((link) => {
                  if (link.href === HREF_WHATSAPP) {
                    return (
                      <li key={`${col.title}-${link.label}`}>
                        <WhatsAppLink
                          ctaName="WhatsApp footer"
                          location="footer"
                          nuevaPestana
                          className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                          {link.label}
                        </WhatsAppLink>
                      </li>
                    );
                  }
                  if (link.href === AGENDA_URL) {
                    return <li key={link.label}><AgendaDirecta location="pie_contacto"
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground">{link.label}</AgendaDirecta></li>;
                  }
                  const isDownload = link.href === BROCHURE_URL;
                  const isExternal = link.href.startsWith("http") || link.href.startsWith("mailto:");
                  return (
                    <li key={`${col.title}-${link.label}`}>
                      {isDownload || isExternal || link.href === "/taller" ? (
                        <a
                          href={link.href}
                          download={isDownload || undefined}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </SeccionPie>
          ))}
        </div>

        <div className="mt-10 p-5 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 flex flex-col sm:flex-row items-center gap-3 justify-between">
          <p className="text-sm text-primary-foreground/70">
            ¿Tienes una pregunta?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-foreground hover:underline font-medium">
              {CONTACT_EMAIL}
            </a>{" "}
            — Respondemos en 24 hrs
          </p>
          <AgendaDirecta location="pie"
            className="shrink-0 px-5 py-2.5 bg-accent-glow text-foreground text-sm font-bold rounded-lg hover:bg-accent-glow/90 transition-colors whitespace-nowrap"
          >
            Agendar 30 minutos
          </AgendaDirecta>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/70">
            © {new Date().getFullYear()} 0KBOT CONSULTING SPA (RUT 78.389.758-K). Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacidad" className="text-xs text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="text-xs text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              Términos de Servicio
            </Link>
            <a
              href="https://www.linkedin.com/company/0kbot"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn 0kbot (empresa)"
              title="LinkedIn 0kbot"
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
