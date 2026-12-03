import MotionSection from "@/components/ui/MotionSection";
import { Search, Workflow, Sigma } from "lucide-react";

const VERBOS = [
  {
    icon: Search,
    paso: "1 · Entender",
    titulo: "Análisis de sistemas y diseño a medida",
    texto:
      "Mapeamos cómo funciona hoy tu proceso, dónde se traba y qué datos tienes. Si conviene construir algo, lo diseñamos completo: flujos, datos, pantallas, reglas y presupuesto. El diseño es tuyo: lo puedes construir con nosotros o con quien quieras.",
  },
  {
    icon: Workflow,
    paso: "2 · Automatizar",
    titulo: "Flujos con IA y revisión humana",
    texto:
      "Sacamos el trabajo repetitivo de correos, planillas y PDFs con las herramientas que ya usas: Microsoft 365, Google, n8n, WhatsApp. La IA lee, clasifica y redacta borradores; las cifras las calcula código y una persona aprueba antes de enviar.",
  },
  {
    icon: Sigma,
    paso: "3 · Optimizar y simular",
    titulo: "Modelos matemáticos y gemelo de proceso",
    texto:
      "Las decisiones con muchas combinaciones —turnos, rutas, producción, asignación, inventario— se escriben como un modelo con objetivo y restricciones, y se resuelven con solvers abiertos, sin licencias. Antes de cambiar tu operación, probamos el cambio en una simulación.",
  },
];

export default function TresVerbosSection() {
  return (
    <section id="que-hacemos" className="bg-card py-20 lg:py-28 border-y border-muted">
      <div className="container-content">
        <MotionSection className="max-w-3xl mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">
            Qué hacemos
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Ingeniería de sistemas, en tres pasos.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            No partimos por la herramienta. Primero entendemos la operación y sentamos las bases
            —datos y procesos ordenados e integrados—; solo después decidimos si conviene
            automatizar, medir o modelar.
          </p>
        </MotionSection>
        <div className="grid md:grid-cols-3 gap-5">
          {VERBOS.map((v, i) => {
            const Icon = v.icon;
            return (
              <MotionSection key={v.paso} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-muted bg-background p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-primary" aria-hidden />
                    <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">{v.paso}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">{v.titulo}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{v.texto}</p>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
