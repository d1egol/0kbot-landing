import { rubros } from "@/components/home/rubros";

import { clave, evaluarCaso } from "./rutas-oportunidad";

export const paquetes = [
  {
    id: "diagnostico", etapa: "Queremos partir", nombre: "Diagnóstico de un proceso",
    trabajo: "Seguimos un caso de principio a fin con las personas que lo resuelven. Revisamos qué datos existen, qué herramientas usa cada área y cuánto cuesta el trabajo actual.",
    entrega: "Mapa del proceso, tres oportunidades de ahorro estimadas en pesos y una propuesta a precio cerrado.",
    criterio: "Decides qué conviene resolver primero y si basta con cambiar una regla de trabajo.",
  },
  {
    id: "prueba", etapa: "Estamos probando", nombre: "Prueba con casos reales",
    trabajo: "Comparamos el método actual y una alternativa sobre los mismos casos históricos. Incluimos excepciones y acordamos con tu equipo qué error sería inaceptable.",
    entrega: "Prueba acotada sin intervenir la operación, comparación de resultados y costos, y recomendación para avanzar, ajustar o detenerse.",
    criterio: "Decides si la mejora compensa el costo de revisar errores, integrar y mantener la solución.",
  },
  {
    id: "control", etapa: "Ya usamos IA", nombre: "IA bajo control",
    trabajo: "Junto a TI y al equipo que creó la herramienta, revisamos cuentas, permisos, datos y decisiones. Probamos qué ocurre al cambiar el modelo o faltar la persona que lo opera.",
    entrega: "Inventario de usos del proceso, responsables, reglas de acceso, pruebas repetibles y plan de respaldo ante fallas.",
    criterio: "Decides qué puede operar solo, qué requiere aprobación y si otro equipo puede hacerse cargo.",
  },
] as const;

export type Caso = {
  tema: string;
  problema: string;
  propuesta: string;
  datos: string;
  indicador: string;
  limite: string;
};

type Sector = {
  slug: string;
  nombre: string;
  imagen: string;
  casos: Caso[];
  recurso: [string, string];
};

function caso(tema: string, problema: string, propuesta: string, datos: string, indicador: string, limite: string): Caso {
  return { tema, problema, propuesta, datos, indicador, limite };
}

// Los temas de la portada y del catálogo comparten texto y enlaces.
function portada(slug: string, ejemplos: Record<string, [string, string, string, string]>): Sector {
  const rubro = rubros.find(r => r.slug === slug)!;
  return {
    slug, nombre: rubro.nombre, imagen: slug,
    casos: rubro.problemas.map(p => caso(p.tema, p.problema, ...ejemplos[p.tema])),
    recurso: [rubro.ruta, "Ver guía del rubro"],
  };
}

const logistica = portada("logistica", {
  "Camiones en fila": ["Simular las llegadas con un gemelo digital del patio y comparar horarios de citación antes de abrir otro andén.", "Citas, llegadas y tiempos de descarga", "Minutos de espera por camión en hora punta", "Despacho confirma las reasignaciones que afectan una entrega comprometida."],
  "Carga extraviada": ["Cruzar lecturas de pallets con el registro de traslados para localizar el último movimiento confirmado.", "Códigos de pallet y movimientos de bodega", "Tiempo para ubicar una carga", "Si dos registros se contradicen, Bodega verifica la ubicación física."],
  "Errores de envío": ["Leer guías con IA y comparar pedido, destino y patente antes de cerrar el despacho.", "Guías de despacho, pedidos y patentes", "Correcciones por cada 100 despachos", "Una guía ilegible o duplicada queda para revisión de Despacho."],
});

const agro = portada("agro", {
  "Fruta en espera": ["Simular llegadas por huerto y capacidad de la línea para comparar el orden de ingreso de los lotes.", "Recepción, inicio de proceso y cupos de frío", "Minutos entre recepción y prefrío", "Calidad define qué lotes tienen prioridad por condición de la fruta."],
  "Mezcla de lotes": ["Conciliar las etiquetas leídas en la línea con el origen de cada bin y las cajas de salida.", "Lotes, bins, etiquetas y cajas", "Cajas sin origen conciliado por turno", "Una reimpresión de etiqueta requiere validar la partida original."],
  "Fruta dañada": ["Comparar imágenes de entrada y salida con la inspección humana para distinguir daños previos de daños en la línea.", "Imágenes por tramo, variedad e inspección", "Porcentaje de descartes revertidos por Calidad", "Calidad aprueba los criterios por variedad y mercado antes de modificar el selector."],
});

