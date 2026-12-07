import MotionSection from "@/components/ui/MotionSection";
import OpenModalButton from "@/components/ui/OpenModalButton";
import TrackedLink from "@/components/ui/TrackedLink";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { BROCHURE_URL, CONTACT_EMAIL } from "@/lib/constants";

export default function CTAFinalSection() {
  return (
    <section id="contacto" className="bg-primary py-20 lg:py-28">
      <div className="container-content">
        {/* Ancla antigua: los enlaces viejos del blog a /#cta-diagnostico llegan aquí */}
        <span id="cta-diagnostico" className="block -mt-24 pt-24" aria-hidden />
        <MotionSection className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            Conversemos 30 minutos sobre tu operación.
          </h2>
          <p className="text-lg text-white/75 font-body leading-relaxed">
            Cuéntanos qué proceso o qué decisión te está costando horas. Si no vemos algo que valga la
            pena hacer, te lo decimos directo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <OpenModalButton
              location="cta_final"
              className="inline-flex items-center justify-center px-7 py-4 bg-white text-primary rounded-md font-semibold font-body text-base hover:bg-white/90 transition-colors"
            >
              Agendar 30 minutos →
            </OpenModalButton>
            <WhatsAppLink
              ctaName="WhatsApp"
              location="cta_final"
              className="inline-flex items-center justify-center px-7 py-4 border border-white/50 text-white rounded-md font-medium font-body text-base hover:bg-white/10 transition-colors"
            >
              Escríbenos por WhatsApp
            </WhatsAppLink>
          </div>
          <p className="text-sm text-white/70 font-body">
            O escribe a{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 text-white">
              {CONTACT_EMAIL}
            </a>{" "}
            ·{" "}
            <a href={BROCHURE_URL} className="underline underline-offset-2 text-white" download>
              Descargar el brochure (PDF)
            </a>
          </p>
        </MotionSection>
      </div>
    </section>
  );
}
