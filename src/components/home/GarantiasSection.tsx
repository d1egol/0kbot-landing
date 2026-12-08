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

// Modelos de IA con los que trabajamos (Diego, 3-dic-2026: mostrar amplitud).
// Solo nombres, sin logos: no somos socios oficiales de ninguno.
const MODELOS = [
  { nombre: "Claude", de: "Anthropic" },
  { nombre: "ChatGPT", de: "OpenAI" },
  { nombre: "Gemini", de: "Google" },
  { nombre: "Grok", de: "xAI" },
  { nombre: "Microsoft Copilot", de: "Microsoft" },
  { nombre: "Modelos locales", de: "Ollama, en tus equipos" },
];

const COMPROMISOS = [
  { icon: FileLock2, titulo: "Confidencialidad por contrato", texto: "Firmamos antes de ver un solo dato." },
  { icon: Building2, titulo: "En tus propias herramientas", texto: "Trabajamos dentro de tus cuentas y sistemas." },
  {
    icon: BrainCircuit,
    titulo: "Tus datos no entrenan modelos",
    texto: "Con datos de clientes usamos solo servicios que no entrenan con ellos; lo sensible se anonimiza o se procesa en equipos locales.",
  },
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

        <MotionSection delay={0.03} className="text-center">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-2">
            Con los mejores modelos de IA
          </p>
          <p className="text-sm text-muted-foreground font-body mb-4 max-w-xl mx-auto">
            No dependemos de uno solo: elegimos el modelo según la tarea y tus datos. Si son sensibles, la IA
            corre en equipos locales, sin salir de tu empresa.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            {MODELOS.map((m) => (
              <li key={m.nombre} className="rounded-xl border border-muted bg-white px-3 py-3">
                <p className="font-heading font-bold text-foreground leading-tight">{m.nombre}</p>
                <p className="text-[11px] text-muted-foreground font-body">{m.de}</p>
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
