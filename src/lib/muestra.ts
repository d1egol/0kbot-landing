// Supuestos ilustrativos de un mismo pedido. Las tres etapas no se solapan.
export const pasosPedido = [
  { titulo: "Registro", dificultad: "Media · validar formatos de correo", hoy: 6, meta: 3,
    antes: "Ventas vuelve a escribir en el sistema lo que llegó por correo.",
    cambio: "Crear un borrador del pedido. Ventas confirma los productos y las cantidades.",
    control: "Pedidos corregidos tras la revisión" },
  { titulo: "Stock", dificultad: "Alta · conciliar reservas y bloqueos", hoy: 5, meta: 3,
    antes: "Bodega consulta varias planillas para saber qué queda disponible.",
    cambio: "Cruzar unidades y reservas. Si falta stock, pedir una decisión antes de prometer fecha.",
    control: "Pedidos confirmados sin stock suficiente" },
  { titulo: "Aviso", dificultad: "Baja · usar una confirmación existente", hoy: 4, meta: 3,
    antes: "El equipo pregunta por el retiro y escribe al cliente por separado.",
    cambio: "Preparar el aviso al confirmar el retiro y dejar las excepciones a cargo del equipo.",
    control: "Retiros que requieren un segundo aviso" },
] as const;

export function estimarPedido(volumen: number) {
  const minutos = (campo: "hoy" | "meta") => pasosPedido.reduce((total, p) => total + p[campo], 0);
  const hoy = minutos("hoy");
  const meta = minutos("meta");
  const horas = volumen * (hoy - meta) / 60;
  const valorHora = 8000;
  const inversion = 600000;
  const mensual = 40000;
  const capacidad = horas * valorHora;
  // Solo si todo el tiempo se convierte en gasto realmente evitable.
  const neto = capacidad - mensual;
  return { hoy, meta, horas, valorHora, capacidad, inversion, mensual,
    meses: neto > 0 ? inversion / neto : null };
}
