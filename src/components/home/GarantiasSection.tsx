import MotionSection from "@/components/ui/MotionSection";
import { FileLock2, Building2, BrainCircuit, KeyRound } from "lucide-react";

/**
 * Confianza sin exponer al fundador (auditoría R3, Gemini y Grok): con qué
 * herramientas trabajamos y qué compromisos tomamos con los datos.
 */
const HERRAMIENTAS = [
  "Excel",
  "Microsoft 365",
  "Google Workspace",
  "Power BI",
  "WhatsApp",
  "SAP",
  "Softland",
  "Defontana",
  "Sistemas propios",
];

const COMPROMISOS = [
  { icon: FileLock2, titulo: "Confidencialidad por contrato", texto: "Firmamos antes de ver un solo dato." },
  { icon: Building2, titulo: "En tus propias herramientas", texto: "Trabajamos dentro de tus cuentas y sistemas." },
  { icon: BrainCircuit, titulo: "Tus datos no entrenan IA", texto: "Nada de lo tuyo alimenta modelos de terceros." },
  { icon: KeyRound, titulo: "Todo queda a tu nombre", texto: "El diseño, el código y los datos son tuyos." },
];

export default function GarantiasSection() {
  return (
    <section id="confianza" aria-label="Herramientas y compromisos" className="bg-card border-y border-muted py-16 lg:py-20">
      <div className="container-content space-y-10">
        <MotionSection className="text-center">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-4">
            Trabajamos sobre lo que ya usas
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {HERRAMIENTAS.map((h) => (
              <li key={h} className="rounded-full border border-muted bg-white px-3.5 py-1.5 text-sm font-body text-foreground/80">
                {h}
              </li>
            ))}
          </ul>
        </MotionSection>

        <MotionSection delay={0.05}>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {COMPROMISOS.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.titulo} className="rounded-2xl bg-white border border-muted p-4 sm:p-5">
                  <Icon className="w-6 h-6 text-primary mb-3" aria-hidden />
                  <p className="font-heading font-bold text-foreground leading-snug mb-1">{c.titulo}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-body">{c.texto}</p>
                </li>
              );
            })}
          </ul>
        </MotionSection>
      </div>
    </section>
  );
}
