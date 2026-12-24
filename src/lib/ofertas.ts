import type { Caso } from "./oportunidades";
import type { Prioridad, Sector } from "./madurez";

export type Idea = { titulo: string; paso: string; motivo?: string; enlace?: string };
type Tres = [Idea, Idea, Idea];
type Propuesta = {
  titulo: string;
  destacado: string;
  bajada: string;
  reunion: string;
  pasos: Tres;
  indicador: string;
  demo?: [string, string];
};

const idea = (titulo: string, paso: string): Idea => ({ titulo, paso });

// Cada ejemplo tiene una solución visible, una integración y un complemento.
// Los nombres coinciden con los del catálogo, sin depender del orden de las tarjetas.
function oferta(titulo: string, destacado: string, bajada: string, reunion: string,
  solucion: Idea, integracion: Idea, complemento: Idea) {
  return { titulo, destacado, bajada, reunion, solucion, integracion, complemento };
}

const fichas = {
  "Camiones en fila": oferta("Menos espera", "en el patio", "¿Qué pasaría si movieras tres citas en vez de abrir otro andén?",
    "Revisemos una hora punta y elijamos qué cambio simular primero.",
    idea("Gemelo digital del patio", "Simulamos la fila por andén con distintas horas de llegada."),
    idea("Llegadas conectadas", "Unimos cita, acceso y descarga para ubicar dónde espera cada camión."),
    idea("Reasignación de andenes", "Si cambia la llegada estimada, proponemos otro cupo para que Despacho lo confirme.")),
  "Carga extraviada": oferta("Encuentra el pallet", "por su código", "Una búsqueda te muestra la última zona confirmada, la hora y cualquier movimiento sin respaldo.",
    "Sigamos un pallet difícil de ubicar y definamos qué registros conectar primero.",
    idea("Buscador de carga", "Creamos una vista por pallet con el recorrido desde la recepción hasta el retiro."),
    idea("Registros de bodega conectados", "Unimos las lecturas del pallet con los registros de traslado por código, hora y zona."),
    idea("Alerta de movimientos faltantes", "Marcamos el último punto confirmado para que Bodega sepa dónde revisar.")),
  "Errores de envío": oferta("El pedido correcto", "antes de salir", "Si la guía dice un destino y el pedido otro, Despacho ve la diferencia antes de autorizar la salida.",
    "Revisemos un despacho corregido y veamos dónde habría servido una alerta.",
    idea("Lectura de guías con IA", "Extraemos destino, patente y cantidades sin volver a digitarlos."),
    idea("Cruce con el pedido", "Comparamos guía, pedido y carga por despacho."),
    idea("Bandeja de excepciones", "Separamos duplicados y documentos ilegibles para revisión de Despacho.")),
  "Lotes por vencer": oferta("Prioriza los lotes", "por vencimiento", "Si se mueve un retiro, puedes ver qué lotes liberados corren riesgo de quedar en cámara.",
    "Tomemos un retiro postergado y veamos qué lotes cambiarían de prioridad.",
    idea("Lista de salida por lote", "Ordenamos los lotes liberados por fecha de vencimiento y cupo de retiro."),
    idea("Saldo disponible", "Conectamos inventario, ubicación y liberaciones de Calidad."),
    idea("Alerta de vencimiento", "Avisamos si la próxima ventana de retiro deja un lote fuera de plazo.")),
  "Desvíos térmicos": oferta("De la alarma", "al lote por revisar", "Al elegir una alarma puedes ver qué carga estaba en la cámara y durante cuánto tiempo.",
    "Sigamos una alarma y definamos qué evidencia necesitaría Calidad.",
    idea("Historial térmico por lote", "Superponemos la curva de temperatura y el tiempo de permanencia de cada lote."),
    idea("Sensores e inventario", "Cruzamos cámaras, lecturas, entradas y salidas por hora."),
    idea("Informe para Calidad", "Generamos una ficha del evento con lecturas faltantes y lotes por verificar.")),
  "Espera en destino": oferta("Anticipa la espera", "en destino", "Puedes comparar cuánto margen queda si la descarga se posterga unas horas o un día.",
    "Elijamos un destino y comparemos dos escenarios de recepción.",
    idea("Simulación de rutas", "Modelamos el mismo envío por camión, barco o avión según las rutas disponibles."),
    idea("Seguimiento por tramo", "Conectamos tiempos de viaje, citas y condiciones del producto."),
    idea("Ventana de reacción", "Señalamos cuándo conviene consultar otra hora de recepción.")),
  "Atrasos en ruta": oferta("Reorganiza la ruta", "antes del atraso", "Si el primer viaje se demora, ves qué citas siguen siendo posibles y cuáles conviene mover.",
    "Revisemos una ruta con atraso y elijamos qué paradas reordenar.",
    idea("Hora de llegada actualizada", "Recalculamos la llegada a cada cliente con el avance del camión."),
    idea("GPS y agenda conectados", "Cruzamos posición, duración de las paradas y ventanas de recepción."),
    idea("Avisos listos para confirmar", "Preparamos nuevos horarios y mensajes sujetos a la aprobación de Despacho.")),
  "Guías y cobros": oferta("Factura con la guía", "ya revisada", "Facturación recibe las entregas conciliadas y revisa solo las diferencias.",
    "Veamos una guía observada y qué validación evitaría repetir el trabajo.",
    idea("Lectura de comprobantes", "Extraemos con IA números de guía, cantidades y referencias de recepción."),
    idea("Conciliación por orden", "Vinculamos pedido, guía y comprobante para detectar entregas parciales."),
    idea("Revisión de diferencias", "Destacamos duplicados y firmas ilegibles antes del cobro.")),
  "Capacidad de flota": oferta("Aprovecha mejor", "cada viaje", "Puedes ver qué carga cabe en un viaje de retorno sin mover las citas comprometidas.",
    "Tomemos un retorno vacío y revisemos qué carga podría compartir el viaje.",
    idea("Mapa de capacidad libre", "Calculamos el espacio disponible por tramo y vehículo."),
    idea("Reservas y recorridos", "Juntamos disponibilidad de flota, carga y horarios de entrega."),
    idea("Simulación de retornos", "Comparamos kilómetros vacíos y puntualidad con distintas combinaciones.")),
  "Fruta en espera": oferta("Menos espera", "antes del prefrío", "Puedes ver cómo cambia la espera de cada lote si se adelanta un camión o se ocupa una cámara.",
    "Revisemos un día de cosecha y qué secuencia de ingreso probar.",
    idea("Simulación de recepción", "Probamos horarios por huerto con la capacidad real de la línea."),
    idea("Reloj por lote", "Conectamos recepción, proceso y entrada a prefrío."),
    idea("Prioridades de Calidad", "Mostramos los lotes que se acercan al límite definido por Calidad.")),
  "Mezcla de lotes": oferta("De cada caja", "a su huerto", "Una etiqueta reimpresa conserva la historia del lote para que puedas comprobar su origen.",
    "Sigamos una caja reetiquetada y veamos dónde verificar el origen.",
    idea("Consulta por etiqueta", "Construimos la ruta desde la caja hasta el bin y el productor."),
    idea("Línea y despacho conectados", "Enlazamos lecturas, cambios de lote y guías de salida."),
    idea("Control de reimpresiones", "Marcamos etiquetas duplicadas o sin partida original para validación.")),
  "Fruta dañada": oferta("Distingue el daño", "antes del descarte", "Puedes comparar la fruta al entrar y salir de la línea para revisar por qué se descartó.",
    "Tomemos una variedad y definamos qué defecto conviene probar con cámara.",
    idea("Videoanalítica en línea", "Probamos la detección de defectos con muestras revisadas por Calidad."),
    idea("Imágenes trazables", "Asociamos cada muestra a variedad, lote y tramo de la línea."),
    idea("Revisión de descartes", "Separamos falsos rechazos para que Calidad ajuste los criterios.")),
  "Raciones sobrantes": oferta("Ajusta las raciones", "a la demanda", "Puedes estimar cuánto preparar para un menú según la asistencia de días similares.",
    "Comparemos dos días con el mismo menú y revisemos qué explica la diferencia.",
    idea("Pronóstico por comedor", "Estimamos raciones por menú y turno con el historial de consumo."),
    idea("Registro de sobrantes", "Cruzamos asistencia, preparación y devoluciones por servicio."),
    idea("Costo por menú", "Calculamos el costo de los excedentes junto con los faltantes.")),
  "Cambios de menú": oferta("Anticipa compras", "al cambiar el menú", "Antes de pedir insumos, ves qué falta en cada local y qué ya viene en camino.",
    "Revisemos un cambio de minuta y cómo evitar una compra urgente.",
    idea("Cálculo de ingredientes", "Recalculamos cantidades con las recetas aprobadas y las raciones previstas."),
    idea("Stock por local", "Conectamos inventario, pedidos en tránsito y menú actualizado."),
    idea("Pedido para aprobación", "Preparamos una reposición por diferencia para revisión de Compras.")),
  "Hora punta": oferta("Filas más cortas", "al almuerzo", "Puedes probar dónde reforzar el servicio antes de modificar los turnos.",
    "Veamos una hora punta y qué estación conviene reforzar primero.",
    idea("Simulación del comedor", "Comparamos la espera con distintas distribuciones de personal."),
    idea("Flujo por estación", "Unimos llegadas, tiempos de servicio y pausas de reposición."),
    idea("Plan de refuerzos", "Proponemos franjas de apoyo respetando la cobertura de las demás estaciones.")),
  "Cambios de formato": oferta("Menos ajustes", "entre órdenes", "Puedes comparar dos secuencias de producción por tiempo de preparación, merma y fecha de entrega.",
    "Revisemos un turno y qué cambios de formato podríamos agrupar.",
    idea("Simulación de la línea", "Probamos secuencias por material y formato sin detener la máquina."),
    idea("Historial de producción", "Unimos órdenes, tiempos de ajuste y kilos descartados en cada arranque."),
    idea("Plan de turno", "Mostramos qué entregas se moverían con cada secuencia.")),
  "Defectos de impresión": oferta("Detecta fallas", "al arrancar", "Calidad puede revisar muestras sospechosas antes de que el defecto se repita en toda la partida.",
    "Elijamos un defecto y las muestras que servirían para evaluar una cámara.",
    idea("Inspección por cámara", "Entrenamos y probamos la detección con muestras aceptadas y rechazadas."),
    idea("Historial de defectos", "Asociamos las imágenes con la orden, el material y la máquina."),
    idea("Informe de precisión", "Mostramos qué fallas se omiten y cuántas falsas alarmas recibiría Calidad.")),
  "Trazabilidad": oferta("De la partida", "al despacho", "Con un código puedes acotar qué órdenes y clientes revisar ante una observación de Calidad.",
    "Sigamos una partida y veamos dónde se pierde el vínculo con el despacho.",
    idea("Buscador por partida", "Reconstruimos el recorrido del insumo hasta las guías de salida."),
    idea("Producción conectada", "Unimos registros de extrusión, impresión y sellado por orden."),
    idea("Informe de alcance", "Separamos los despachos confirmados de los que requieren revisión en planta.")),
  "Góndolas vacías": oferta("Repón a tiempo", "desde bodega", "El equipo ve qué productos faltan en sala aunque todavía quede stock en la tienda.",
    "Revisemos un producto de alta rotación y cuándo conviene avisar a sala.",
    idea("Lista de reposición", "Priorizamos productos por venta reciente y disponibilidad en bodega."),
    idea("Inventario por ubicación", "Conectamos ventas, movimientos y verificaciones de góndola."),
    idea("Confirmación en sala", "Registramos la reposición y derivamos diferencias de saldo a inventario.")),
  "Pedidos con error": oferta("Del mensaje", "al pedido correcto", "Quien prepara el pedido ve cantidades y productos dudosos antes de confirmar la entrega.",
    "Revisemos un pedido por mensaje y qué diferencias detectar antes de prepararlo.",
    idea("Lectura de pedidos con IA", "Convertimos el mensaje en un borrador con productos y cantidades."),
    idea("Catálogo y stock", "Verificamos códigos y disponibilidad contra el inventario."),
    idea("Confirmación de cambios", "Preparamos una consulta al cliente si falta un producto o hay dos opciones.")),
  "Filas en caja": oferta("Abre otra caja", "a tiempo", "Puedes anticipar el refuerzo antes de que la fila se extienda por la sala.",
    "Tomemos una hora punta y veamos si adelantar un refuerzo cambia la espera.",
    idea("Conteo de filas", "Medimos llegadas por franja con videoanalítica sin identificar personas."),
    idea("Cajas y tiempos de atención", "Cruzamos la demanda con las cajas abiertas y la duración de cada atención."),
    idea("Simulación de refuerzos", "Probamos cuándo abrir otra caja sin dejar otra zona sin cobertura.")),
  "Reemplazos": oferta("Cubre el turno", "con menos llamadas", "Ante una ausencia, el supervisor ve quién puede llegar a tiempo sin dejar otro puesto vacío.",
    "Revisemos una ausencia reciente y estimemos cuánto tiempo podrías ahorrar por reemplazo.",
    idea("Reemplazos disponibles", "Armamos una lista por hora de llegada, acreditación y descanso."),
    idea("Cobertura de cada contrato", "Conectamos turnos y traslados para simular cómo quedaría cada instalación."),
    idea("Aviso listo para enviar", "Preparamos el mensaje con puesto y horario. El supervisor decide a quién contactar.")),
  "Relevo de turno": oferta("Un relevo", "sin cabos sueltos", "Al entrar al turno, el supervisor ve qué sigue abierto, quién lo tomó y qué falta para cerrarlo.",
    "Sigamos una novedad de un turno al siguiente y veamos qué podría resumir la IA.",
    idea("Resumen de turno con IA", "Extraemos pendientes de la bitácora y enlazamos cada uno a su nota original."),
    idea("Órdenes y novedades", "Cruzamos las tareas por instalación con responsables y evidencias de cierre."),
    idea("Aviso de pendientes", "Destacamos al supervisor los cierres sin respaldo y las tareas sin responsable.")),
  "Alertas repetidas": oferta("Un incidente,", "una sola revisión", "El operador ve juntos los avisos del mismo evento y mantiene visibles las alertas críticas.",
    "Revisemos una secuencia de alarmas y qué avisos se podrían agrupar.",
    idea("Bandeja por incidente", "Agrupamos avisos cercanos por ubicación, tipo y hora."),
    idea("Historial de atención", "Conectamos alarmas y acciones del operador para reconstruir cada evento."),
    idea("Prueba de alertas críticas", "Repetimos incidentes conocidos para comprobar que ninguna alerta crítica quede oculta.")),
  "Reservas": oferta("Confirma máquina", "y operador a la vez", "Ventas puede ofrecer una hora de llegada que considere el traslado hasta la obra.",
    "Revisemos una solicitud y qué disponibilidad necesita ver Ventas para confirmarla.",
    idea("Buscador de combinaciones", "Proponemos equipos libres con operadores habilitados para la obra."),
    idea("Agenda de reservas", "Conectamos calendario, ubicación y tiempos de traslado."),
    idea("Cotización con alternativas", "Preparamos opciones de fecha y equipo para validación del coordinador.")),
  "Mantención": oferta("Anticipa el recambio", "antes del arriendo", "Puedes detectar si una reserva cruzaría la próxima mantención de la máquina.",
    "Tomemos una reserva larga y veamos cuándo habría que cambiar el equipo.",
    idea("Proyección de uso", "Estimamos el horómetro al cierre de la faena según las horas contratadas."),
    idea("Flota y taller", "Vinculamos reservas con lecturas y fechas de mantención."),
    idea("Alternativa de reserva", "Buscamos equipos compatibles para que Taller confirme su disponibilidad.")),
  "Horas facturables": oferta("Respalda cada hora", "antes del cobro", "Administración ve por qué el parte de faena difiere del horómetro y qué dice el contrato.",
    "Revisemos una diferencia de horas y qué respaldo necesita Facturación.",
    idea("Lectura de partes con IA", "Extraemos horas de operación y espera por equipo y jornada."),
    idea("Contrato y horómetro", "Contrastamos cada parte con el uso registrado y las reglas de cobro."),
    idea("Detalle para el cliente", "Preparamos una liquidación con respaldo y diferencias por revisar.")),
  "Horas sin usar": oferta("Recupera cupos", "tras una anulación", "Cuando se libera una hora, recepción ve a quién podría ofrecérsela según la disponibilidad indicada.",
    "Revisemos una cancelación ficticia y elijamos qué paso automatizar.",
    idea("Lista de espera activa", "Ordenamos las solicitudes compatibles con el horario liberado."),
    idea("Agenda conectada", "Relacionamos cancelaciones y preferencias con cupos disponibles."),
    idea("Confirmación de reserva", "Preparamos el aviso y registramos la nueva hora solo tras la aceptación.")),
  "Turnos sin cubrir": oferta("Anticipa brechas", "de cobertura", "Coordinación puede ver qué funciones quedarían descubiertas si cambia un turno.",
    "Simulemos una ausencia y veamos qué restricciones debe respetar el reemplazo.",
    idea("Simulación de reemplazos", "Probamos combinaciones según la habilitación requerida por función."),
    idea("Disponibilidad por área", "Conectamos turnos, ausencias y cobertura mínima del servicio."),
    idea("Control de descansos", "Señalamos conflictos para que Coordinación revise el cambio antes de aprobarlo.")),
  "Trámites lentos": oferta("Resuelve consultas", "con la guía vigente", "Recepción obtiene un borrador de respuesta administrativa y el procedimiento que lo respalda.",
    "Elijamos una consulta administrativa frecuente y qué fuente debería citar la IA.",
    idea("Asistente para recepción", "Configuramos respuestas sobre trámites con fuentes aprobadas."),
    idea("Documentos al día", "Vinculamos cada respuesta a la versión vigente de la guía."),
    idea("Derivación al equipo", "Separamos consultas clínicas o sin respaldo para atención humana.")),
  "Planta saturada": oferta("Coordina cosecha", "y recepción", "Puedes ver cuándo la llegada de una cosecha superaría la capacidad del turno.",
    "Revisemos un día de alta carga y qué horario de recepción conviene probar.",
    idea("Simulación de arribos", "Comparamos la espera con distintas horas de llegada por centro."),
    idea("Capacidad por turno", "Cruzamos volúmenes previstos y ritmo de proceso de la planta."),
    idea("Agenda de recepción", "Proponemos cupos alternativos para que Planta valide la secuencia.")),
  "Alimento sobrante": oferta("Del video", "a la ración", "El especialista puede ir directo al minuto en que se observa alimento sin consumir.",
    "Elijamos una jaula y qué señal en el video justificaría una revisión.",
    idea("Videoanalítica por jaula", "Marcamos las secuencias con indicios de alimento sobrante."),
    idea("Registro de alimentación", "Sincronizamos cada video con la ración, la jaula y el horario."),
    idea("Validación del especialista", "Comparamos las marcas con su evaluación antes de considerar cambios de ración.")),
  "Redes dañadas": oferta("Inspecciona redes", "por tramo", "El equipo de inspección recibe los tramos sospechosos con el minuto exacto para revisarlos.",
    "Tomemos una inspección anterior y elijamos qué daño buscar en el video.",
    idea("Inspección asistida", "Priorizamos fragmentos de video con señales de rotura."),
    idea("Historial por tramo", "Enlazamos grabaciones, ubicación y reparaciones anteriores."),
    idea("Control de omisiones", "Contrastamos la detección con daños conocidos y marcamos zonas sin visibilidad.")),
  "Paradas largas": oferta("Distingue la espera", "de la reparación", "Puedes ver cuánto duró la reparación y cuánto se esperó por repuestos o autorizaciones.",
    "Reconstruyamos una detención y elijamos qué espera conviene reducir primero.",
    idea("Análisis de partes con IA", "Clasificamos motivos y tiempos de detención a partir de los reportes de turno."),
    idea("Historial por equipo", "Cruzamos cada detención con órdenes de trabajo y solicitudes de repuestos."),
    idea("Costos por motivo", "Estimamos el costo de la espera por equipo con los valores que valide tu planta.")),
  "Equipos en fila": oferta("Menos tiempo", "en cola de carga", "Despacho puede comparar el efecto de reasignar un camión antes de moverlo en faena.",
    "Elijamos un ciclo de carga y qué asignación alternativa conviene simular.",
    idea("Simulación de flota", "Probamos asignaciones de camiones a palas con las restricciones de faena."),
    idea("Ciclos de carga", "Conectamos tiempos de viaje, llegada y disponibilidad de palas."),
    idea("Comparación por turno", "Mostramos dónde baja la espera y dónde se formaría una nueva cola.")),
  "Pérdida de mineral": oferta("Ubica derrames", "en las correas", "El equipo puede revisar el instante del derrame junto con la carga y la velocidad de la correa.",
    "Tomemos un traspaso y definamos qué evento debe revisar el operador.",
    idea("Detección por cámara", "Probamos videoanalítica con derrames confirmados en terreno."),
    idea("Contexto de operación", "Sincronizamos video, tonelaje y velocidad por punto de traspaso."),
    idea("Evidencia del evento", "Preparamos un clip con hora y ubicación para verificación en terreno.")),
} satisfies Record<string, ReturnType<typeof oferta>>;

