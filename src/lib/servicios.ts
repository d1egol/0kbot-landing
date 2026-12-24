/**
 * Catálogo de servicios 2027 — única fuente de verdad para portada, brochure y
 * datos estructurados. Precios netos + IVA, facturados por 0KBOT CONSULTING SPA.
 * Alineado con las decisiones de Diego del 3 y 4-dic-2026 (PLAN-V2.1 v4 §9):
 * sin precios comparativos tachados, diagnóstico versión breve (1 proceso, 3 frentes de
 * ahorro, 100 % descontable a 30 días y garantía de devolución del anticipo),
 * 3 cupos de diagnóstico en diciembre dentro de 5 cupos al 31-ene-2027,
 * ordenado de menor a mayor compromiso.
 */
export type Servicio = {
  slug: string;
  paso: string;
  nombre: string;
  /** Una línea, en lenguaje simple, para la portada. */
  corto: string;
  queTeLlevas: string;
  plazo: string;
  precio: string;
  destacado?: boolean;
};

export const CUPOS_DIAGNOSTICO_DICIEMBRE = 3;
export const CUPOS_LANZAMIENTO = 5;
export const FIN_LANZAMIENTO = "31 de enero de 2027";

export const CONDICIONES_DIAGNOSTICO =
  "El diagnóstico es 100 % descontable si avanzas en 30 días. Al contratar el proyecto en ese plazo, restamos del precio lo que pagaste por el diagnóstico. Si a la fecha pactada falta algún entregable comprometido, no cobramos el saldo y hacemos la devolución del anticipo.";
const RESUMEN_DIAGNOSTICO =
  "Un proceso mapeado, al menos 3 frentes de ahorro potencial en pesos y una propuesta a precio cerrado.";

export const SERVICIOS: Servicio[] = [
  {
    slug: "radiografia",
    corto: RESUMEN_DIAGNOSTICO,
    paso: "Partir",
    nombre: "Diagnóstico de tu operación",
    queTeLlevas:
      "Mapeamos tu proceso clave, cuantificamos al menos tres frentes de ahorro potencial en pesos con supuestos que puedes recalcular y te entregamos una propuesta a precio cerrado. " + CONDICIONES_DIAGNOSTICO,
    plazo: "5 a 7 días hábiles",
    precio: "$290.000",
    destacado: true,
  },
  {
    slug: "bot-whatsapp",
    corto: "Responde, agenda y recuerda las horas por ti.",
    paso: "Construir",
    nombre: "Bot de WhatsApp para agendar",
    queTeLlevas:
      "Responde preguntas frecuentes, agenda, reagenda y recuerda la hora el día antes; pasa a una persona cuando no sabe. Manual y capacitación de tu equipo.",
    plazo: "7 a 10 días hábiles",
    precio: "$390.000",
  },
  {
    slug: "tablero",
    corto: "Tus números al día, sin armarlos a mano.",
    paso: "Construir",
    nombre: "Informe o tablero automático",
    queTeLlevas:
      "Un informe que se arma solo desde hasta 3 fuentes, con cifras calculadas por código y comentario ejecutivo redactado por IA y revisado.",
    plazo: "1 a 2 semanas",
    precio: "$450.000",
  },
  {
    slug: "automatizacion",
    corto: "Ese proceso repetitivo, funcionando solo.",
    paso: "Construir",
    nombre: "Automatización de un proceso",
    queTeLlevas:
      "Un flujo andando en Power Automate o n8n, con IA donde aporta, revisión humana antes de enviar, registro de lo que hizo y 15 días de ajustes.",
    plazo: "2 a 3 semanas",
    precio: "$590.000",
  },
  {
    slug: "diseno-a-medida",
    corto: "El plano completo de tu solución, listo para construir.",
    paso: "Diseñar",
    nombre: "Diseño de solución a medida",
    queTeLlevas:
      "Flujo actual y propuesto, modelo de datos, maquetas navegables, historias con criterios de aceptación, riesgos de datos personales y hoja de ruta con presupuesto. Lo construye quien tú elijas.",
    plazo: "2 a 3 semanas",
    precio: "20 UF",
  },
  {
    slug: "optimizacion",
    corto: "La mejor forma de organizar turnos, rutas o producción.",
    paso: "Optimizar",
    nombre: "Planificación óptima",
    queTeLlevas:
      "Tu decisión escrita en lenguaje de negocio, el modelo resuelto con un solver abierto, una herramienta que tu equipo usa y la comparación contra tu plan real con tus datos.",
    plazo: "3 a 4 semanas",
    precio: "30 UF",
    destacado: true,
  },
  {
    slug: "gemelo-de-proceso",
    corto: "Prueba un cambio en tu operación antes de hacerlo.",
    paso: "Simular",
    nombre: "Simulador de cambios",
    queTeLlevas:
      "Una simulación de tu proceso calibrada con datos históricos para probar escenarios antes de invertir: más personas, otra regla, más demanda. Parte revisando si tus datos alcanzan; si no, te lo decimos antes de seguir.",
    plazo: "4 a 6 semanas",
    precio: "55 UF",
  },
  {
    slug: "planificador-operado",
    corto: "Seguimos contigo cada semana.",
    paso: "Sostener",
    nombre: "Acompañamiento mensual",
    queTeLlevas:
      "Volvemos a correr el modelo cada semana con tus datos nuevos, ajustamos reglas y te enviamos el plan; o mantenemos tu bot, flujo o tablero.",
    plazo: "Mensual",
    precio: "Desde 5 UF/mes",
  },
];

