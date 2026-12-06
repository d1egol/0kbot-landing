import MotionSection from "@/components/ui/MotionSection";
import OpenModalButton from "@/components/ui/OpenModalButton";
import {
  CUPOS_DIAGNOSTICO_DICIEMBRE,
  CUPOS_LANZAMIENTO,
  FIN_LANZAMIENTO,
  PUERTAS_PORTADA,
} from "@/lib/servicios";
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

/** Lista compacta ordenada de menor a mayor compromiso. Cada ítem expone su ancla #servicio-<slug>. */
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
              Cada proyecto se evalúa en particular y se cierra con precio fijo. Valores netos, más IVA,
              facturados por 0KBOT CONSULTING SPA.
            </p>
            <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3.5 text-sm font-body text-foreground space-y-1.5">
              <p>
                <strong>Precio de lanzamiento:</strong> {CUPOS_DIAGNOSTICO_DICIEMBRE} cupos de diagnóstico en
                diciembre (dentro de {CUPOS_LANZAMIENTO} cupos totales hasta el {FIN_LANZAMIENTO}).
              </p>
              <p className="text-xs text-muted-foreground">
                El diagnóstico es 100 % descontable si avanzas dentro de 30 días y tiene garantía de devolución del
                anticipo si falta algún entregable comprometido. El caso puede quedar confidencial.
              </p>
            </div>
            <OpenModalButton
              location="servicios"
              className="inline-flex items-center justify-center px-5 py-3 bg-primary text-primary-foreground rounded-md font-semibold font-body text-sm hover:bg-primary/90 transition-colors"
            >
              Conversemos 30 minutos →
            </OpenModalButton>
          </MotionSection>

          <MotionSection delay={0.05}>
            <ul className="divide-y divide-muted rounded-2xl border border-muted bg-white">
              {PUERTAS_PORTADA.map((s, i) => {
                const Icon = ICONOS[s.icono] ?? Sigma;
                return (
                  <li
                    key={s.slug}
                    id={`servicio-${s.slug}`}
                    className={`p-4 sm:p-5 scroll-mt-24 ${i === 0 ? "bg-primary/[0.025]" : ""}`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center mt-0.5 ${
                          i === 0 ? "bg-primary text-white" : "bg-primary/10 text-primary"
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden />
                      </span>
                      <div className="flex-1 min-w-0">
                        {s.badge && (
                          <span className="inline-block mb-1.5 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-semibold font-body">
                            {s.badge}
                          </span>
                        )}
                        <p className="font-heading font-bold text-foreground leading-snug">{s.nombre}</p>
                        <p className="text-sm text-muted-foreground font-body mt-0.5">{s.corto}</p>
                        <details className="mt-2 group">
                          <summary className="cursor-pointer text-xs font-medium text-primary hover:underline list-none inline-flex items-center gap-1 font-body">
                            <span className="group-open:hidden">Ver qué incluye →</span>
                            <span className="hidden group-open:inline">Ocultar detalle</span>
                          </summary>
                          <p className="mt-1.5 text-xs text-muted-foreground font-body leading-relaxed">
                            {s.detalle}
                          </p>
                        </details>
                      </div>
                      <div className="text-right shrink-0 font-body">
                        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          {s.precioFijo ? "precio fijo" : "desde"}
                        </p>
                        <p className="font-semibold text-primary whitespace-nowrap">
                          {s.precioFijo ? `${s.desde} + IVA` : s.desde}
                        </p>
                        <p className="text-[11px] text-muted-foreground whitespace-nowrap">{s.plazo}</p>
                      </div>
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