const acuicultura = portada("acuicultura", {
  "Planta saturada": ["Simular cosecha y recepción con distintas horas de arribo para dimensionar el turno de proceso.", "Volumen por llegada y capacidad por turno", "Horas de espera hasta iniciar el proceso", "Planta valida cualquier cambio en los límites de recepción."],
  "Alimento sobrante": ["Contrastar imágenes de alimentación y registros de consumo para identificar las secuencias que conviene revisar.", "Video por jaula, raciones y horarios", "Eventos de sobrante confirmados por jornada", "El profesional responsable decide cualquier cambio de ración."],
  "Redes dañadas": ["Priorizar fragmentos de video con posibles roturas y comparar el resultado con inspecciones previas.", "Videos por tramo y registros de inspección", "Daños conocidos que la revisión asistida pasa por alto", "Una imagen incompleta exige repetir la inspección del tramo."],
});

const mineria = portada("mineria", {
  "Paradas largas": ["Clasificar partes de turno con IA y contrastarlos con las órdenes de trabajo para separar espera de repuestos y reparación.", "Partes de turno, detenciones y órdenes", "Horas de espera por motivo de detención", "Mantención valida la causa y autoriza el retorno del equipo."],
  "Equipos en fila": ["Probar otras asignaciones de camiones a palas con tiempos de viaje y capacidad de carga reales.", "Ciclos de camión, disponibilidad y tiempos de pala", "Minutos en cola por ciclo", "El despacho de faena confirma las restricciones antes de aplicar el plan."],
  "Pérdida de mineral": ["Usar videoanalítica para ubicar episodios de derrame y asociarlos a carga y velocidad de la correa.", "Imágenes de traspaso, tonelaje y velocidad", "Derrames confirmados por turno", "El responsable de terreno verifica la alerta y aplica el procedimiento de faena."],
});

const comercio = portada("comercio", {
  "Góndolas vacías": ["Cruzar ventas recientes, existencias y verificaciones en sala para priorizar la reposición por tienda.", "Ventas, stock y reposiciones", "Horas sin producto en sala con stock en bodega", "La tienda verifica el saldo ante una diferencia de inventario."],
  "Pedidos con error": ["Comparar el pedido recibido por mensaje con el catálogo, el stock y la orden antes de confirmar cantidades.", "Pedidos de ejemplo, catálogo y existencias", "Pedidos corregidos por cada 100 preparados", "Una sustitución de producto se confirma con el cliente."],
  "Filas en caja": ["Contar filas sin identificar personas y simular en qué franja conviene reforzar las cajas.", "Conteos por franja y duración de atención", "Espera del 10 % de clientes que más demora", "La jefatura comprueba que el refuerzo no deje otra zona sin cobertura."],
});

const salud = portada("servicios", {
  "Horas sin usar": ["Probar una lista de espera que proponga a quién ofrecer una hora liberada según disponibilidad declarada.", "Reservas anonimizadas, anulaciones y horarios", "Cupos liberados que vuelven a ocuparse", "La persona confirma la reserva antes de modificar la agenda."],
  "Turnos sin cubrir": ["Simular reemplazos compatibles con la habilitación de cada rol y la cobertura mínima del servicio.", "Turnos, ausencias y requisitos por función", "Horas de atención sin cobertura", "Coordinación valida el reemplazo y las reglas de descanso."],
  "Trámites lentos": ["Probar un asistente que consulte procedimientos vigentes y derive excepciones administrativas a una persona.", "Procedimientos y solicitudes ficticias sin fichas clínicas", "Solicitudes que requieren un segundo contacto", "Una consulta clínica o sin respaldo documental se deriva al equipo responsable."],
});

