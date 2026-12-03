import MotionSection from "@/components/ui/MotionSection";
import {
  TrendingUp,
  BarChart3,
  ScanEye,
  ClipboardCheck,
  Bot,
  Boxes,
  Sigma,
  Layers,
} from "lucide-react";

/**
 * Abanico de soluciones (notas de Diego, 3-dic-2026): lo que se puede combinar
 * en un proyecto. Cada proyecto se evalúa en particular.
 */
const CAPACIDADES = [
  { icon: TrendingUp, titulo: "Entender tu demanda", texto: "Pronósticos de ventas, cosecha o atención para planificar con tiempo." },
  { icon: BarChart3, titulo: "Análisis de datos", texto: "Tus números ordenados en tableros que cualquiera entiende." },
  { icon: ScanEye, titulo: "Video analítica", texto: "Cámaras que cuentan, miden y avisan: personas, camiones o productos." },
  { icon: ClipboardCheck, titulo: "Digitalización de procesos", texto: "Del papel y la planilla a flujos digitales con registro de todo." },
  { icon: Bot, titulo: "Agentes que hacen tareas", texto: "Asistentes de IA que responden, registran y gestionan, con tu visto bueno." },
  { icon: Boxes, titulo: "Simulación", texto: "Prueba un cambio en tu operación antes de hacerlo." },
  { icon: Sigma, titulo: "Optimización", texto: "Turnos, rutas, producción e inventario al menor costo." },
  { icon: Layers, titulo: "Mejora de procesos Lean", texto: "Sacamos pasos y esperas que sobran antes de automatizar." },
];

export default function AbanicoSection() {
  return (
    <section id="abanico" className="bg-background py-20 lg:py-28">
      <div className="container-content">
        <MotionSection className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Abanico de soluciones</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Lo que tu operación necesite, combinado a tu medida.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            Cada proyecto se evalúa en particular. Tomamos solo las piezas que sirven para tu caso.
          </p>
        </MotionSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CAPACIDADES.map((c, i) => {
            const Icon = c.icon;
            return (
              <MotionSection key={c.titulo} delay={i * 0.04}>
                <div className="group h-full rounded-2xl border border-muted bg-white p-4 sm:p-5 hover:border-primary/40 hover:shadow-card transition-all">
                  <span className="mb-3 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" aria-hidden />
                  </span>
                  <p className="font-heading font-bold text-foreground leading-snug mb-1">{c.titulo}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-body leading-relaxed">{c.texto}</p>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