type Objetivo = "tiempo" | "errores" | "datos";
export type Tema = Objetivo | "aprender" | "elegir" | "revisar" | "proyecto" | "explorar";

function rubro(tiempo: keyof typeof fichas, errores: keyof typeof fichas, datos: keyof typeof fichas,
  tarea: string, excepcion: string, reloj: string) {
  return { tiempo, errores, datos, tarea, excepcion, reloj };
}

const enfoques: Record<string, ReturnType<typeof rubro>> = {
  logistica: rubro("Camiones en fila", "Errores de envío", "Carga extraviada",
    "comparar una guía con el pedido y redactar el aviso a Despacho", "una guía con dos destinos", "Minutos de espera por camión en hora punta"),
  frio: rubro("Espera en destino", "Lotes por vencer", "Desvíos térmicos",
    "convertir una alarma de cámara en un informe de lotes por revisar", "una hora sin lecturas de temperatura", "Horas de espera por descarga en destino"),
  transporte: rubro("Atrasos en ruta", "Guías y cobros", "Capacidad de flota",
    "resumir un atraso de ruta y preparar el aviso al cliente", "un GPS que dejó de actualizarse", "Minutos para reprogramar una ruta"),
  agro: rubro("Fruta en espera", "Fruta dañada", "Mezcla de lotes",
    "convertir notas de inspección en un reporte por huerto y variedad", "una caja con dos etiquetas de origen", "Minutos entre recepción y prefrío"),
  alimentacion: rubro("Hora punta", "Cambios de menú", "Raciones sobrantes",
    "armar un borrador de compra a partir de la minuta y el inventario", "una receta con dos unidades de medida", "Minutos de espera al almuerzo"),
  manufactura: rubro("Cambios de formato", "Defectos de impresión", "Trazabilidad",
    "resumir un parte de producción y separar fallas de tiempos de ajuste", "una detención sin causa registrada", "Minutos de ajuste por cambio de formato"),
  comercio: rubro("Filas en caja", "Pedidos con error", "Góndolas vacías",
    "convertir un pedido de WhatsApp en una orden lista para revisar", "un producto con dos presentaciones", "Minutos de espera en caja por franja"),
  terreno: rubro("Reemplazos", "Relevo de turno", "Alertas repetidas",
    "convertir una bitácora en un relevo con pendientes y responsables", "una tarea sin evidencia de cierre", "Minutos desde el aviso de ausencia hasta confirmar el reemplazo"),
  equipos: rubro("Reservas", "Horas facturables", "Mantención",
    "comparar el parte de faena con las horas del contrato", "una hora de espera sin firma", "Minutos para confirmar equipo y operador"),
  servicios: rubro("Horas sin usar", "Trámites lentos", "Turnos sin cubrir",
    "responder una consulta de agenda con el procedimiento vigente", "una pregunta clínica que requiere derivación", "Minutos para reasignar un cupo liberado"),
  acuicultura: rubro("Planta saturada", "Redes dañadas", "Alimento sobrante",
    "resumir observaciones de alimentación por jaula y turno", "un registro sin número de jaula", "Horas de espera hasta iniciar el proceso"),
  mineria: rubro("Paradas largas", "Pérdida de mineral", "Equipos en fila",
    "cruzar un reporte de detención con las órdenes de trabajo", "dos horas de inicio incompatibles", "Horas de espera por motivo de detención"),
};

