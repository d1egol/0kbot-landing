import { FileSpreadsheet, MessageCircle, Mail, Database, FileText, ShieldCheck, History, CheckCheck } from "lucide-react";

/**
 * Hero: «sistema vivo». Las fuentes dispersas fluyen a una base consolidada,
 * que alimenta un tablero y una malla de turnos optimizada. Ilustración en
 * HTML + SVG (sin imágenes), diseñada a 560×470 px; en teléfonos se reduce con
 * `zoom` para conservar la composición. Animaciones en globals.css (sis-*),
 * apagadas con prefers-reduced-motion.
 */

const FUENTES = [
  { icon: FileSpreadsheet, texto: "Excel", y: 12 },
  { icon: MessageCircle, texto: "WhatsApp", y: 31 },
  { icon: Mail, texto: "Correos", y: 50 },
  { icon: Database, texto: "ERP", y: 69 },
  { icon: FileText, texto: "PDFs", y: 88 },
];

const BARRAS = [44, 47, 53, 65, 88, 100, 71];
const DIAS = ["L", "M", "M", "J", "V", "S", "D"];
// Malla óptima del ejemplo (personas por turno): mañana, tarde, noche.
const MALLA = [
  [3, 3, 4, 4, 5, 6, 5],
  [4, 5, 5, 5, 7, 8, 6],
  [1, 2, 2, 3, 3, 3, 1],
];

export default function HeroSistema() {
  return (
    <div className="hero-fade hero-fade-3 flex justify-center lg:justify-end">
      <div
        className="relative w-[560px] h-[470px] shrink-0 max-[440px]:[zoom:0.6] min-[441px]:max-sm:[zoom:0.7] lg:[zoom:0.82]"
        role="img"
        aria-label="Ilustración: Excel, WhatsApp, correos, ERP y PDFs se integran en una base de datos consolidada que alimenta un tablero de operación y una malla de turnos optimizada"
      >
        {/* Fondo con resplandor */}
        <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent blur-2xl" aria-hidden />

        {/* Conexiones animadas (coordenadas en % del contenedor) */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
          {FUENTES.map((f) => (
            <path
              key={f.texto}
              d={`M24 ${f.y} C 31 ${f.y}, 30 50, 36 50`}
              fill="none"
              stroke="#1E40AF"
              strokeOpacity={0.45}
              strokeWidth={1.6}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
              className="sis-flujo"
            />
          ))}
          {["M62 44 C 66 44, 66 24, 70 24", "M62 56 C 66 56, 66 76, 70 76"].map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="#1E40AF"
              strokeWidth={2}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
              className="sis-flujo"
            />
          ))}
        </svg>

        {/* Fuentes dispersas */}
        {FUENTES.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.texto}
              className="absolute left-0 w-[24%] h-[10%] -translate-y-1/2 flex items-center gap-1.5 rounded-lg border border-[#E5E2DB] bg-white px-2 shadow-sm"
              style={{ top: `${f.y}%` }}
            >
              <Icon className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
              <span className="text-[11px] font-medium text-foreground font-body truncate">{f.texto}</span>
            </div>
          );
        })}

        {/* Base consolidada */}
        <div className="sis-pulso absolute left-[36%] top-[30%] w-[26%] h-[40%] rounded-2xl bg-primary text-white p-3 flex flex-col justify-center shadow-xl">
          <p className="text-[9px] font-mono uppercase tracking-widest text-accent-glow">La base</p>
          <p className="font-heading font-bold text-[15px] leading-tight mt-0.5">Datos consolidados</p>
          <ul className="mt-2 space-y-1 text-[10px] font-body text-white/85">
            <li className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-accent-glow" aria-hidden />Permisos</li>
            <li className="flex items-center gap-1"><History className="w-3 h-3 text-accent-glow" aria-hidden />Trazabilidad</li>
            <li className="flex items-center gap-1"><CheckCheck className="w-3 h-3 text-accent-glow" aria-hidden />Reglas verificadas</li>
          </ul>
        </div>

        {/* Fórmula bajo la base */}
        <div className="sis-flotar absolute left-[31%] top-[76%] w-[36%] rounded-lg bg-foreground text-white/90 px-3 py-2 font-mono text-[10px] leading-relaxed shadow-lg">
          <span className="text-accent-glow">min</span> Σ costo · x<br />
          <span className="text-accent-glow">s.a.</span> cobertura ≥ demanda
        </div>

        {/* Tablero de operación */}
        <div className="absolute right-0 top-[1%] w-[30%] h-[46%] rounded-xl border border-[#E5E2DB] bg-white shadow-xl p-2.5 flex flex-col">
          <p className="text-[10px] font-semibold text-foreground font-body">Tablero de operación</p>
          <div className="grid grid-cols-2 gap-1 mt-1.5">
            <div className="rounded bg-primary/5 px-1.5 py-1">
              <p className="text-[8px] text-muted-foreground font-body uppercase">Cobertura</p>
              <p className="text-[13px] font-heading font-bold text-primary leading-none">100 %</p>
            </div>
            <div className="rounded bg-primary/5 px-1.5 py-1">
              <p className="text-[8px] text-muted-foreground font-body uppercase">Costo</p>
              <p className="text-[13px] font-heading font-bold text-primary leading-none">−35 %</p>
            </div>
          </div>
          <div className="flex-1 flex items-end gap-1 mt-2">
            {BARRAS.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                <div
                  className="sis-barra w-full rounded-t bg-primary"
                  style={{ height: `${h}%`, animationDelay: `${0.4 + i * 0.08}s`, opacity: 0.55 + (h / 100) * 0.45 }}
                />
                <span className="text-[7px] text-muted-foreground font-body">{DIAS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Malla de turnos optimizada */}
        <div className="absolute right-0 top-[53%] w-[30%] h-[46%] rounded-xl border border-[#E5E2DB] bg-white shadow-xl p-2.5 flex flex-col">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold text-foreground font-body">Malla de turnos</p>
            <span className="text-[8px] font-mono text-primary bg-primary/10 rounded px-1">óptima ✓</span>
          </div>
          <div className="grid grid-cols-[auto_repeat(7,1fr)] gap-0.5 mt-2 flex-1 content-center items-center">
            {["", ...DIAS].map((d, i) => (
              <span key={`h-${i}`} className="text-[7px] text-center text-muted-foreground font-body">{d}</span>
            ))}
            {MALLA.flatMap((fila, f) => [
              <span key={`t-${f}`} className="text-[7px] text-muted-foreground font-body pr-0.5">{["Mañ", "Tar", "Noc"][f]}</span>,
              ...fila.map((n, d) => (
                <div
                  key={`${f}-${d}`}
                  className="sis-celda aspect-square rounded-[3px] flex items-center justify-center text-[8px] font-mono text-white"
                  style={{
                    backgroundColor: `rgba(30, 64, 175, ${0.35 + (n / 8) * 0.65})`,
                    animationDelay: `${0.9 + (f * 7 + d) * 0.04}s`,
                  }}
                >
                  {n}
                </div>
              )),
            ])}
          </div>
          <p className="text-[9px] text-foreground font-body mt-1.5"><strong>17 personas</strong> · 40 h/semana · 2 libres seguidos</p>
          <p className="text-[8px] text-muted-foreground font-body">Resuelto con HiGHS · ejemplo</p>
        </div>
      </div>
    </div>
  );
}
