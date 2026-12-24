import { sectores } from "./oportunidades";
import { rutaCaso } from "./rutas-oportunidad";

export type Sector = (typeof sectores)[number];
type Caso = Sector["casos"][number];

// El mismo caso conecta la pregunta, el primer paso y la ficha del catálogo.
// Cada entrada contiene el objetivo, el registro necesario y una prueba acotada.
const acciones: Record<string, [string, string, string]> = {
  "Camiones en fila": ["Reducir la espera de camiones", "Vincula cita, llegada y descarga por camión.", "Prueba horarios escalonados con las llegadas de un día punta."],
  "Carga extraviada": ["Localizar la carga más rápido", "Asocia cada pallet a su última ubicación confirmada.", "Reconstruye un retiro desde la última lectura del pallet."],
  "Errores de envío": ["Evitar despachos equivocados", "Relaciona cada pedido con su guía y su patente.", "Contrasta las guías con la carga antes de autorizar la salida."],
  "Lotes por vencer": ["Reducir pérdidas por vencimiento", "Une saldo, vencimiento y liberación de cada lote.", "Prueba despachar primero los lotes liberados que vencen antes."],
  "Desvíos térmicos": ["Detectar desvíos de temperatura", "Cruza el historial de cada cámara con las entradas y salidas de lotes.", "Reconstruye una alarma y verifica con Calidad qué lotes estaban dentro."],
  "Espera en destino": ["Evitar atrasos en destino", "Registra citas y esperas reales por destino.", "Simula una descarga tardía y compara el margen de dos rutas."],
  "Atrasos en ruta": ["Cumplir los horarios de entrega", "Vincula el GPS de cada viaje con sus citas.", "Repite una ruta con atraso y prueba otro orden de entregas."],
  "Guías y cobros": ["Facturar sin corregir guías", "Relaciona cada orden con su comprobante de recepción.", "Prueba la lectura automática con guías duplicadas o incompletas."],
  "Capacidad de flota": ["Reducir viajes vacíos", "Relaciona capacidad, carga y kilómetros por tramo.", "Combina dos recorridos y verifica si mantienes los horarios."],
  "Fruta en espera": ["Acortar la espera de la fruta", "Anota llegada y entrada a prefrío por lote.", "Prueba otra secuencia de ingreso con Calidad en un día de alta demanda."],
  "Mezcla de lotes": ["Mantener el origen de cada caja", "Vincula las etiquetas de cada caja con el lote y el huerto.", "Rastrea una caja reetiquetada hasta el productor original."],
  "Fruta dañada": ["Reducir daños y descartes", "Asocia imágenes de entrada y salida con la inspección del lote.", "Compara el descarte de la línea con una segunda revisión por variedad."],
  "Raciones sobrantes": ["Reducir raciones sobrantes", "Cruza asistencia, menú y sobrantes por día.", "Estima las raciones en días similares. Revisa sobrantes y faltantes."],
  "Cambios de menú": ["Evitar compras de última hora", "Asocia la minuta a recetas, existencias y entregas.", "Repite un cambio de menú y anticipa qué ingredientes faltarían."],
  "Hora punta": ["Acortar las filas al almuerzo", "Registra llegadas y tiempos de reposición por estación.", "Prueba otro refuerzo de personal en el tramo de mayor demanda."],
  "Cambios de formato": ["Reducir la merma de arranque", "Registra material perdido por orden y cambio de formato.", "Reordena un turno por formato y comprueba las fechas de entrega."],
  "Defectos de impresión": ["Detectar fallas de impresión", "Relaciona muestras aceptadas y rechazadas con la máquina y el material.", "Compara la detección por cámara con los defectos confirmados por Calidad."],
  "Trazabilidad": ["Rastrear partidas hasta el cliente", "Enlaza partidas de material, órdenes y despachos.", "Elige una partida y comprueba si puedes ubicar todos sus despachos."],
  "Góndolas vacías": ["Reponer antes de perder ventas", "Compara el saldo en bodega con la disponibilidad en sala.", "Prueba alertas de reposición en los productos de mayor rotación."],
  "Pedidos con error": ["Preparar el pedido correcto", "Vincula pedido original, preparación y corrección.", "Verifica cantidades y sustituciones antes de confirmar el pedido."],
  "Filas en caja": ["Acortar filas en caja", "Cruza llegadas por franja con las cajas abiertas.", "Simula abrir una caja antes del máximo de demanda."],
  "Reemplazos": ["Cubrir ausencias a tiempo", "Reúne turnos, habilitaciones y traslados por puesto.", "Simula una ausencia y busca un reemplazo sin dejar otro puesto vacío."],
  "Relevo de turno": ["Evitar pendientes entre turnos", "Asocia cada novedad a un responsable y un cierre.", "Compara el resumen del relevo con las tareas que siguieron abiertas."],
  "Alertas repetidas": ["Reducir alertas duplicadas", "Agrupa avisos por instalación, hora e incidente.", "Prueba agrupar duplicados sin ocultar ninguna alerta crítica."],
  "Reservas": ["Confirmar reservas más rápido", "Vincula disponibilidad de equipo, operador y traslado.", "Contrasta la hora prometida con la primera llegada posible a obra."],
  "Mantención": ["Evitar recambios en obra", "Cruza horas de uso, reserva y próxima mantención.", "Revisa qué reservas superarían las horas disponibles del equipo."],
  "Horas facturables": ["Evitar diferencias de cobro", "Asocia el parte de faena al contrato y al horómetro.", "Contrasta horas de trabajo y espera antes de emitir la factura."],
  "Horas sin usar": ["Recuperar horas canceladas", "Relaciona anulaciones y nuevas reservas sin identificar personas.", "Prueba cómo reasignar un cupo liberado con confirmación del usuario."],
  "Turnos sin cubrir": ["Cubrir los turnos críticos", "Cruza disponibilidad y requisitos por función.", "Prueba un reemplazo respetando descansos y cobertura mínima."],
  "Trámites lentos": ["Resolver trámites a la primera", "Vincula consultas ficticias con el procedimiento vigente.", "Prueba respuestas administrativas y deriva las consultas clínicas al equipo."],
  "Planta saturada": ["Evitar saturar la planta", "Cruza volumen por llegada con capacidad por turno.", "Simula dos horarios de recepción para la misma cosecha."],
  "Alimento sobrante": ["Detectar alimento sin consumir", "Relaciona video y ración por jaula y horario.", "Compara las alertas de video con observaciones del especialista."],
  "Redes dañadas": ["Detectar daños en las redes", "Asocia cada tramo inspeccionado con su video y hallazgos.", "Prueba la revisión asistida con grabaciones de daños ya conocidos."],
  "Paradas largas": ["Acortar detenciones de planta", "Enlaza cada detención con su orden de trabajo.", "Separa el tiempo de reparación de la espera por repuestos."],
  "Equipos en fila": ["Reducir colas de equipos", "Cruza ciclos de camión y disponibilidad de palas.", "Simula otra asignación de camiones con las restricciones de faena."],
  "Pérdida de mineral": ["Detectar derrames en correas", "Vincula imágenes de traspaso con carga y velocidad.", "Contrasta las alertas de video con los derrames verificados en terreno."],
};

