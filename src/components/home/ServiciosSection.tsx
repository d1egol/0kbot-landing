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

export default function ServiciosSection() {
  return (
    <section id="servicios" className="bg-background py-20 lg:py-32">
      <div className="container-content">
        <MotionSection className="mb-10 max-w-3xl">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">
            Servicios a precio fijo
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Una escalera, no un menú.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            Puedes partir por cualquier escalón. Lo normal es partir por la radiografía o el diseño,
            y subir solo si los números lo justifican. Todos los precios son netos, más IVA.
          </p>
        </MotionSection>

        <MotionSection delay={0.05} className="mb-8">
          <p className="md:hidden text-xs text-muted-foreground font-body mb-3">Desliza para ver los 8 servicios →</p>
          <div className="rounded-xl border border-primary/30 bg-primary/5 px-5 py-4 text-sm font-body text-foreground">
            <strong>Lanzamiento:</strong> {CUPOS_LANZAMIENTO} cupos en total hasta el {FIN_LANZAMIENTO}, a precio
            de lanzamiento, a cambio de un testimonio escrito y permiso para contar el caso (con tu nombre o
            anónimo, tú eliges).
          </div>
        </MotionSection>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-3 md:pb-0">
          {SERVICIOS.map((s, idx) => {
            const Icon = ICONOS[s.slug] ?? Sigma;
            return (
            <MotionSection key={s.slug} delay={idx * 0.04} className="min-w-[82%] sm:min-w-[60%] md:min-w-0 snap-start">
              <article
                id={`servicio-${s.slug}`}
                className={`h-full flex flex-col rounded-xl border bg-white p-5 space-y-3 ${
                  s.destacado ? "border-primary/50 shadow-card" : "border-muted"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${
                      s.destacado ? "bg-primary text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden />
                  </span>
                  <p className="text-[11px] font-mono font-semibold text-primary uppercase tracking-widest">{s.paso}</p>
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground leading-snug">{s.nombre}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed flex-1">{s.queTeLlevas}</p>
                <div className="pt-3 border-t border-muted space-y-1 font-body">
                  <p className="text-xs text-muted-foreground">{s.plazo}</p>
                  {s.lanzamiento ? (
                    <p className="text-sm text-foreground">
                      <span className="font-semibold text-primary">{s.lanzamiento}</span>{" "}
                      <span className="text-xs text-muted-foreground">lanzamiento</span>
                      <span className="text-xs text-muted-foreground"> · lista {s.lista}</span>
                    </p>
                  ) : (
                    <p className="text-sm font-semibold text-primary">{s.lista}</p>
                  )}
                </div>
              </article>
            </MotionSection>
            );
          })}
        </div>

        <MotionSection delay={0.1} className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 justify-between border-t border-muted pt-8">
          <p className="text-sm text-muted-foreground font-body max-w-2xl">
            También: <strong className="text-foreground">mentoría 1:1 en IA</strong> para jefaturas (12 UF, 3 sesiones)
            y directivos (25 UF, 4 sesiones). Licencias y hosting de terceros los paga el cliente.
          </p>
          <OpenModalButton
            location="servicios"
            className="inline-flex items-center justify-center px-5 py-3 bg-primary text-primary-foreground rounded-md font-semibold font-body text-sm hover:bg-primary/90 transition-colors shrink-0"
          >
            Conversemos 30 minutos →
          </OpenModalButton>
        </MotionSection>
      </div>
    </section>
  );
}
