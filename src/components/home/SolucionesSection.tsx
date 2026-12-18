import MotionSection from "@/components/ui/MotionSection";
import {
  FileSpreadsheet,
  Database,
  FileBarChart,
  LayoutDashboard,
  Repeat,
  Workflow,
  CalendarX,
  CalendarCheck,
  MessageCircleWarning,
  MessageCircleMore,
  Unplug,
  Cable,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Solucion = {
  antes: string;
  despues: string;
  iconoAntes: LucideIcon;
  iconoDespues: LucideIcon;
};

// Lenguaje del cliente, no técnico (pedido de Diego, 3-dic-2026).
const SOLUCIONES: Solucion[] = [
  {
    antes: "La información está repartida en planillas y correos",
    despues: "Una sola base, ordenada y al día",
    iconoAntes: FileSpreadsheet,
    iconoDespues: Database,
  },
  {
    antes: "Alguien arma los reportes a mano cada semana",
    despues: "Tableros que se actualizan solos",
    iconoAntes: FileBarChart,
    iconoDespues: LayoutDashboard,
  },
  {
    antes: "Tareas repetidas que se comen el día",
    despues: "Procesos que avanzan solos, con tu visto bueno",
    iconoAntes: Repeat,
    iconoDespues: Workflow,
  },
  {
    antes: "Turnos y planificación hechos al ojo",
    despues: "Planes que cuadran demanda y costo",
    iconoAntes: CalendarX,
    iconoDespues: CalendarCheck,
  },
  {
    antes: "Mensajes y pedidos que nadie alcanza a responder",
    despues: "Atención y agenda que funcionan 24/7",
    iconoAntes: MessageCircleWarning,
    iconoDespues: MessageCircleMore,
  },
  {
    antes: "Sistemas que no se hablan entre sí",
    despues: "Ventas, atención al cliente y finanzas conectadas",
    iconoAntes: Unplug,
    iconoDespues: Cable,
  },
];

export default function SolucionesSection() {
  return (
    <section id="soluciones" className="bg-background py-20 lg:py-28">
      <div className="container-content">
        <MotionSection className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Qué solucionamos</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
            De lo que hoy te quita horas, a algo que funciona solo.
          </h2>
        </MotionSection>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {SOLUCIONES.map((s, i) => {
            const Antes = s.iconoAntes;
            const Despues = s.iconoDespues;
            return (
              <MotionSection key={s.antes} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-muted bg-white p-3.5 sm:p-5 flex flex-col gap-3 sm:gap-4 hover:border-primary/40 hover:shadow-card transition-all">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-muted/60 text-muted-foreground flex items-center justify-center">
                      <Antes className="w-5 h-5" aria-hidden />
                    </span>
                    <ArrowRight className="w-4 h-4 text-primary/50" aria-hidden />
                    <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
                      <Despues className="w-5 h-5" aria-hidden />
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs sm:text-sm text-muted-foreground font-body line-through decoration-muted-foreground/40">
                      {s.antes}
                    </p>
                    <p className="text-[15px] sm:text-lg font-heading font-bold text-foreground leading-snug">{s.despues}</p>
                  </div>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
