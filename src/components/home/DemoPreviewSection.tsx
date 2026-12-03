import MotionSection from "@/components/ui/MotionSection";
import TrackedLink from "@/components/ui/TrackedLink";
import DemoTablero from "./DemoTablero";

export default function DemoPreviewSection() {
  return (
    <section id="demo" className="bg-primary py-20 lg:py-24">
      <div className="container-content">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <MotionSection className="space-y-5">
            <p className="text-xs font-mono font-semibold text-accent-glow uppercase tracking-widest">
              Pruébalo antes de conversar
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight leading-[1.15] text-white">
              ¿Cuánta gente necesitas por turno? Pruébalo tú.
            </h2>
            <p className="text-white/75 font-body leading-relaxed">
              Un ejemplo de lo que hacemos: cambias la demanda y el sistema arma los turnos con la
              menor dotación posible. Con datos de ejemplo, en tu navegador.
            </p>
            <TrackedLink
              href="/demos/turnos"
              ctaName="Abrir el optimizador de turnos"
              location="demo_preview"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary rounded-md font-semibold font-body text-sm hover:bg-white/90 transition-colors"
            >
              Abrir el optimizador de turnos →
            </TrackedLink>
          </MotionSection>
          <MotionSection delay={0.08}>
            <DemoTablero />
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
