import MotionSection from "@/components/ui/MotionSection";
import OpenModalButton from "@/components/ui/OpenModalButton";
import { CUPOS_LANZAMIENTO, FIN_LANZAMIENTO, SERVICIOS } from "@/lib/servicios";
import {
  ScanSearch,
  PenTool,
  MessageCircle,
  Workflow,
  BarChart3,
  Sigma,
  Boxes,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

const ICONOS: Record<string, LucideIcon> = {
  radiografia: ScanSearch,
  "diseno-a-medida": PenTool,
  "bot-whatsapp": MessageCircle,
  automatizacion: Workflow,
  tablero: BarChart3,
  optimizacion: Sigma,
  "gemelo-de-proceso": Boxes,
  "planificador-operado": RefreshCw,
};

/** Lista compacta: nombre, una línea simple y precio. El detalle va en la propuesta. */
export default function ServiciosSection() {
  return (
    <section id="servicios" className="bg-background py-20 lg:py-28">
      <div className="container-content">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-14">
          <MotionSection className="space-y-5 lg:sticky lg:top-28 self-start">
            <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">Servicios</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
              Precios claros, desde el primer paso.
            </h2>
            <p className="text-base text-muted-foreground font-body leading-relaxed">
              Puedes partir chico y crecer cuando los números lo justifiquen. Valores netos, más IVA.
            </p>
            <p className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-body text-foreground">
              <strong>Lanzamiento:</strong> {CUPOS_LANZAMIENTO} cupos hasta el {FIN_LANZAMIENTO}, con precio
              especial a cambio de contar tu caso.
            </p>
            <OpenModalButton
              location="servicios"
              className="inline-flex items-center justify-center px-5 py-3 bg-primary text-primary-foreground rounded-md font-semibold font-body text-sm hover:bg-primary/90 transition-colors"
            >
              Conversemos 30 minutos →
            </OpenModalButton>
          </MotionSection>

          <MotionSection delay={0.05}>
            <ul className="divide-y divide-muted rounded-2xl border border-muted bg-white">
              {SERVICIOS.map((s) => {
                const Icon = ICONOS[s.slug] ?? Sigma;
                return (
                  <li key={s.slug} id={`servicio-${s.slug}`} className="flex items-center gap-4 p-4 sm:p-5">
                    <span
                      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${
                        s.destacado ? "bg-primary text-white" : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-foreground leading-snug">{s.nombre}</p>
                      <p className="text-sm text-muted-foreground font-body">{s.corto}</p>
                    </div>
                    <div className="text-right shrink-0 font-body">
                      {s.lanzamiento ? (
                        <>
                          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">desde</p>
                          <p className="font-semibold text-primary whitespace-nowrap">{s.lanzamiento}</p>
                          <p className="text-[11px] text-muted-foreground line-through whitespace-nowrap">{s.lista}</p>
                        </>
                      ) : (
                        <p className="font-semibold text-primary whitespace-nowrap">{s.lista}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
