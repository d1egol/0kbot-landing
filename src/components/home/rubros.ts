// Ejemplos de trabajo posible. No corresponden a implementaciones de clientes.
export const enfoques = [
  ["proceso", "Dónde se pierde tiempo"],
  ["gemelo", "Qué probar antes de invertir"],
  ["video", "Qué pueden detectar tus cámaras"],
  ["automatizacion", "Qué tarea delegar"],
] as const;

type Problema = {
  tema: string;
  reunion: string;
  problema: string;
} & Record<(typeof enfoques)[number][0], string>;

export type Rubro = {
  slug: string;
  ruta: string;
  medicion: string;
  nombre: string;
  problemas: readonly [Problema, ...Problema[]];
};

export const rubros: readonly Rubro[] = [
  {
    slug: "logistica",
    ruta: "/industria/logistica",
    medicion: "Registra llegada, ingreso a andén y salida por camión. Compara la espera por franja horaria antes de sumar otro andén.",
    nombre: "Logística y puertos",
    problemas: [
      {
        tema: "Camiones en fila",
        reunion: "Comparemos la hora de llegada de un camión con la de ingreso al andén para ubicar la primera espera.",
        problema: "¿Por qué hay camiones en fila si quedan andenes libres?",
        proceso: "Medimos cuánto tarda cada paso, desde el control de acceso hasta la descarga.",
        gemelo: "Simulamos el patio con datos de llegada y descarga para probar otros horarios de citación.",
        video: "Contamos camiones en espera y medimos cuánto tiempo se ocupa cada andén.",
        automatizacion: "Si una descarga se atrasa, actualizamos la agenda y avisamos al siguiente transportista.",
      },
      {
        tema: "Carga extraviada",
        reunion: "Sigamos un pallet desde su última ubicación confirmada y veamos dónde se perdió el registro.",
        problema: "¿Por qué cuesta encontrar la carga cuando llega el camión?",
        proceso: "Seguimos un pallet desde su ingreso hasta el retiro y ubicamos dónde se pierde el registro de su posición.",
        gemelo: "Recreamos el patio con movimientos reales para comparar zonas de acopio y distancias de retiro.",
        video: "Contrastamos los códigos visibles de los pallets con la zona donde se descargaron.",
        automatizacion: "Al mover una unidad, actualizamos su ubicación y avisamos si quedó fuera del sector asignado.",
      },
      {
        tema: "Errores de envío",
        reunion: "Revisemos una guía y lo que salió de bodega para identificar el primer punto de control.",
        problema: "¿Cómo termina un pedido en el camión equivocado?",
        proceso: "Revisamos cómo se asignan las puertas y en qué momento se valida el destino de cada pedido.",
        gemelo: "Probamos distintas asignaciones de puertas con las rutas del día para evitar cruces de carga.",
        video: "Leemos las etiquetas visibles al cargar y señalamos los bultos que no coinciden con la ruta.",
        automatizacion: "Antes de cerrar el despacho, cruzamos los bultos escaneados con la guía y pedimos revisar las diferencias.",
      },
    ],
  },
  {
    slug: "agro",
    ruta: "/industria/agroindustria",
    medicion: "Sigue un lote desde la recepción hasta el frío. Mide minutos de espera y porcentaje de descarte por variedad y turno.",
    nombre: "Agroindustria y packing",
    problemas: [
      {
        tema: "Fruta en espera",
        reunion: "Sigamos un lote desde que llega al packing hasta que entra a frío. Veamos en qué tramo espera.",
        problema: "¿Dónde se acumula la fruta y por qué se atrasa el despacho?",
        proceso: "Seguimos un lote desde la recepción hasta el frío para ubicar esperas y registros duplicados.",
        gemelo: "Con el volumen de cosecha y el ritmo de cada línea, simulamos cómo repartir la fruta entre turnos.",
        video: "Detectamos cajas acumuladas en la cinta y señalamos el tramo donde se detiene el flujo.",
        automatizacion: "Vinculamos lote, pallet y despacho para avisar si falta fruta para completar un pedido.",
      },
      {
        tema: "Mezcla de lotes",
        reunion: "Reconstruyamos un cambio de lote y revisemos qué lectura permitiría detectar una mezcla.",
        problema: "¿En qué punto se mezclan lotes de distintos productores?",
        proceso: "Levantamos el recorrido de cada lote y revisamos qué pasa con las etiquetas al cambiar de línea.",
        gemelo: "Con los tiempos de cada línea, simulamos secuencias de producción que separen los lotes.",
        video: "Revisamos si quedan cajas del lote anterior en la cinta antes de iniciar el siguiente.",
        automatizacion: "Vinculamos cada caja con su productor y alertamos si dos lotes incompatibles llegan al mismo pallet.",
      },
      {
        tema: "Fruta dañada",
        reunion: "Veamos una muestra de fruta y acordemos con Calidad qué defectos vale la pena detectar.",
        problema: "¿Dónde se golpea la fruta antes de llegar a la caja?",
        proceso: "Comparamos muestras a la entrada y salida de cada etapa para acotar el origen del daño.",
        gemelo: "Modelamos las velocidades de las cintas y los puntos de caída para probar ajustes sin detener el packing.",
        video: "Localizamos caídas y choques entre piezas de fruta en los traspasos de una cinta a otra.",
        automatizacion: "Si sube el descarte de un lote, enviamos a calidad el registro de la línea y la hora para investigar.",
      },
    ],
  },
  {
    slug: "acuicultura",
    ruta: "/industria/acuicultura",
    medicion: "Compara kilos programados y recibidos por hora con la capacidad de proceso. Ubica el primer tramo donde se acumula producto.",
    nombre: "Acuicultura",
    problemas: [
      {
        tema: "Planta saturada",
        reunion: "Comparemos una hora punta con la capacidad de la línea para identificar dónde se acumula producto.",
        problema: "¿Qué pasa si la planta recibe más cosecha de la que puede procesar?",
        proceso: "Revisamos cómo se coordinan centro, transporte y planta cuando cambia la hora de llegada.",
        gemelo: "Usamos los volúmenes por centro y la capacidad de planta para simular cosechas simultáneas.",
        video: "Medimos los tiempos de descarga y detectamos acumulaciones de contenedores en recepción.",
        automatizacion: "Al cambiar una entrega, actualizamos el programa de recepción y avisamos a los equipos de turno.",
      },
      {
        tema: "Alimento sobrante",
        reunion: "Contrastemos una entrega de alimento con el consumo observado y definamos qué medir.",
        problema: "¿En qué jaulas queda alimento sin consumir?",
        proceso: "Revisamos cómo se fija la ración, quién la ajusta y cómo se registra el sobrante por jaula.",
        gemelo: "Con datos de biomasa y consumo, comparamos escenarios de alimentación antes de modificar la pauta.",
        video: "Usamos imágenes submarinas para detectar pellets que pasan bajo la zona de alimentación.",
        automatizacion: "Consolidamos los registros por jaula y avisamos al encargado si el consumo se aleja de lo previsto.",
      },
      {
        tema: "Redes dañadas",
        reunion: "Revisemos un tramo inspeccionado para ver cómo registrar el hallazgo y su reparación.",
        problema: "¿Cómo saber qué tramos de red necesitan revisión?",
        proceso: "Revisamos la ruta de inspección y cómo se confirma que cada tramo observado quedó reparado.",
        gemelo: "Representamos las jaulas y sus inspecciones para probar recorridos con el tiempo de navegación disponible.",
        video: "Marcamos posibles roturas en los videos submarinos para que el equipo revise esos tramos.",
        automatizacion: "Creamos una orden por hallazgo confirmado y pedimos evidencia de la reparación antes de cerrarla.",
      },
    ],
  },
  {
    slug: "mineria",
    ruta: "/industria/mineria",
    medicion: "Separa las horas de detención en espera de permiso, traslado, reparación y prueba. Compara equipos del mismo tipo.",
    nombre: "Minería e industria",
    problemas: [
      {
        tema: "Paradas largas",
        reunion: "Tomemos una detención y separemos el tiempo de reparación de la espera por recursos.",
        problema: "¿Por qué se alargan las detenciones de planta?",
        proceso: "Reconstruimos la última detención para separar el tiempo de reparación de la espera por repuestos.",
        gemelo: "Simulamos la línea con datos de producción para comparar fechas de mantención y su efecto en la planta.",
        video: "Detectamos dónde deja de avanzar el material en la correa y marcamos el momento para revisarlo.",
        automatizacion: "Cruzamos las órdenes de trabajo con el inventario y avisamos qué repuestos faltan antes de la parada.",
      },
      {
        tema: "Equipos en fila",
        reunion: "Revisemos un ciclo de carga y veamos qué equipo espera y por qué.",
        problema: "¿Por qué hay camiones esperando en un frente y palas libres en otro?",
        proceso: "Medimos el ciclo de cada viaje y separamos las esperas en carguío, traslado y descarga.",
        gemelo: "Usamos tiempos de ciclo y disponibilidad de palas para simular otras asignaciones de camiones.",
        video: "Contamos los equipos que esperan en cada punto de carguío y medimos la duración de la fila.",
        automatizacion: "Cuando crece una cola, enviamos al despacho una alternativa de asignación para que la evalúe.",
      },
      {
        tema: "Pérdida de mineral",
        reunion: "Ubiquemos un punto de traspaso y acordemos cómo comprobar una alerta de derrame.",
        problema: "¿En qué traspasos se derrama el mineral?",
        proceso: "Recorremos los puntos de transferencia y cruzamos los reportes de derrames con los turnos y el caudal.",
        gemelo: "Simulamos cambios de caudal con los registros de las correas para ubicar puntos de sobrecarga.",
        video: "Detectamos material que cae fuera de la correa y guardamos el fragmento para revisar la causa.",
        automatizacion: "Registramos cada evento por equipo y generamos una solicitud de inspección si se repite en el mismo punto.",
      },
    ],
  },
  {
    slug: "comercio",
    ruta: "/industria/retail",
    medicion: "Contrasta el inventario en sistema con la disponibilidad en góndola. Mide cuánto tarda la reposición desde el primer aviso.",
    nombre: "Comercio y retail",
    problemas: [
      {
        tema: "Góndolas vacías",
        reunion: "Comparemos el stock en sistema con lo que encontró el cliente en góndola.",
        problema: "¿Por qué falta un producto en sala si hay stock en bodega?",
        proceso: "Seguimos la reposición desde la bodega hasta la góndola para saber dónde se retrasa.",
        gemelo: "Con ventas e inventario por tienda, simulamos qué productos se agotarían si cambia la demanda.",
        video: "Detectamos espacios vacíos en las góndolas y medimos cuánto tardan en volver a llenarse.",
        automatizacion: "Si hay unidades en bodega, asignamos la reposición. Si faltan, generamos una solicitud de compra.",
      },
      {
        tema: "Pedidos con error",
        reunion: "Sigamos un pedido desde la compra hasta la entrega para detectar dónde cambió.",
        problema: "¿Por qué llegan productos equivocados al cliente?",
        proceso: "Seguimos un pedido desde la lista de preparación hasta el embalaje y revisamos los cambios de producto.",
        gemelo: "Probamos otras ubicaciones en bodega para separar artículos parecidos sin alargar los recorridos.",
        video: "Comparamos el producto y la cantidad visibles en la mesa de embalaje con lo solicitado.",
        automatizacion: "Si el código leído no coincide con el pedido, pedimos una segunda revisión antes de emitir la etiqueta.",
      },
      {
        tema: "Filas en caja",
        reunion: "Revisemos una hora punta y qué señal permitiría abrir otra caja a tiempo.",
        problema: "¿Cuándo conviene abrir otra caja?",
        proceso: "Medimos cuánto demora cada tipo de compra e identificamos qué operaciones frenan la fila.",
        gemelo: "Simulamos distintas dotaciones con las ventas por hora y los tiempos de pago de cada tienda.",
        video: "Estimamos el largo de las filas y el tiempo de espera por caja sin identificar a los clientes.",
        automatizacion: "Avisamos al jefe de sala cuando la espera supera el límite acordado y le mostramos qué cajas puede habilitar.",
      },
    ],
  },
  {
    slug: "servicios",
    ruta: "/industria/salud",
    medicion: "Cruza horas ofrecidas, confirmadas y utilizadas por especialidad. Separa cancelaciones de inasistencias sin incluir la ficha clínica.",
    nombre: "Servicios y salud",
    problemas: [
      {
        tema: "Horas sin usar",
        reunion: "Comparemos una jornada de reservas con las atenciones realizadas y revisemos los cupos libres.",
        problema: "¿Por qué hay personas esperando y horas sin usar?",
        proceso: "Revisamos el recorrido desde la reserva hasta la atención para ubicar esperas y trámites repetidos.",
        gemelo: "Simulamos agendas con datos de asistencia y duración de las atenciones para ajustar los turnos.",
        video: "Medimos cuántas personas esperan en recepción sin identificar rostros ni grabar consultas.",
        automatizacion: "Confirmamos las citas por WhatsApp y ofrecemos las horas liberadas a la lista de espera.",
      },
      {
        tema: "Turnos sin cubrir",
        reunion: "Revisemos una ausencia y cómo encontrar un reemplazo que cumpla las reglas del turno.",
        problema: "¿Cómo cubrir una ausencia sin dejar otro punto sin atención?",
        proceso: "Revisamos cómo se informa una ausencia y dónde se demora la confirmación del reemplazo.",
        gemelo: "Simulamos ausencias con la demanda por franja y comparamos alternativas de cobertura entre sedes.",
        video: "Contamos los ingresos a las zonas de espera para estimar qué sedes necesitan refuerzo, sin identificar personas.",
        automatizacion: "Buscamos reemplazos disponibles según el rol y actualizamos el turno cuando la jefatura lo confirma.",
      },
      {
        tema: "Trámites lentos",
        reunion: "Sigamos una solicitud entre áreas y veamos qué aprobación concentra la espera.",
        problema: "¿Por qué una persona tiene que pasar por varias ventanillas?",
        proceso: "Seguimos una solicitud y marcamos los documentos que se piden más de una vez.",
        gemelo: "Comparamos el flujo actual con una recepción única usando los tiempos de cada trámite.",
        video: "Medimos la afluencia por ventanilla para ubicar filas recurrentes sin captar documentos ni identificar rostros.",
        automatizacion: "Reutilizamos los datos ya validados y derivamos cada solicitud al equipo que puede resolverla.",
      },
    ],
  },
];