export function objetivo(caso: Caso) {
  return acciones[caso.tema][0];
}

export function ejemplo(caso: Caso) {
  return acciones[caso.tema][2];
}

export const preguntas = [
  { texto: "¿Qué quieres mejorar primero?", opciones: [] },
  { texto: "¿Dónde quedan los datos de ese proceso?", opciones: [
    "En mensajes o de memoria", "En planillas o sistemas separados", "En un registro compartido y al día",
  ] },
  { texto: "¿Cómo saben si un cambio funcionó?", opciones: [
    "Por lo que comenta el equipo", "Revisamos un indicador al cierre", "Comparamos el antes y el después",
  ] },
  { texto: "¿Cómo usan IA en este proceso?", opciones: [
    "Aún no la usamos", "Cada persona prueba por su cuenta", "La usamos sin reglas comunes", "Tenemos responsables y pruebas periódicas",
  ] },
];

export const nivelesIA = ["Sin uso", "Uso individual", "Uso sin controles comunes", "Uso supervisado"];

export type Prioridad = {
  tipo: "datos" | "medicion" | "control" | "caso" | "respaldo" | "prueba" | "retorno";
  titulo: string;
  paso: string;
  motivo: string;
  enlace: string;
};

export function evaluarMadurez(sector: Sector, respuestas: number[]) {
  if (respuestas.length !== preguntas.length || Array.from(respuestas).some((r, i) =>
    !Number.isInteger(r) || r < 0 || r >= (i === 0 ? sector.casos.length : preguntas[i].opciones.length))) {
    throw new Error("Faltan respuestas válidas");
  }
  return orientar(sector, respuestas[0], respuestas[1], respuestas[2], respuestas[3]);
}