type Perfil = { tarea: string; excepcion: string };
const general = {
  tarea: "convertir un correo en una solicitud con tareas y responsables",
  excepcion: "un plazo que nadie confirmó",
};

function asesoria(tema: Exclude<Tema, Objetivo | "explorar">, perfil: Perfil): Propuesta {
  const { tarea, excepcion } = perfil;
  switch (tema) {
    case "aprender": return {
      titulo: "Un taller de IA", destacado: "con tu equipo",
      bajada: "Les enseñamos a " + tarea + ".",
      reunion: "Elijamos una tarea de tu equipo y diseñemos el primer ejercicio del taller.",
      pasos: [
        idea("Taller práctico", "Recreamos la tarea con datos ficticios y comparamos la respuesta de la IA con la del equipo."),
        idea("Prueba de errores", "Introducimos " + excepcion + " para practicar cuándo corregir o pedir ayuda."),
        idea("Plantilla para reutilizar", "Entregamos una plantilla con instrucciones, datos que deben excluir y una pauta de revisión."),
      ],
      indicador: "Tiempo por tarea y correcciones antes y después del taller",
    };
    case "elegir": return {
      titulo: "¿Dónde vale la pena", destacado: "usar IA?",
      bajada: "Una posibilidad es " + tarea + ". La comparamos con otras tareas de tu equipo.",
      reunion: "Comparemos dos ideas por el tiempo que ahorrarían, el riesgo y el esfuerzo.",
      pasos: [
        idea("Mapa de oportunidades", "Identificamos tareas repetidas y calculamos cuántas horas ocupan al mes."),
        idea("Comparación de costos", "Estimamos cuánto cuesta resolver cada tarea con reglas simples o con IA, incluida la revisión."),
        idea("Prueba de la mejor candidata", "Medimos si detecta " + excepcion + " antes de recomendar una inversión."),
      ],
      indicador: "Horas recuperables al mes descontando la revisión humana",
    };
    case "revisar": return {
      titulo: "IA con reglas", destacado: "para todo el equipo",
      bajada: "Por ejemplo, si usan IA para " + tarea + ", probamos qué pasa ante " + excepcion + ".",
      reunion: "Cuéntanos un uso actual de IA. Identifiquemos con qué prueba validarlo.",
      pasos: [
        idea("Inventario de usos", "Documentamos con TI quién usa cada asistente, con qué cuenta y a qué información accede."),
        idea("Pruebas de respuesta", "Simulamos datos incompletos y verificamos si la herramienta pide confirmación o inventa una respuesta."),
        idea("Guía de operación", "Definimos qué se puede compartir, quién aprueba y cómo seguir si la IA falla."),
      ],
      indicador: "Respuestas incorrectas que llegan a la aprobación final",
    };
    case "proyecto": return {
      titulo: "Tu proyecto,", destacado: "a prueba",
      bajada: "Definimos qué tendría que demostrar un piloto para justificar la inversión.",
      reunion: "Cuéntanos tu idea y acordemos qué resultado necesitas ver para decidir.",
      pasos: [
        idea("Alcance del piloto", "Delimitamos una tarea, los sistemas involucrados y quién validará el resultado."),
        idea("Prototipo con excepciones", "Probamos el flujo con casos difíciles del rubro, como " + excepcion + "."),
        idea("Decisión de inversión", "Comparamos el beneficio estimado con el costo de integrar, revisar y mantener la solución."),
      ],
      indicador: "Beneficio mensual estimado después de cubrir los costos de operación",
    };
  }
}

