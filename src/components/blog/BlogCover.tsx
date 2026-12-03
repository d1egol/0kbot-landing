import {
  Workflow,
  Sparkles,
  GitBranch,
  LineChart,
  Compass,
  FlaskConical,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

/**
 * Portada generada para posts sin `coverImage`: fondo navy de marca, patrón que
 * varía por slug, ícono de la categoría y hasta dos etiquetas del post.
 * Sin imágenes externas: liviana, nítida en cualquier tamaño y coherente con
 * la marca.
 */

const ICONO_CATEGORIA: Record<string, LucideIcon> = {
  "Automatización": Workflow,
  "IA para Pymes": Sparkles,
  "Mejora de Procesos": GitBranch,
  "Casos y Resultados": LineChart,
  "Metodología": Compass,
  "AI Research": FlaskConical,
};

function hash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i++) h = (h * 31 + texto.charCodeAt(i)) >>> 0;
  return h;
}

function Patron({ variante, id }: { variante: number; id: string }) {
  if (variante === 0) {
    // Grilla de puntos
    return (
      <svg className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <pattern id={`bc-p-${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="white" fillOpacity="0.18" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#bc-p-${id})`} />
      </svg>
    );
  }
  if (variante === 1) {
    // Diagonales
    return (
      <svg className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <pattern id={`bc-d-${id}`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="22" stroke="white" strokeOpacity="0.1" strokeWidth="6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#bc-d-${id})`} />
      </svg>
    );
  }
  if (variante === 3) {
    // Arcos concéntricos (flujo)
    return (
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke="white" strokeOpacity="0.16" strokeWidth="1.4">
          {[40, 75, 110, 145, 180, 215].map((r) => (
            <circle key={r} cx="360" cy="170" r={r} />
          ))}
        </g>
      </svg>
    );
  }
  // Nodos conectados (red de datos)
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g stroke="white" strokeOpacity="0.18" strokeWidth="1.2" fill="none">
        <path d="M20 140 L90 70 L170 110 L250 40 L330 90 L390 30" />
        <path d="M40 30 L90 70 L120 160 M250 40 L280 150 L330 90" />
      </g>
      <g fill="white" fillOpacity="0.35">
        {[[20, 140], [90, 70], [170, 110], [250, 40], [330, 90], [390, 30], [40, 30], [120, 160], [280, 150]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />
        ))}
      </g>
    </svg>
  );
}

export function BlogCover({
  slug,
  category,
  tags,
  grande = false,
}: {
  slug: string;
  category: string;
  tags: string[];
  grande?: boolean;
}) {
  const h = hash(slug);
  const variante = (h >>> 4) % 4;
  const Icon = ICONO_CATEGORIA[category] ?? BookOpen;
  // Posición del resplandor, distinta por post
  const brilloX = 15 + (h % 70);
  const brilloY = 10 + ((h >> 3) % 60);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1E3A8A] via-primary to-[#1D4ED8]">
      <div
        className="absolute w-64 h-64 rounded-full bg-accent-glow/30 blur-3xl"
        style={{ left: `${brilloX}%`, top: `${brilloY}%`, transform: "translate(-50%, -50%)" }}
        aria-hidden
      />
      <Patron variante={variante} id={slug} />
      <div className="relative h-full flex flex-col justify-between p-5">
        <span
          className={`inline-flex items-center justify-center rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm text-white ${
            grande ? "w-16 h-16" : "w-12 h-12"
          }`}
        >
          <Icon className={grande ? "w-8 h-8" : "w-6 h-6"} aria-hidden />
        </span>
        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono uppercase tracking-wide text-white/85 bg-white/10 border border-white/15 rounded px-2 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
