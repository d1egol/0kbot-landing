/**
 * Tarjeta del hero: cómo se plantea una decisión operativa como modelo.
 * Server component, sin animaciones ni cifras: muestra el método, no un caso.
 */
const FILAS = [
  { etiqueta: "Qué se decide", texto: "Cuántas personas van a cada turno y qué días libres tiene cada una" },
  { etiqueta: "Qué se busca", texto: "El menor costo semanal" },
  { etiqueta: "Qué no se puede violar", texto: "La demanda mínima de cada turno, 2 días libres seguidos, tope de 42 horas" },
];

export default function HeroModelo() {
  return (
    <div className="lg:col-span-2 hero-fade hero-fade-3">
      <div className="rounded-2xl border border-[#E5E2DB] bg-white shadow-card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-muted">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
            Una decisión, bien planteada
          </p>
          <span className="text-[10px] font-mono text-muted-foreground">ejemplo: turnos</span>
        </div>
        <dl className="px-5 py-4 space-y-3">
          {FILAS.map((f) => (
            <div key={f.etiqueta}>
              <dt className="text-[11px] uppercase tracking-wide text-muted-foreground font-body">{f.etiqueta}</dt>
              <dd className="text-sm text-foreground font-body leading-snug">{f.texto}</dd>
            </div>
          ))}
        </dl>
        <pre className="mx-5 mb-4 rounded-lg bg-foreground text-white/90 text-[11px] leading-relaxed font-mono p-3 overflow-x-auto">
{`min  Σ costo · x
s.a. cobertura ≥ demanda
     x ∈ ℕ`}
        </pre>
        <div className="px-5 py-3 bg-primary/5 border-t border-primary/10 text-xs text-foreground font-body leading-relaxed">
          <strong>La IA redacta y explica. La matemática decide. El código verifica.</strong> Tú apruebas.
        </div>
      </div>
    </div>
  );
}
