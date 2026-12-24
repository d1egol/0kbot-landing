import { ejemplo, objetivo, orientar, preguntas, type Sector } from "./madurez";

import { proponer, propuestaCaso, type Idea, type Tema } from "./ofertas";

type Detalle = { caso: number; datos: number | null; medicion: number | null; ia: number | null };
export type Estado =
  | { tipo: "inicio" | "mejora" | "apoyo" | "ideas" }
  | { tipo: "plan"; tema: Tema }
  | ({ tipo: "registro" | "medida" | "uso" | "resultado" } & Detalle);

export type Opcion = { texto: string; pista?: string; destino: Estado; agenda?: boolean };
type Pantalla = {
  titulo: string;
  opciones?: Opcion[];
  salida?: Opcion;
  pasos?: readonly Idea[];
  indicador?: string;
  destacado?: string;
  bajada?: string;
  reunion?: string;
  demo?: [string, string];
  digital?: string | null;
  ia?: string | null;
};

const plan = (tema: Tema): Estado => ({ tipo: "plan", tema });
const empieza: Opcion = { texto: "Aún no lo sé", destino: plan("explorar") };

export function pantalla(estado: Estado, sector?: Sector): Pantalla {
  switch (estado.tipo) {
    case "inicio":
      return {
        titulo: "¿Qué buscas hoy?",
        opciones: [
          { texto: "Estoy explorando", pista: "Ver tres ideas", destino: { tipo: "ideas" } },
          { texto: "Quiero mejorar un proceso", destino: { tipo: "mejora" } },
          { texto: "Busco asesoría para mi equipo", destino: { tipo: "apoyo" } },
          { texto: "Ya tengo un proyecto", pista: "Agendar 30 minutos sin costo", agenda: true, destino: plan("proyecto") },
        ],
      };
    case "mejora":
      return { titulo: "¿Qué te gustaría lograr?", opciones: [
        { texto: "Ahorrar tiempo", destino: plan("tiempo") },
        { texto: "Reducir errores", destino: plan("errores") },
        { texto: "Conectar datos de distintas áreas", destino: plan("datos") },
        { texto: "Ver ejemplos para mi rubro", destino: { tipo: "ideas" } },
      ], salida: empieza };
    case "apoyo":
      return { titulo: "¿En qué te ayudamos?", opciones: [
        { texto: "Elegir dónde usar IA", destino: plan("elegir") },
        { texto: "Capacitar al equipo", destino: plan("aprender") },
        { texto: "Revisar la IA que ya usamos", destino: plan("revisar") },
      ], salida: empieza };
    case "ideas": {
      const opciones: Opcion[] = sector ? sector.casos.map((caso, i) => ({
        texto: objetivo(caso), pista: ejemplo(caso),
        destino: { tipo: "registro", caso: i, datos: null, medicion: null, ia: null },
      })) : [
        { texto: "Automatizar una tarea", pista: "Evita copiar datos entre planillas.", destino: plan("tiempo") },
        { texto: "Revisar documentos", pista: "Detecta campos faltantes antes de avanzar.", destino: plan("errores") },
        { texto: "Apoyar al equipo con IA", pista: "Prueba una tarea con datos ficticios.", destino: plan("aprender") },
      ];
      return { titulo: "Tres ideas para explorar", opciones, salida: { texto: "No sé cuál elegir", destino: plan("explorar") } };
    }
    case "plan": return proponer(estado.tema, sector);
    case "resultado": {
      if (!sector) return proponer("explorar");
      const r = orientar(sector, estado.caso, estado.datos, estado.medicion, estado.ia);
      return {
        ...propuestaCaso(sector, r.caso, r.prioridades, estado.datos, estado.medicion, estado.ia),
        digital: r.digital, ia: r.ia,
      };
    }
    default: {
      const n = estado.tipo === "registro" ? 1 : estado.tipo === "medida" ? 2 : 3;
      return {
        titulo: preguntas[n].texto,
        opciones: preguntas[n].opciones.map((texto, i) => ({
          texto, destino: n === 1 ? { ...estado, datos: i, tipo: i === 0 ? "uso" : "medida" }
            : n === 2 ? { ...estado, medicion: i, tipo: "uso" }
            : { ...estado, ia: i, tipo: "resultado" },
        })),
        salida: { texto: "No lo sé · Ver propuesta", destino: { ...estado, tipo: "resultado" } },
      };
    }
  }
}