const otras: Record<Objetivo, Propuesta> = {
  tiempo: {
    titulo: "Del correo", destacado: "a la tarea",
    bajada: "Una solicitud puede quedar registrada, asignada y lista para responder sin copiar datos a otra planilla.",
    reunion: "Revisemos una solicitud típica y qué parte del registro podríamos automatizar.",
    pasos: [
      idea("Registro automático", "Extraemos asunto, fecha y solicitud desde el correo."),
      idea("Asignación por área", "Derivamos la tarea según el tipo de solicitud y el equipo disponible."),
      idea("Respuesta sugerida", "Preparamos un borrador para que el responsable lo revise antes de enviar."),
    ], indicador: "Minutos entre la solicitud y la primera respuesta",
  },
  errores: {
    titulo: "Documentos listos", destacado: "a la primera",
    bajada: "Un control previo puede avisar si una solicitud llega incompleta, duplicada o con montos distintos.",
    reunion: "Revisemos un documento que volvió con observaciones y dónde validar ese dato.",
    pasos: [
      idea("Lectura de documentos", "Extraemos campos y los enlazamos a la página de origen."),
      idea("Control de diferencias", "Comparamos montos, fechas e identificadores con la solicitud original."),
      idea("Corrección dirigida", "Preparamos un aviso con los campos que requieren revisión."),
    ], indicador: "Documentos devueltos por cada 100 solicitudes",
  },
  datos: {
    titulo: "Una sola vista", destacado: "por solicitud",
    bajada: "Dos áreas pueden seguir el mismo caso aunque una trabaje en planillas y la otra en un sistema.",
    reunion: "Sigamos una solicitud entre dos áreas y veamos qué dato permite conectarlas.",
    pasos: [
      idea("Integración de registros", "Vinculamos archivos y sistemas por número de solicitud."),
      idea("Historial compartido", "Mostramos el estado, el responsable y la última actualización de cada área."),
      idea("Aviso de diferencias", "Señalamos las solicitudes que aparecen cerradas en un solo sistema."),
    ], indicador: "Tiempo necesario para confirmar el estado de una solicitud",
  },
};

