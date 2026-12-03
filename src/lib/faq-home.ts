/**
 * Preguntas frecuentes de la portada. Única fuente para el acordeón y el
 * JSON-LD FAQPage de page.tsx (así no se contradicen).
 */
export type PreguntaFAQ = {
  pregunta: string;
  respuesta: string;
  cta?: { label: string; href: string };
};

export const FAQ_HOME: PreguntaFAQ[] = [
  {
    pregunta: "¿Cuánto cuesta trabajar con 0kbot?",
    respuesta:
      "Todos los servicios tienen precio fijo, neto más IVA: la radiografía de sistema desde $290.000, la automatización de un proceso desde $590.000, el diseño de solución a medida desde 20 UF y la prueba de valor de optimización desde 30 UF (precios de lanzamiento, 5 cupos hasta el 31 de enero de 2027). La conversación inicial de 30 minutos no tiene costo.",
  },
  {
    pregunta: "¿Qué es optimizar una decisión con matemática?",
    respuesta:
      "Es escribir la decisión como un modelo: qué se decide (por ejemplo, cuántas personas en cada turno), qué se busca (el menor costo) y qué reglas no se pueden romper (demanda, descansos, jornada). Un solver encuentra la mejor combinación entre miles. A diferencia de un chatbot, el resultado se puede revisar y repetir.",
    cta: { label: "Prueba el optimizador de turnos", href: "/demos/turnos" },
  },
  {
    pregunta: "Ya existen softwares de turnos o rutas. ¿Cuándo conviene un modelo propio?",
    respuesta:
      "Si tu caso es estándar, un software de mercado suele ser más barato y te lo vamos a decir. Un modelo propio conviene cuando tu operación tiene reglas que ese software no maneja: habilidades cruzadas, temporadas, calibres o destinos, contratos distintos, o varias decisiones que dependen entre sí.",
  },
  {
    pregunta: "¿Necesito tener mis datos ordenados?",
    respuesta:
      "No para partir. La radiografía revisa qué datos tienes y si alcanzan. Para optimizar o simular sí hacen falta algunos datos básicos (demanda, tiempos, costos); si no existen, el primer paso es empezar a registrarlos.",
  },
  {
    pregunta: "¿Trabajan con las herramientas que ya tengo?",
    respuesta:
      "Sí. Preferimos lo que ya pagas: Microsoft 365 y Power Platform, Google Workspace, Excel, WhatsApp. Y se puede integrar casi todo lo demás: ERP, CRM, facturación, bancos, e-commerce, GPS de flota, sensores o cualquier sistema con API o exportación. No revendemos licencias; si hace falta algo nuevo, lo pagas directo al proveedor.",
  },
  {
    pregunta: "¿Qué es un gemelo de proceso?",
    respuesta:
      "Una simulación de tu proceso —una bodega, un packing, una atención de público— calibrada con tus datos, para probar un cambio antes de hacerlo: qué pasa si sumas una persona, cambias una regla o sube la demanda. No necesita sensores; parte con los registros que ya tienes.",
  },
  {
    pregunta: "¿Qué pasa con mis datos y la IA?",
    respuesta:
      "Firmamos confidencialidad. Los datos personales o sensibles se anonimizan o se procesan en equipos locales, sin subirlos a servicios de IA en la nube. La IA propone y una persona de tu equipo decide.",
  },
];