const frio: Sector = {
  slug: "frio", nombre: "Frigoríficos y cadena de frío", imagen: "micelio-640",
  recurso: ["/demos/cadena-de-frio", "Probar la demo de frío"],
  casos: [
    caso("Lotes por vencer", "¿Qué lote conviene despachar primero si cambia la hora de retiro?", "Cruzar vencimiento, liberación de Calidad y cupos de retiro para proponer una secuencia de salida.", "Inventario por lote, vencimientos y retiros", "Lotes liberados que vencen antes de salir", "Calidad mantiene el bloqueo de lotes pendientes aunque estén próximos a vencer."),
    caso("Desvíos térmicos", "¿Qué carga estaba en la cámara cuando cambió la temperatura?", "Reconstruir los movimientos de cada lote y relacionarlos con curvas térmicas, puertas y alarmas.", "Sensores, ubicación de lotes y aperturas", "Minutos para identificar los lotes potencialmente expuestos", "Calidad revisa lecturas ausentes o fuera de rango y decide sobre la carga."),
    caso("Espera en destino", "¿Cómo cambia el margen de entrega si el receptor posterga la descarga?", "Comparar rutas y esperas previstas para un mismo producto con distintos medios de transporte.", "Tiempos por tramo, citas y condiciones por producto", "Horas de margen al llegar a destino", "El responsable de la carga valida las condiciones de cada destino."),
  ],
};

const transporte: Sector = {
  slug: "transporte", nombre: "Transporte y distribución", imagen: "micelio-640",
  recurso: ["/servicios/gemelos-digitales", "Conocer la simulación"],
  casos: [
    caso("Atrasos en ruta", "¿Qué entrega conviene mover si el primer camión se atrasa?", "Recalcular la llegada con GPS y comparar secuencias de entrega antes de cambiar las citas.", "GPS, ventanas de recepción y tiempos por parada", "Entregas dentro de la ventana acordada", "Despacho aprueba las citas nuevas antes de informar al cliente."),
    caso("Guías y cobros", "¿Qué entregas requieren revisión antes de facturar?", "Leer comprobantes con IA, detectar documentos duplicados y contrastar cantidades con la orden original.", "Guías, órdenes y comprobantes de recepción", "Liquidaciones corregidas por cada 100 documentos", "Facturación decide ante diferencias de cantidad o una firma ilegible."),
    caso("Capacidad de flota", "¿Se pueden consolidar viajes manteniendo la hora de llegada?", "Comparar recorridos, capacidad y tiempos de aproximación para probar una distribución distinta de la flota.", "Reservas, capacidades y recorridos anteriores", "Kilómetros sin carga por servicio cumplido", "Operaciones valida los requisitos de vehículo y conductor."),
  ],
};

const alimentacion: Sector = {
  slug: "alimentacion", nombre: "Alimentación colectiva", imagen: "micelio-640",
  recurso: ["/calculadora-roi", "Estimar el retorno"],
  casos: [
    caso("Raciones sobrantes", "¿Cuánto preparar mañana si cambia la asistencia?", "Contrastar una predicción de demanda con el método de cocina en días de menú y asistencia comparables.", "Raciones preparadas, asistencia, menú y sobrantes", "Costo de sobrantes por cada 100 raciones servidas", "La jefatura revisa los faltantes para evitar reducir la merma a costa del servicio."),
    caso("Cambios de menú", "¿Qué se debe volver a comprar al cambiar la minuta?", "Cruzar recetas aprobadas y stock por local antes de generar una propuesta de reposición.", "Minutas, recetas, inventario y entregas", "Costo de compras urgentes por cambio de minuta", "El equipo responsable autoriza cualquier sustitución de ingredientes."),
    caso("Hora punta", "¿En qué momento conviene reforzar la línea de servicio?", "Simular la llegada de comensales por turno y el tiempo de reposición para probar otra distribución del personal.", "Entradas por franja, estaciones de servicio y reposición", "Minutos de espera durante el almuerzo", "El administrador valida cobertura y funciones antes de mover personal."),
  ],
};

const terreno: Sector = {
  slug: "terreno", nombre: "Aseo y seguridad", imagen: "micelio-640",
  recurso: ["/demos/turnos", "Probar el planificador de turnos"],
  casos: [
    caso("Reemplazos", "¿Quién puede cubrir un turno sin dejar otro puesto vacío?", "Comparar reemplazos según acreditación, descanso, tiempo de traslado y cobertura de los otros contratos.", "Turnos, puestos, habilitaciones y traslados", "Horas de servicio sin cobertura por contrato", "La supervisión confirma disponibilidad y asignación antes del aviso."),
    caso("Relevo de turno", "¿Qué queda pendiente cuando cambia el supervisor?", "Clasificar novedades de las bitácoras con IA y conciliar cada tarea con su evidencia de cierre.", "Bitácoras sin datos personales y órdenes de servicio", "Tareas reabiertas al cambiar de turno", "El supervisor valida las incidencias sin respaldo suficiente."),
    caso("Alertas repetidas", "¿Qué avisos de la misma instalación corresponden a un solo evento?", "Agrupar avisos por ubicación y hora para comparar la revisión asistida con incidentes ya verificados.", "Alarmas, ubicación y registros de atención", "Minutos de revisión por evento confirmado", "El operador mantiene visibles las alertas críticas y decide el escalamiento."),
  ],
};

