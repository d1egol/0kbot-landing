export const procesos = [
  {
    slug: "reportes", nombre: "Reportes",
    tarea: "Reportes al mes",
    volumen: 80, minutos: 45, nuevo: 15,
    paso: "Conectar las planillas de cada área y generar el reporte con las últimas cifras disponibles.",
    control: "Reportes entregados a tiempo y correcciones después del cierre.",
  },
  {
    slug: "pedidos", nombre: "Pedidos",
    tarea: "Pedidos al mes",
    volumen: 600, minutos: 12, nuevo: 7,
    paso: "Registrar cada pedido una sola vez y avisar a bodega cuando falte stock o cambie la entrega.",
    control: "Pedidos completos en la fecha acordada y devoluciones por error.",
  },
  {
    slug: "atencion", nombre: "Atención",
    tarea: "Solicitudes al mes",
    volumen: 450, minutos: 16, nuevo: 10,
    paso: "Clasificar las solicitudes por tema y urgencia para derivarlas al equipo que puede resolverlas.",
    control: "Tiempo hasta la primera respuesta y casos que se vuelven a abrir.",
  },
  {
    slug: "facturas", nombre: "Facturas",
    tarea: "Facturas revisadas al mes",
    volumen: 240, minutos: 12, nuevo: 5,
    paso: "Comparar precio y cantidad con la orden de compra. Compras valida las diferencias antes de liberar el pago.",
    control: "Minutos por factura y diferencias que llegan al pago sin resolver.",
  },
  {
    slug: "abonos", nombre: "Abonos",
    tarea: "Abonos por conciliar al mes",
    volumen: 180, minutos: 10, nuevo: 4,
    paso: "Vincular el abono con las facturas pendientes. Si hay dos coincidencias, Tesorería decide antes de detener la cobranza.",
    control: "Tiempo por conciliación y avisos de cobro enviados después de recibir un pago.",
  },
] as const;

export function indiceProceso(hash: string) {
  return Math.max(0, procesos.findIndex(p => "#" + p.slug === hash));
}

export const limites = [100000, 1440, 1440, 1000000] as const;
export const minimos = [1, 1, 0, 0] as const;

export function fueraDeRango(n: number, i: number) {
  return !Number.isSafeInteger(n) || n < minimos[i] || n > limites[i];
}

export function estimar(volumen: number, minutos: number, nuevo: number, hora: number) {
  if ([volumen, minutos, nuevo, hora].some(fueraDeRango) || nuevo > minutos) return null;
  const actual = volumen * minutos / 60;
  const objetivo = volumen * nuevo / 60;
  const capacidad = volumen * (minutos - nuevo) / 60;
  return { actual, objetivo, capacidad, valor: Math.round(capacidad * hora) };
}