function ejemploRubro(tema: Objetivo, sector: Sector) {
  const enfoque = enfoques[sector.slug];
  const nombre = enfoque[tema];
  const caso = sector.casos.find(c => c.tema === nombre)!;
  return { caso, ficha: fichas[nombre], indicador: tema === "tiempo" ? enfoque.reloj : caso.indicador };
}

function demo(sector: Sector, caso: Caso) {
  if (caso.tema === "Reemplazos" || caso.tema === "Desvíos térmicos" || caso.tema === "Lotes por vencer") {
    return sector.recurso;
  }
}

export function proponer(tema: Tema, sector?: Sector): Propuesta {
  const perfil = sector ? enfoques[sector.slug] : general;
  if (tema === "explorar") {
    const alternativas = (["tiempo", "errores", "datos"] as const).map(t =>
      sector ? ejemploRubro(t, sector).ficha.solucion : otras[t].pasos[0]);
    return {
      titulo: "Tres ideas", destacado: "para conversar",
      bajada: "Podemos partir por la tarea que más tiempo le quita a tu equipo.",
      reunion: "Cuéntanos cómo es un día de trabajo. Elijamos una mejora que valga la pena probar.",
      pasos: [alternativas[0], alternativas[1], alternativas[2]],
      indicador: "Horas al mes que ocupa cada tarea, incluidas las correcciones",
    };
  }
  if (tema !== "tiempo" && tema !== "errores" && tema !== "datos") return asesoria(tema, perfil);
  if (!sector) return otras[tema];
  const { caso, ficha: f, indicador } = ejemploRubro(tema, sector);
  return {
    titulo: f.titulo, destacado: f.destacado, bajada: f.bajada, reunion: f.reunion,
    pasos: [f.solucion, f.integracion, f.complemento], indicador, demo: demo(sector, caso),
  };
}

