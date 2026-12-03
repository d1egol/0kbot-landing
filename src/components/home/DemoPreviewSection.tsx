import MotionSection from "@/components/ui/MotionSection";
import TrackedLink from "@/components/ui/TrackedLink";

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
              Un modelo de optimización real, corriendo en tu navegador.
            </h2>
            <p className="text-white/75 font-body leading-relaxed">
              Pon cuánta gente necesitas en cada turno y mira cómo el solver arma la dotación más
              barata que la cubre, con días libres seguidos y 40 horas a la semana. Al lado, la
              regla típica de planilla con la misma demanda. Datos de ejemplo; no se envía nada.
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
            <div className="rounded-xl bg-white/5 border border-white/15 p-5 font-mono text-xs text-white/85 leading-relaxed">
              <p className="text-accent-glow mb-2">{"// lo que ves en la demo"}</p>
              <p>Demanda:  Lun 3 · Mar 3 · … · Sáb 6 · Dom 5</p>
              <p>Reglas:   5 días × 8 h · libres seguidos</p>
              <p>Objetivo: menor costo semanal</p>
              <p className="mt-3 text-white">→ plan óptimo, cobertura por turno,</p>
              <p className="text-white">  comparación con la planilla</p>
              <p className="mt-3 text-white/60">Resuelto con HiGHS (código abierto)</p>
            </div>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