const equipos: Sector = {
  slug: "equipos", nombre: "Arriendo de maquinaria", imagen: "micelio-640",
  recurso: ["/servicios/gemelos-digitales", "Conocer la simulación"],
  casos: [
    caso("Reservas", "¿Qué equipo y operador pueden llegar juntos a la obra?", "Proponer combinaciones de equipos, operadores habilitados y tiempos de traslado antes de confirmar una reserva.", "Reservas, ubicación, habilitaciones y disponibilidad", "Tiempo para confirmar una reserva factible", "El coordinador verifica los requisitos de la obra."),
    caso("Mantención", "¿Una reserva se extenderá más allá de la próxima mantención?", "Cruzar horómetros y duración prevista de la faena para anticipar un recambio de equipo.", "Horómetros, plan de mantención y horas contratadas", "Cambios imprevistos de equipo durante el arriendo", "Mantención determina qué equipos quedan disponibles."),
    caso("Horas facturables", "¿Qué horas de espera pueden generar una diferencia con el cliente?", "Conciliar con IA los partes de faena y el registro de uso antes de calcular el cobro.", "Contrato, partes diarios y horas de uso", "Horas observadas por el cliente al liquidar", "Administración revisa los casos con condiciones especiales de contrato."),
  ],
};

const industria: Sector = {
  slug: "manufactura", nombre: "Manufactura y envases", imagen: "micelio-640",
  recurso: ["/industria/manufactura", "Ver guía de manufactura"],
  casos: [
    caso("Cambios de formato", "¿Qué secuencia de órdenes reduce la merma de arranque?", "Simular distintas secuencias por sustrato y formato manteniendo las fechas de entrega.", "Órdenes, materiales, ajustes y kilos de merma", "Kilos descartados por cambio de formato", "Producción revisa las restricciones de máquina y limpieza."),
    caso("Defectos de impresión", "¿Qué defectos se repiten al empezar una orden?", "Probar videoanalítica con muestras aceptadas y rechazadas para identificar patrones por línea y sustrato.", "Imágenes de control, máquina y orden", "Defectos omitidos por cada 100 muestras rechazadas", "Calidad decide la tolerancia y el destino de cada partida."),
    caso("Trazabilidad", "¿Qué despachos incluyen material de una partida observada?", "Enlazar los registros de insumos con extrusión, impresión, sellado y despacho para reconstruir el recorrido.", "Partidas, órdenes de producción y guías de salida", "Tiempo para localizar todos los despachos relacionados", "Una orden sin vínculo confirmado se verifica en planta."),
  ],
};

export const sectores: Sector[] = [logistica, frio, transporte, agro, alimentacion, industria, comercio, terreno, equipos, salud, acuicultura, mineria];

// Solo una combinación conocida abre la primera pregunta específica.
export function origenEvaluacion(hash: string) {
  const [slug, tema] = hash.replace(/^#/, "").split("/");
  const sector = sectores.find(s => s.slug === slug);
  const indice = sector?.casos.findIndex(c => clave(c.tema) === tema) ?? -1;
  return { sector, indice, slug };
}

export function rutaEvaluacion(hash: string) {
  const { sector, indice } = origenEvaluacion(hash);
  if (!sector) return "/evaluacion";
  return indice < 0 ? "/evaluacion#" + sector.slug : evaluarCaso(sector.slug, sector.casos[indice].tema);
}

export function seleccion(hash: string) {
  const [slug, tema, etapa] = hash.replace(/^#/, "").split("/");
  const sector = sectores.find(s => s.slug === slug) ?? sectores[0];
  const caso = sector.casos.find(c => clave(c.tema) === tema) ?? sector.casos[0];
  const paquete = paquetes.find(p => p.id === etapa) ?? paquetes[0];
  return { sector, caso, paquete };
}
