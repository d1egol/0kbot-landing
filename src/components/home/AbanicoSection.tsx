import {
  TrendingUp,
  BarChart3,
  ScanEye,
  ClipboardCheck,
  Bot,
  Boxes,
  Sigma,
  Layers,
} from "lucide-react";

/**
 * Abanico de soluciones (notas de Diego, 3-dic-2026): lo que se puede combinar
 * en un proyecto. Cada proyecto se evalúa en particular.
 */
const CAPACIDADES = [
  { icon: TrendingUp, titulo: "Entender tu demanda", texto: "Pronósticos de ventas, cosecha o atención para planificar con tiempo." },
  { icon: BarChart3, titulo: "Análisis de datos", texto: "Tus números ordenados en tableros que cualquiera entiende." },
  { icon: ScanEye, titulo: "Video analítica", texto: "Cámaras que cuentan, miden y avisan: personas, camiones o productos." },
  { icon: ClipboardCheck, titulo: "Digitalización de procesos", texto: "Del papel y la planilla a flujos digitales con registro de todo." },
  { icon: Bot, titulo: "Agentes que hacen tareas", texto: "Asistentes de IA que responden, registran y gestionan, con tu visto bueno." },
  { icon: Boxes, titulo: "Simulación", texto: "Prueba un cambio en tu operación antes de hacerlo." },
  { icon: Sigma, titulo: "Optimización", texto: "Turnos, rutas, producción e inventario al menor costo." },
  { icon: Layers, titulo: "Mejora de procesos Lean", texto: "Sacamos pasos y esperas que sobran antes de automatizar." },
];

export default function AbanicoSection() {
  return (
    <details id="abanico" className="grupo">
      <summary>Qué podemos automatizar</summary>
      <div>
        {CAPACIDADES.map(({icon: Icon, titulo, texto}) => (
          <details key={titulo}>
            <summary><Icon size={21} aria-hidden />{titulo}</summary>
            <p>{texto}</p>
          </details>
        ))}
      </div>
    </details>
  );
}
