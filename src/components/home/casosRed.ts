export const areas = ["Clientes", "Proveedores", "Servicios", "RR. HH.", "Finanzas", "Operaciones"] as const;
export type Area = (typeof areas)[number];
type Destino = { area: Area; accion: string };
type Caso = {
  titulo: string;
  hitos: [string, string, string];
  invitacion: string;
  dato: string;
  color: string;
  entrada: string;
  destinos: [Destino, Destino];
};

// El mapa y el relato usan los mismos destinatarios para que coincidan al cambiar de área.
export const casos: Record<Area, Caso> = {
  Clientes: {
    titulo: "Un pedido por correo", dato: "Solicitud", color: "#65f4cc",
    hitos: ["Correo recibido", "Pedido revisado", "Stock revisado"],
    invitacion: "Conversemos sobre cómo responder a tus clientes a tiempo.",
    entrada: "La IA extrae productos y cantidades del correo. El pedido queda en tu sistema para revisión.",
    destinos: [
      { area: "Servicios", accion: "El equipo revisa los datos contra el correo original y pide lo que falta." },
      { area: "Operaciones", accion: "Bodega confirma el stock. Si faltan unidades, consulta al cliente antes de reservar el retiro." },
    ],
  },
  Proveedores: {
    titulo: "Una factura que no cuadra", dato: "Factura", color: "#ffd375",
    hitos: ["Diferencia detectada", "Compras revisa", "Pago pendiente"],
    invitacion: "Conversemos sobre cómo detectar diferencias en tus facturas.",
    entrada: "Al comparar la factura con la orden de compra, el sistema registra una diferencia de precio.",
    destinos: [
      { area: "Operaciones", accion: "Compras recibe ambos documentos con la diferencia marcada y pide la corrección." },
      { area: "Finanzas", accion: "El pago queda pendiente hasta que el equipo revisa y aprueba la factura corregida." },
    ],
  },
  Servicios: {
    titulo: "Una visita por reagendar", dato: "Reserva", color: "#d5acff",
    hitos: ["Cambio solicitado", "Horario disponible", "Visita confirmada"],
    invitacion: "Conversemos sobre cómo coordinar tu agenda.",
    entrada: "Una petición por WhatsApp queda vinculada a la reserva que el cliente quiere cambiar.",
    destinos: [
      { area: "RR. HH.", accion: "El equipo revisa la disponibilidad del personal para la nueva fecha." },
      { area: "Clientes", accion: "Atención ofrece los horarios disponibles y confirma la nueva reserva con el cliente." },
    ],
  },
  "RR. HH.": {
    titulo: "Un turno sin cobertura", dato: "Turno", color: "#ffac94",
    hitos: ["Ausencia informada", "Reemplazo elegido", "Turno cubierto"],
    invitacion: "Conversemos sobre cómo optimizar tus turnos.",
    entrada: "Una ausencia queda registrada en el calendario junto al turno que falta cubrir.",
    destinos: [
      { area: "Operaciones", accion: "La jefatura revisa quién puede cubrir el turno sin interrumpir los descansos." },
      { area: "Servicios", accion: "Cuando se confirma el reemplazo, el equipo recibe la nueva asignación." },
    ],
  },
  Finanzas: {
    titulo: "Un pago sin identificar", dato: "Abono", color: "#82e8ff",
    hitos: ["Abono recibido", "Factura identificada", "Cobro detenido"],
    invitacion: "Conversemos sobre cómo conciliar tus pagos.",
    entrada: "Tesorería registra un abono y busca facturas que coincidan con el monto y el cliente.",
    destinos: [
      { area: "Clientes", accion: "La persona a cargo de la cuenta confirma a qué factura corresponde el pago." },
      { area: "Servicios", accion: "Con el pago conciliado, el equipo reactiva el servicio y detiene los avisos de cobro." },
    ],
  },
  Operaciones: {
    titulo: "Un despacho atrasado", dato: "Pedido", color: "#ffabd5",
    hitos: ["Atraso informado", "Hora confirmada", "Pedido entregado"],
    invitacion: "Conversemos sobre cómo anticipar atrasos en tus despachos.",
    entrada: "El transportista avisa del atraso y se actualiza la hora estimada de entrega del pedido.",
    destinos: [
      { area: "Clientes", accion: "Atención informa el nuevo horario y confirma que el cliente pueda recibir el pedido." },
      { area: "Proveedores", accion: "El transportista recibe la confirmación y registra la entrega en el mismo pedido." },
    ],
  },
};


// La misma tarea debe acompañar a la persona hasta el simulador.
export const escenarios: Record<Area, string> = {
  Clientes: "pedidos", Proveedores: "facturas", Servicios: "atencion",
  "RR. HH.": "demo", Finanzas: "abonos", Operaciones: "pedidos",
};
