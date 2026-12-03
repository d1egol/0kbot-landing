import MotionSection from "@/components/ui/MotionSection";
import { CheckCircle } from "lucide-react";

const PRINCIPIOS = [
  {
    titulo: "Alcance y precio cerrados antes de partir",
    texto: "50 % al inicio y 50 % cuando lo entregado funciona según lo acordado. La hora extra fuera de alcance también va por escrito.",
  },
  {
    titulo: "Sin caja negra ni licencias atadas",
    texto: "Usamos solvers y herramientas abiertas cuando se puede. El diseño, los modelos y el código quedan en tus manos.",
  },
  {
    titulo: "Las cifras se verifican, no se adivinan",
    texto: "Los números los calcula código y otro modelo los revisa antes de mostrártelos. La IA redacta y explica; no inventa resultados.",
  },
  {
    titulo: "Tus datos, cuidados",
    texto: "Acuerdo de confidencialidad. Datos personales o sensibles, anonimizados o procesados en equipos locales, sin subirlos a la nube.",
  },
];

export default function ComoTrabajamosSection() {
  return (
    <section id="como-trabajamos" className="bg-card py-20 lg:py-28 border-y border-muted">
      <div className="container-content">
        <div className="grid lg:grid-cols-5 gap-10">
          <MotionSection className="lg:col-span-2 space-y-4">
            <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">Cómo trabajamos</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
              La IA redacta. La matemática decide. El código verifica.
            </h2>
            <p className="text-base text-muted-foreground font-body leading-relaxed">
              Te mostramos la ecuación antes de mostrarte la factura: qué se decide, qué se busca y qué
              reglas no se pueden romper, escrito en tu idioma. Y una persona de tu equipo aprueba antes
              de que cualquier cosa se ejecute.
            </p>
          </MotionSection>
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {PRINCIPIOS.map((p, i) => (
              <MotionSection key={p.titulo} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-muted bg-background p-5 space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden />
                    <h3 className="font-heading text-base font-bold text-foreground">{p.titulo}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{p.texto}</p>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
