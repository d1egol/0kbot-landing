/**
 * Franja de confianza bajo el hero: hechos verificables de quien hace el
 * trabajo (0kbot está partiendo y no muestra logos de clientes).
 */
const HECHOS = [
  "Ingeniería Civil Industrial",
  "Diplomado Big Data y Data Science · PUC",
  "Lean Six Sigma Green Belt",
  "Puertos y EDI",
  "Acuicultura",
  "Minería",
  "Agroexportación",
  "Power Platform y Copilot Studio",
];

export default function CredencialesStrip() {
  return (
    <section aria-label="Formación y experiencia" className="border-y border-muted bg-card">
      <div className="container-content py-5">
        <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground text-center mb-3">
          Quién hace el trabajo
        </p>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-body text-foreground/80">
          {HECHOS.map((h) => (
            <li key={h} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
