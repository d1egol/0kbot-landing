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
    <details id="confianza" className="grupo">
      <summary>Cómo protegemos tus datos</summary>
      <div>
        {COMPROMISOS.map(({icon: Icon, titulo, texto}) => (
          <details key={titulo}>
            <summary><Icon size={21} aria-hidden />{titulo}</summary><p>{texto}</p>
          </details>
        ))}
        <details>
          <summary>Herramientas que conectamos</summary>
          <p>{HERRAMIENTAS.join(" · ")}</p>
        </details>
        <details>
          <summary>Modelos de IA</summary>
          <p>Elegimos el modelo según la tarea y tus datos. Si son sensibles, la IA corre en equipos locales, sin salir de tu empresa.</p>
          <p>{MODELOS.map(m => m.nombre + " (" + m.de + ")").join(" · ")}</p>
        </details>
      </div>
    </details>
  );
}
