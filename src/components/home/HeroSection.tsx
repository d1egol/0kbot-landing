import TrackedLink from "@/components/ui/TrackedLink";
import OpenModalButton from "@/components/ui/OpenModalButton";
import HeroImagen from "./HeroImagen";
import { WHATSAPP_URL } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative bg-background pt-20 pb-14 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container-content relative">
        <div className="grid lg:grid-cols-[1fr_1.08fr] gap-8 lg:gap-6 items-center">
          <div className="space-y-6">
            <div className="hero-fade hero-fade-0 inline-flex items-center gap-2 text-xs font-medium text-primary bg-primary/8 px-3 py-1.5 rounded-full font-body border border-primary/15">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-scan" />
              0kbot · Ingeniería de sistemas con IA
            </div>

            <h1 className="hero-fade hero-fade-1 font-heading text-[2.05rem] sm:text-[2.4rem] md:text-[3rem] lg:text-[2.6rem] font-bold text-foreground leading-[1.06] tracking-[-0.03em]">
              Entiende tu operación.
              <br />
              Automatiza lo repetitivo.
              <br />
              <span className="text-primary">Decide con mejores datos.</span>
            </h1>

            <p className="hero-fade hero-fade-2 text-lg text-muted-foreground font-body leading-relaxed max-w-xl">
              Ordenamos la información de tu empresa, automatizamos lo que hoy se hace a mano y te
              ayudamos a decidir mejor. Soluciones a la medida de tu operación, en cualquier rubro.
            </p>

            <div className="hero-fade hero-fade-4 flex flex-col sm:flex-row gap-3 pt-2">
              <OpenModalButton
                location="hero"
                className="inline-flex items-center justify-center whitespace-nowrap px-5 py-3.5 bg-primary text-primary-foreground rounded-md font-medium font-body text-sm hover:bg-primary/90 transition-colors"
              >
                Agendar 30 minutos →
              </OpenModalButton>
              <TrackedLink
                href={WHATSAPP_URL}
                ctaName="WhatsApp hero"
                location="hero_secondary"
                className="inline-flex items-center justify-center whitespace-nowrap px-5 py-3.5 border-2 border-primary/40 text-primary rounded-md font-medium font-body text-sm hover:border-primary hover:bg-primary/5 transition-colors"
              >
                Escríbenos por WhatsApp
              </TrackedLink>
            </div>

            <p className="hero-fade hero-fade-5 text-xs text-muted-foreground font-body">
              30 minutos sin costo · Sin cambiar tus sistemas · Tus datos siguen siendo tuyos
            </p>
          </div>

          <HeroImagen />
        </div>
      </div>
    </section>
  );
}
