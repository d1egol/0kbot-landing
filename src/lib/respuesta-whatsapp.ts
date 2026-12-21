export const casos = [
  { nombre: "Pedidos", mensaje: "¿Puedo retirar 12 cajas de cerezas hoy en Curicó?", origen: "Inventario de bodega",
    estados: ["Stock disponible", "Stock reservado", "Pedido repetido", "Sin conexión"] },
  { nombre: "Agenda", mensaje: "¿Tienen una visita técnica el jueves a las 10?", origen: "Agenda del equipo",
    estados: ["Hora libre", "Hora ocupada", "Sin conexión"] },
  { nombre: "Cotizaciones", mensaje: "¿Cuánto salen 12 cajas con entrega en Ñuñoa?", origen: "Catálogo y cobertura",
    estados: ["Precio vigente", "Tarifa vencida", "Fuera de cobertura"] },
] as const;

/** Las reservas y los bloqueos del ejercicio son conjuntos separados. */
export function inventario(reservas: number, bloqueos: number, solicitadas: number) {
  const fisicas = 24;
  if (![reservas, bloqueos, solicitadas].every(Number.isSafeInteger) || reservas < 0 ||
      bloqueos < 0 || reservas + bloqueos > fisicas || solicitadas <= 0) {
    throw new RangeError("Verifica las cantidades de inventario");
  }
  const disponible = fisicas - reservas - bloqueos;
  return {fisicas, disponible, faltan: Math.max(0,solicitadas-disponible)};
}

export type Resultado = {
  dato: string;
  respuesta: string;
  criterio: string;
  responsable: string;
  continuar?: { mensaje: string; respuesta: string; resultado: string };
};

export function resolver(caso: number, estado: number):Resultado {
  if (!casos[caso]?.estados[estado]) throw new RangeError("Escenario desconocido");
  if ((caso === 0 && estado === 3) || (caso === 1 && estado === 2)) {
    return {dato: "Sistema sin conexión · Lectura pendiente",
      respuesta: "No puedo comprobar la disponibilidad ahora. Dejé tu consulta al equipo para que la revise antes de confirmar.",
      criterio: "No usar datos antiguos. Mantener el mensaje pendiente hasta que una persona verifique la disponibilidad.",
      responsable: caso === 0 ? "Bodega" : "Coordinación"};
  }
  if (caso === 0) {
    if (estado===2) return {dato:"Referencia P-184 · Ya registrada",
      respuesta:"Ya recibimos ese pedido. ¿Quieres cambiar la cantidad o consultar el retiro?",
      criterio:"El folio ya existe en esta conversación verificada. Evitar otra reserva y aclarar la intención.", responsable:"Atención al cliente"};
    const reserva=estado===1?14:8;
    const {disponible,faltan}=inventario(reserva,2,12);
    const dato=`24 físicas − ${reserva} reservadas − 2 en revisión = ${disponible} disponibles`;
    if (faltan) return {dato,
      respuesta:`Hay ${disponible} cajas disponibles. ¿Te sirve un retiro parcial o prefieres que revisemos otra fecha para las 12?`,
      criterio:`Faltan ${faltan} cajas. No ofrecer el total ni modificar el pedido sin consultar.`, responsable:"Ventas",
      continuar:{mensaje:"Prefiero las 12 juntas. ¿Puede ser mañana?",respuesta:"Ventas revisará la próxima entrada de fruta y te propondrá una fecha para las 12 cajas.",resultado:"Ventas recibe la cantidad, la sucursal y la nueva fecha solicitada. No se reserva stock."}};
    return {dato,respuesta:"Hay 12 cajas para retirar en Curicó. ¿Quieres que solicite la reserva para hoy?",
      criterio:"La cantidad alcanza. Pedir confirmación antes de descontar existencias.",responsable:"Bodega",
      continuar:{mensaje:"Sí, quiero retirarlas después de las 16:00.",respuesta:"Recibí tu solicitud de 12 cajas para hoy después de las 16:00. Bodega te confirmará el retiro.",resultado:"Bodega recibe la solicitud con cantidad, sucursal y horario. Debe revalidar el stock antes de reservar."}};
  }
  if (caso===1) {
    const libre=estado===0;
    return {dato:libre?"Jueves · 10:00 disponible":"Jueves · 10:00 ocupada · 12:00 libre",
      respuesta:libre?"El jueves a las 10:00 está disponible. ¿En qué comuna sería la visita?":"Las 10:00 ya están reservadas. ¿Te sirve a las 12:00? ¿En qué comuna sería?",
      criterio:"Cruzar horario, cobertura y traslado antes de agendar.",responsable:"Coordinación",
      continuar:{mensaje:`Sí, a las ${libre?"10":"12"}:00 en Providencia.`,respuesta:"Gracias. Coordinación verificará el tiempo de traslado y te confirmará la visita.",resultado:"Coordinación recibe la comuna y el horario solicitado. La visita sigue pendiente de confirmación."}};
  }
  if (estado===0) return {dato:"12 × $8.000 + $5.000 de despacho",
    respuesta:"Las 12 cajas con despacho a Ñuñoa suman $101.000, IVA incluido. ¿Para qué día las necesitas?",
    criterio:"Usar la lista vigente y sumar el despacho una sola vez. El precio no garantiza stock.",responsable:"Ventas",
    continuar:{mensaje:"Para el viernes en la mañana.",respuesta:"Dejé la solicitud para el viernes en la mañana. Ventas revisará stock y horario de entrega.",resultado:"Ventas recibe el valor calculado, el destino y la fecha. La disponibilidad aún se debe validar."}};
  return estado===1 ? {dato:"Tarifa vencida · Precio por confirmar",
    respuesta:"Necesito confirmar el precio actualizado. Pasé a Ventas tu solicitud de 12 cajas para Ñuñoa.",
    criterio:"Una tarifa vencida requiere revisión. Conservar la cantidad y el destino.",responsable:"Ventas"} :
    {dato:"Ñuñoa · Sin reparto en esta ruta",
    respuesta:"Esta ruta no llega a Ñuñoa. ¿Te sirve retirar en bodega o prefieres que revisemos otro transporte?",
    criterio:"No cotizar con una tarifa de otra zona. Solicitar una alternativa al equipo.",responsable:"Distribución"};
}
