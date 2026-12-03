/**
 * Catálogo de servicios 2027 — única fuente de verdad para portada, brochure y
 * datos estructurados. Precios netos + IVA, facturados por 0KBOT CONSULTING SPA.
 * Aprobado por Diego el 3-dic-2026 (encargo #575, D2; optimización a 60 UF de
 * lista y 5 cupos de lanzamiento en total hasta el 31-ene-2027).
 */
export type Servicio = {
  slug: string;
  paso: string;
  nombre: string;
  /** Una línea, en lenguaje simple, para la portada. */
  corto: string;
  queTeLlevas: string;
  plazo: string;
  lista: string;
  lanzamiento: string | null;
  destacado?: boolean;
};

export const CUPOS_LANZAMIENTO = 5;
export const FIN_LANZAMIENTO = "31 de enero de 2027";

export const SERVICIOS: Servicio[] = [
  {
    slug: "radiografia",
    corto: "Miramos tu operación y te decimos qué mejorar primero.",
    paso: "Partir",
    nombre: "Diagnóstico de tu operación",
    queTeLlevas:
      "3 procesos mapeados, sus cuellos de botella, 5 mejoras priorizadas con esfuerzo y beneficio, un plan de 90 días y dónde hay una decisión que vale la pena optimizar.",
    plazo: "5 a 7 días",
    lista: "$490.000",
    lanzamiento: "$290.000",
  },
  {
    slug: "diseno-a-medida",
    corto: "El plano completo de tu solución, listo para construir.",
    paso: "Diseñar",
    nombre: "Diseño de solución a medida",
    queTeLlevas:
      "Flujo actual y propuesto, modelo de datos, maquetas navegables, historias con criterios de aceptación, riesgos de datos personales y hoja de ruta con presupuesto. Lo construye quien tú elijas.",
    plazo: "2 a 3 semanas",
    lista: "30 UF",
    lanzamiento: "20 UF",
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
    lista: "$590.000",
    lanzamiento: "$390.000",
  },
  {
    slug: "automatizacion",
    corto: "Ese proceso repetitivo, funcionando solo.",
    paso: "Construir",
    nombre: "Automatización de un proceso",
    queTeLlevas:
      "Un flujo andando en Power Automate o n8n, con IA donde aporta, revisión humana antes de enviar, registro de lo que hizo y 15 días de ajustes.",
    plazo: "2 a 3 semanas",
    lista: "$890.000",
    lanzamiento: "$590.000",
  },
  {
    slug: "tablero",
    corto: "Tus números al día, sin armarlos a mano.",
    paso: "Construir",
    nombre: "Informe o tablero automático",
    queTeLlevas:
      "Un informe que se arma solo desde hasta 3 fuentes, con cifras calculadas por código y comentario ejecutivo redactado por IA y revisado.",
    plazo: "1 a 2 semanas",
    lista: "$690.000",
    lanzamiento: "$450.000",
  },
  {
    slug: "optimizacion",
    corto: "La mejor forma de organizar turnos, rutas o producción.",
    paso: "Optimizar",
    nombre: "Planificación óptima",
    queTeLlevas:
      "Tu decisión escrita en lenguaje de negocio, el modelo resuelto con un solver abierto, una herramienta que tu equipo usa y la comparación contra tu plan real con tus datos.",
    plazo: "3 a 4 semanas",
    lista: "60 UF",
    lanzamiento: "30 UF",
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
    lista: "80 UF",
    lanzamiento: "55 UF",
  },
  {
    slug: "planificador-operado",
    corto: "Seguimos contigo cada semana.",
    paso: "Sostener",
    nombre: "Acompañamiento mensual",
    queTeLlevas:
      "Volvemos a correr el modelo cada semana con tus datos nuevos, ajustamos reglas y te enviamos el plan; o mantenemos tu bot, flujo o tablero.",
    plazo: "Mensual",
    lista: "Desde 5 UF/mes",
    lanzamiento: null,
  },
];

/** Cinco puertas de entrada para la portada (auditoría R3: menos catálogo, plazo visible). */
export type Puerta = { icono: string; nombre: string; corto: string; plazo: string; desde: string };
export const PUERTAS_PORTADA: Puerta[] = [
  { icono: "radiografia", nombre: "Diagnóstico de tu operación", corto: "Qué mejorar primero, con un plan de 90 días.", plazo: "5 a 7 días", desde: "$290.000" },
  { icono: "diseno-a-medida", nombre: "Diseño de solución a medida", corto: "El plano completo de tu solución, listo para construir.", plazo: "2 a 3 semanas", desde: "20 UF" },
  { icono: "automatizacion", nombre: "Automatización", corto: "Un proceso, un tablero o tu atención por WhatsApp, funcionando solos.", plazo: "1 a 3 semanas", desde: "$390.000" },
  { icono: "optimizacion", nombre: "Planificación óptima", corto: "Turnos, rutas o producción organizados al menor costo.", plazo: "3 a 4 semanas", desde: "30 UF" },
  { icono: "gemelo-de-proceso", nombre: "Simulador de cambios", corto: "Prueba un cambio en tu operación antes de hacerlo.", plazo: "4 a 6 semanas", desde: "55 UF" },
];