// El servicio principal responde al caso elegido. Los apoyos siguen las prioridades
// de madurez, incluso cuando se omiten preguntas o se necesita control antes de probar.
export function propuestaCaso(sector: Sector, caso: Caso, prioridades: Prioridad[],
  datos: number | null, medicion: number | null, ia: number | null): Propuesta {
  const f = fichas[caso.tema as keyof typeof fichas];
  const insumos = caso.datos.replace(/^[A-Z](?=[a-záéíóú])/u, letra => letra.toLowerCase());
  function servicio(p: Prioridad): Idea {
    switch (p.tipo) {
      case "caso": return f.solucion;
      case "datos":
        if (datos === 0) return idea("Registro en el punto de origen",
          "Diseñamos un formulario breve para registrar " + insumos + ".");
        if (datos === null) return idea("Mapa de información",
          "Revisamos contigo dónde encontrar " + insumos + ".");
        if (caso.tema === "Carga extraviada") return idea("Planillas y sistemas conectados",
          "Unimos las lecturas del pallet y los traslados por código. Marcamos los movimientos que no coinciden.");
        return f.integracion;
      case "control":
        if (ia === 1 && caso.tema === "Carga extraviada") return idea("Consultas con IA",
          "Con TI limitamos el acceso por rol y hacemos que cada respuesta cite la lectura que la respalda.");
        if (ia === 1) return idea("IA con permisos definidos",
          "Acordamos con TI qué cuentas pueden consultar los registros y qué datos quedan fuera de la IA.");
        return idea("Cuándo intervenir", "Configuramos una regla de revisión. " + caso.limite);
      case "medicion": return medicion === 1
        ? idea("Comparación de resultados", "Usamos tu indicador de cierre para comparar períodos de volumen similar con y sin el cambio.")
        : idea("Medición inicial", "Medimos el proceso actual y repetimos los mismos casos con la propuesta para estimar la diferencia.");
      case "respaldo": return idea("Plan de respaldo", "Ensayamos cómo continuar si la IA falla y dejamos el procedimiento al equipo.");
      case "prueba": return idea("Prueba sin datos sensibles", "Comparamos una versión con IA y otra sin ella para ver si compensa el costo de revisión.");
      case "retorno": return idea("Estimación de ahorro", "Descontamos del beneficio el costo de integrar, revisar y mantener la solución.");
    }
  }
  const pasos = prioridades.map(p => ({ ...servicio(p), motivo: p.motivo, enlace: p.enlace }));
  return {
    titulo: f.titulo, destacado: f.destacado, bajada: f.bajada, reunion: f.reunion,
    pasos: [pasos[0], pasos[1], pasos[2]], indicador: caso.indicador, demo: demo(sector, caso),
  };
}
