export const procesos = [
  { nombre: "Un proceso de mi empresa", ejemplo: "Elige una tarea repetida y piensa en la última vez que alguien la terminó.",
    medida: "Minutos de trabajo y correcciones por caso", recurso: "/servicios/levantamiento-de-procesos", enlace: "Cómo levantar un proceso" },
  { nombre: "Pedidos e inventario", ejemplo: "Piensa en el recorrido desde que entra un pedido hasta que confirmas el stock disponible.",
    medida: "Pedidos corregidos por falta de stock y minutos por confirmación", recurso: "/industria/logistica#inventario", enlace: "Probar el cálculo de inventario" },
  { nombre: "Turnos y dotación", ejemplo: "Piensa en cómo armas el turno semanal y qué haces cuando hay una ausencia.",
    medida: "Horas de planificación y turnos que quedan sin cubrir", recurso: "/demos/turnos", enlace: "Probar la planificación de turnos" },
  { nombre: "Cadena de frío", ejemplo: "Sigue un lote desde que entra a la cámara hasta que se autoriza su despacho.",
    medida: "Minutos de espera por lote y desvíos que quedan sin revisar", recurso: "/demos/cadena-de-frio", enlace: "Simular un despacho refrigerado" },
  { nombre: "Consultas y reservas", ejemplo: "Piensa en una consulta que termina en una reserva, un cambio de hora o una derivación.",
    medida: "Tiempo de respuesta y reservas que requieren corrección", recurso: "/demos/whatsapp", enlace: "Probar la atención de consultas" },
] as const;

export const bloques = ["Proceso", "Datos", "Equipo", "Tecnología"] as const;

// Cada pregunta define la acción concreta que se recomienda si queda pendiente.
export const preguntas = [
  { id: "pasos", texto: "¿Está escrito cómo empieza y termina el proceso?", accion: "Dibuja los pasos de un caso reciente, desde la solicitud hasta la entrega." },
  { id: "criterio", texto: "¿Dos personas resolverían de la misma forma un caso habitual?", accion: "Compara dos casos con el equipo y acuerden una regla para resolver las diferencias." },
  { id: "medicion", texto: "¿Sabes cuánto demora y con qué frecuencia hay que corregirlo?", accion: "Registra las demoras y correcciones de los próximos diez casos para poder comparar." },
  { id: "fuente", texto: "¿El equipo sabe qué registro consultar si dos fuentes se contradicen?", accion: "Elige con el equipo qué registro manda cuando la planilla y el sistema discrepan." },
  { id: "formato", texto: "¿Los datos necesarios siguen el mismo formato en todos los registros?", accion: "Define los campos obligatorios y prueba que un mismo registro se reconozca en ambos sistemas." },
  { id: "muestra", texto: "¿Tienes ejemplos recientes de casos normales y excepciones para probar?", accion: "Prepara ejemplos sin datos personales e incluye al menos un caso que haya necesitado corrección." },
  { id: "responsable", texto: "¿Hay una persona responsable de revisar errores y detener el flujo?", accion: "Asigna a alguien que pueda detener el flujo y define cómo volver a la operación manual." },
  { id: "objetivo", texto: "¿El equipo acordó qué resultado quiere mejorar?", accion: "Elijan un indicador concreto y acuerden cuánto tendría que mejorar para que valga la pena." },
  { id: "tiempo", texto: "¿Quien hace la tarea tiene tiempo asignado para probar cambios?", accion: "Reserva una sesión con quien hace la tarea y otra para revisar lo que falló." },
  { id: "acceso", texto: "¿Puedes obtener los datos con permiso mediante una integración o una exportación?", accion: "Comprueba los permisos y prueba una exportación de muestra antes de contratar una integración." },
  { id: "pruebas", texto: "¿Puedes ensayar cambios sin alterar pedidos, pagos o registros reales?", accion: "Separa un entorno de prueba con datos ficticios y bloquea los envíos y cambios reales." },
  { id: "mantener", texto: "¿Está definido quién mantendrá la solución y con qué presupuesto?", accion: "Estima los costos de licencia, soporte y ajustes, y acuerda quién los asume." },
] as const;

export type Respuesta = "Sí" | "No" | "Por revisar";
export type Respuestas = Partial<Record<typeof preguntas[number]["id"], Respuesta>>;
const criticas: string[] = ["responsable", "acceso", "pruebas", "fuente", "pasos", "medicion"];
const accionesPiloto = [
  "Acota la prueba a una tarea y acuerda cómo medir si mejora.",
  "Ejecuta en paralelo con casos de muestra y compara el resultado con el método actual.",
  "Revisa las excepciones con el equipo antes de decidir si amplían la prueba.",
];

export function evaluar(respuestas: Respuestas) {
  const pendientes = preguntas.filter(p => !respuestas[p.id]);
  const afirmativas = preguntas.filter(p => respuestas[p.id] === "Sí").length;
  const dudas = preguntas.filter(p => respuestas[p.id] === "Por revisar").length;
  if (pendientes.length) return null;

  const prioridad = (id: string) => criticas.includes(id) ? criticas.indexOf(id) : criticas.length;
  const brechas = preguntas.filter(p => respuestas[p.id] !== "Sí")
    .sort((a, b) => prioridad(a.id) - prioridad(b.id));
  const clave = brechas.find(p => criticas.includes(p.id));
  const nivel = afirmativas < 4 ? "mapear" : afirmativas < 7 ? "ordenar"
    : afirmativas < 10 || clave ? "preparar" : "piloto";
  const titulo = {
    mapear: "Parte por entender el proceso",
    ordenar: "Acuerda una forma de trabajar",
    preparar: "Resuelve las brechas antes del piloto",
    piloto: "Puedes diseñar una prueba acotada",
  }[nivel];
  const motivo = clave
    ? "Hay una condición clave por resolver. " + clave.texto + " Marcaste «" + respuestas[clave.id] + "»."
    : nivel === "piloto"
      ? "Tienes las bases para comparar una prueba con tu operación actual. Revisa los resultados antes de invertir."
      : "Hay varias respuestas pendientes de confirmar o mejorar. Elige una sola tarea para empezar.";
  const tareas = brechas.map(p => p.accion);
  const acciones = [...tareas, ...accionesPiloto].slice(0, 3);
  return { afirmativas, dudas, nivel, titulo, motivo, acciones };
}
