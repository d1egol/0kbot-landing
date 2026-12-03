import MotionSection from "@/components/ui/MotionSection";
import { MessagesSquare, PencilRuler, Rocket } from "lucide-react";

const PASOS = [
  {
    icon: MessagesSquare,
    titulo: "Conversamos",
    texto: "30 minutos para entender tu operación y qué te está costando horas. Sin costo.",
  },
  {
    icon: PencilRuler,
    titulo: "Diseñamos a tu medida",
    texto: "Te proponemos la solución, el plazo y un precio cerrado. Tú decides.",
  },
  {
    icon: Rocket,
    titulo: "Lo dejamos andando",
    texto: "Construimos, probamos con tu equipo y lo dejamos funcionando. Es tuyo.",
  },
];

export default function ComoTrabajamosSection() {
  return (
    <section id="como-trabajamos" className="bg-card border-y border-muted py-20 lg:py-24">
      <div className="container-content">
        <MotionSection className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Cómo trabajamos</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
            Simple, a la medida y con precio cerrado.
          </h2>
          <p className="mt-4 text-base text-muted-foreground font-body leading-relaxed">
            Un método estándar basado en Lean, con las mismas etapas y controles en cada proyecto, y experiencia en operaciones reales: puertos, packing, acuicultura, minería y servicios.
          </p>
        </MotionSection>
        <div className="grid md:grid-cols-3 gap-6">
          {PASOS.map((p, i) => {
            const Icon = p.icon;
            return (
              <MotionSection key={p.titulo} delay={i * 0.06}>
                <div className="relative h-full rounded-2xl bg-background border border-muted p-6 text-center">
                  <span className="absolute top-4 left-4 text-xs font-mono text-primary/60">0{i + 1}</span>
                  <span className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6" aria-hidden />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">{p.titulo}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{p.texto}</p>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
