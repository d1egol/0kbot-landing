import Link from "next/link";
import Image from "next/image";
import { Linkedin, Mail, MapPin } from "lucide-react";
import { CONTACT_EMAIL, AGENDA_URL, WHATSAPP_URL, WHATSAPP_DISPLAY, BROCHURE_URL } from "@/lib/constants";

const footerLinks = [
  {
    title: "Servicios",
    links: [
      { label: "Radiografía de sistema", href: "/#servicio-radiografia" },
      { label: "Diseño de solución a medida", href: "/#servicio-diseno-a-medida" },
      { label: "Automatización de procesos", href: "/#servicio-automatizacion" },
      { label: "Optimización de turnos y operaciones", href: "/#servicio-optimizacion" },
      { label: "Gemelo de proceso", href: "/#servicio-gemelo-de-proceso" },
      { label: "Demo: optimizador de turnos", href: "/demos/turnos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre nosotros", href: "/nosotros" },
      { label: "Cómo trabajamos", href: "/como-trabajamos" },
      { label: "Escenarios y soluciones", href: "/casos" },
      { label: "Recursos", href: "/recursos" },
      { label: "Calculadora ROI", href: "/calculadora-roi" },
      { label: "Comparativas", href: "/comparar" },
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
      { label: "Digitalizar tu operación paso a paso", href: "/transformacion-digital-pymes" },
    ],
  },
  {
    title: "Blog",
    links: [
      { label: "IA para pymes Chile 2026", href: "/blog/ia-para-pymes-chile" },
      { label: "Señales de ineficiencia operativa", href: "/blog/5-senales-operacion-sangrando-plata" },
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
      { label: `WhatsApp ${WHATSAPP_DISPLAY}`, href: WHATSAPP_URL },
      { label: "Brochure (PDF)", href: BROCHURE_URL },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <h3 className="sr-only">0kbot</h3>
            <Image
              src="/brand/0kbot-logo-dark.svg"
              alt="0kbot"
              width={154}
              height={40}
              className="h-9 w-auto mb-4"
            />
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
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/70">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
          <Link
            href={AGENDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 bg-accent-glow text-foreground text-sm font-bold rounded-lg hover:bg-accent-glow/90 transition-colors whitespace-nowrap"
          >
            Agendar 30 minutos
          </Link>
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
            <a
              href="https://www.linkedin.com/in/diego-lopez-dinamarca/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Diego López (fundador)"
              title="LinkedIn Diego López"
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
