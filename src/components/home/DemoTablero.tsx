import { DIAS } from "@/lib/demos/turnos";

/**
 * Imagen tipo tablero del resultado de la demo (escenario «Local de comida»).
 * Cifras tomadas de la demo con HiGHS: óptimo 17 personas (costo 1.790) frente
 * a 26 de la regla de planilla (2.750). Si cambian ESCENARIOS o COSTOS_DEMO,
 * actualizar estos números (la prueba de turnos los fija).
 */
const DEMANDA = [8, 8, 9, 11, 15, 17, 12]; // mínimo pedido por día (3 turnos)
const PLAN = [8, 10, 11, 12, 15, 17, 12]; // personas en turno según el óptimo
const MAX = 18;

export default function DemoTablero() {
  return (
    <figure className="rounded-xl bg-white shadow-2xl overflow-hidden text-foreground">
      <div className="flex items-center justify-between px-5 py-3 border-b border-muted">
        <p className="font-heading font-bold text-sm">Plan semanal · Local de comida</p>
        <span className="text-[10px] font-mono uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded">
          ejemplo
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 px-5 pt-4">
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-body">Plan óptimo</p>
          <p className="font-heading text-2xl font-bold text-primary leading-tight">17</p>
          <p className="text-[11px] text-muted-foreground font-body">personas</p>
        </div>
        <div className="rounded-lg border border-muted p-3">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-body">Planilla</p>
          <p className="font-heading text-2xl font-bold leading-tight">26</p>
          <p className="text-[11px] text-muted-foreground font-body">personas</p>
        </div>
        <div className="rounded-lg border border-muted p-3">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-body">Costo</p>
          <p className="font-heading text-2xl font-bold leading-tight">−35 %</p>
          <p className="text-[11px] text-muted-foreground font-body">misma cobertura</p>
        </div>
      </div>

      <div className="px-5 pt-5">
        <div className="flex items-end gap-2 h-32" role="img" aria-label="Demanda mínima y personas en turno por día">
          {DIAS.map((dia, i) => (
            <div key={dia} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center gap-0.5 h-28">
                <div className="w-1/2 rounded-t bg-primary/20" style={{ height: `${(DEMANDA[i] / MAX) * 100}%` }} />
                <div className="w-1/2 rounded-t bg-primary" style={{ height: `${(PLAN[i] / MAX) * 100}%` }} />
              </div>
              <span className="text-[10px] text-muted-foreground font-body">{dia}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-4 text-[11px] font-body text-muted-foreground pt-2">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-primary/20" />Mínimo pedido</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-primary" />Personas en turno</span>
        </div>
      </div>

      <div className="mt-4 px-5 py-3 bg-background border-t border-muted flex items-center justify-between text-[11px] font-body text-muted-foreground">
        <span>Resuelto con HiGHS · datos sintéticos</span>
        <span className="text-primary font-medium">Cobertura 21/21 turnos ✓</span>
      </div>
    </figure>
  );
}