// Una pregunta omitida deja el dato abierto. Nunca se puntúa como respuesta negativa.
export function orientar(sector: Sector, elegido: number, datos: number | null,
  medicion: number | null, ia: number | null) {
  const caso = sector.casos[elegido];
  const [titulo, registro, experimento] = acciones[caso.tema];
  const digital = datos === null ? null : datos === 0 ? "Inicial" : datos === 1 ? "Dispersa" :
    medicion === null || medicion === 0 ? "Con registros" : medicion === 1 ? "Con indicadores" : "Con resultados comparables";
  const enlace = (etapa: string) => rutaCaso(sector.slug, caso.tema, etapa);
  const lista: Prioridad[] = [];

  // Primero el riesgo compartido, después las condiciones para medir el caso.
  // Siempre se reserva un lugar para el objetivo que eligió la persona.
  const control: Prioridad = {
    tipo: "control", titulo: ia === 1 ? "Acordar qué datos puede usar la IA" : "Definir cuándo debe intervenir una persona",
    paso: ia === 1 ? "Define con TI qué cuenta usar y qué datos excluir." : caso.limite,
    motivo: ia === 1 ? "Cada persona prueba por su cuenta." : "El equipo ya usa IA sin reglas comunes.",
    enlace: enlace("control"),
  };
  if (ia === 2) lista.push(control);
  if (datos === null) lista.push({
    tipo: "datos", titulo: "Ubicar los datos clave", paso: registro,
    motivo: "Conviene comprobar qué información está disponible.", enlace: enlace("diagnostico"),
  });
  else if (datos < 2) lista.push({
    tipo: "datos", titulo: datos === 0 ? "Registrar lo que hoy se pierde" : "Conectar los registros",
    paso: registro, motivo: datos === 0 ? "Hoy cuesta reconstruir lo que pasó." : "Hoy hay que consultar varias fuentes para decidir.",
    enlace: enlace("diagnostico"),
  });
  if (ia === 1) lista.push(control);
  if ((medicion === 0 || medicion === null) && lista.length < 2) lista.push({
    tipo: "medicion", titulo: "Tomar una semana de referencia", paso: caso.indicador + ".",
    motivo: medicion === null ? "Una referencia permite estimar el efecto de un cambio." : "La evaluación depende de percepciones.", enlace: enlace("diagnostico"),
  });
  lista.push({
    tipo: "caso", titulo, paso: experimento,
    motivo: datos === null || datos < 2 ? "Con los registros reunidos podrás comparar la propuesta con un caso real."
      : medicion === null || medicion < 2 ? "Una prueba acotada permite medir el cambio antes de invertir."
      : "Ya puedes comparar esta alternativa con el resultado actual.",
    enlace: enlace("prueba"),
  });
  if (medicion === 1) lista.push({
    tipo: "medicion", titulo: "Comparar dos períodos similares", paso: caso.indicador + ".",
    motivo: "Una cifra al cierre puede ocultar diferencias de volumen.", enlace: enlace("prueba"),
  });
  if (ia === 3) lista.push({
    tipo: "respaldo", titulo: "Probar el respaldo sin IA",
    paso: "Pide a otro responsable resolver un caso difícil sin la herramienta.",
    motivo: "Ya hay responsables y pruebas periódicas.", enlace: enlace("control"),
  });
  if (ia === 0) lista.push({
    tipo: "prueba", titulo: "Probar IA sin afectar la operación",
    paso: "Compara la IA con tu equipo usando ejemplos sin datos sensibles.",
    motivo: "Todavía no usan IA en este proceso.", enlace: enlace("prueba"),
  });
  if (ia === null && lista.length < 3) lista.push({
    tipo: "control", titulo: "Acordar quién decide", paso: caso.limite,
    motivo: "Antes de automatizar, conviene definir cómo resolver una excepción.", enlace: enlace("control"),
  });
  if (lista.length < 3) lista.push({
    tipo: "retorno", titulo: "Calcular el ahorro neto",
    paso: "Resta al ahorro el costo de revisar, corregir y mantener la herramienta.",
    motivo: medicion === 2 ? "Ya comparan resultados antes y después." : "El beneficio debe cubrir el costo de operar el cambio.", enlace: enlace("prueba"),
  });
  return { digital, ia: ia === null ? null : nivelesIA[ia], caso, prioridades: lista.slice(0, 3) };
}