/** Cinco puertas de entrada para la portada, ordenadas de menor a mayor compromiso. */
export type Puerta = {
  slug: string;
  icono: string;
  nombre: string;
  corto: string;
  detalle: string;
  plazo: string;
  desde: string;
  /** true cuando el precio es fijo (no «desde»): se muestra «precio fijo» y «+ IVA». */
  precioFijo?: boolean;
  badge?: string;
};

export const PUERTAS_PORTADA: Puerta[] = [
  {
    slug: "radiografia",
    icono: "radiografia",
    nombre: "Diagnóstico de tu operación",
    corto: RESUMEN_DIAGNOSTICO,
    detalle:
      CONDICIONES_DIAGNOSTICO,
    plazo: "5 a 7 días hábiles",
    desde: "$290.000",
    precioFijo: true,
    badge: `${CUPOS_DIAGNOSTICO_DICIEMBRE} cupos en dic · 100 % descontable`,
  },
  {
    slug: "automatizacion",
    icono: "automatizacion",
    nombre: "Automatización",
    corto: "Bot de WhatsApp, tablero automático o un proceso funcionando solo con revisión humana.",
    detalle:
      "Bot de agenda desde $390.000, tablero automático desde $450.000 o flujo en Power Automate / n8n desde $590.000, con manual y capacitación.",
    plazo: "1 a 3 semanas",
    desde: "$390.000",
  },
  {
    slug: "diseno-a-medida",
    icono: "diseno-a-medida",
    nombre: "Diseño de solución a medida",
    corto: "El plano completo de tu solución, listo para construir.",
    detalle:
      "Flujos, modelo de datos, maquetas navegables, criterios de aceptación y presupuesto. Queda a tu nombre para construirlo con nosotros o con quien elijas.",
    plazo: "2 a 3 semanas",
    desde: "20 UF",
  },
  {
    slug: "optimizacion",
    icono: "optimizacion",
    nombre: "Planificación óptima",
    corto: "Turnos, rutas o producción organizados al menor costo, respetando tus reglas reales.",
    detalle:
      "Modelo matemático resuelto con solver abierto, planillas de uso diario para tu equipo y comparación directa contra tu plan actual con tus datos.",
    plazo: "3 a 4 semanas",
    desde: "30 UF",
  },
  {
    slug: "gemelo-de-proceso",
    icono: "gemelo-de-proceso",
    nombre: "Simulador de cambios",
    corto: "Prueba un cambio en tu operación antes de hacerlo.",
    detalle:
      "Simulación calibrada con tus datos históricos para evaluar dotación, reglas o demanda antes de invertir. Revisamos primero si tus datos alcanzan.",
    plazo: "4 a 6 semanas",
    desde: "55 UF",
  },
];
