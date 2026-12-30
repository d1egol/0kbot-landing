import { CONDICIONES_DIAGNOSTICO, CUPOS_DIAGNOSTICO_DICIEMBRE, CUPOS_LANZAMIENTO, FIN_LANZAMIENTO } from "./servicios";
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
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "Depende de lo que necesites, siempre con precio cerrado antes de partir. El diagnóstico operativo cuesta $290.000 + IVA, incluye un mapa del proceso y una propuesta cerrada. La primera conversación de 30 minutos no tiene costo. " +
      "El lanzamiento contempla " + CUPOS_LANZAMIENTO + " cupos en total hasta el " + FIN_LANZAMIENTO +
      ", incluidos los " + CUPOS_DIAGNOSTICO_DICIEMBRE + " cupos anunciados en diciembre. Confirma la disponibilidad. " + CONDICIONES_DIAGNOSTICO,
  },
  {
    pregunta: "¿Sirve para mi rubro?",
    respuesta:
      "Sí. Trabajamos a la medida de cada operación: logística, agro, acuicultura, minería, comercio, servicios y más. Lo que cambia son tus procesos; el método para ordenarlos es el mismo.",
  },
  {
    pregunta: "¿Tengo que cambiar mis sistemas?",
    respuesta:
      "No. Partimos con lo que ya usas —planillas, tu ERP, Microsoft 365 o Google, WhatsApp— y los conectamos. Si hace falta algo nuevo, te lo decimos y lo pagas directo al proveedor.",
  },
  {
    pregunta: "¿Qué inteligencia artificial usan?",
    respuesta:
      "Trabajamos con varios modelos —Claude, ChatGPT, Gemini, Grok y Microsoft Copilot— y con modelos locales que corren en tus propios equipos. Elegimos según la tarea, el costo y la sensibilidad de los datos, y hacemos que un modelo revise el trabajo de otro.",
  },
  {
    pregunta: "¿Qué pasa con mis datos?",
    respuesta:
      "Firmamos confidencialidad y tus datos siguen siendo tuyos. Lo sensible se anonimiza o se procesa en equipos locales, y una persona de tu equipo aprueba antes de que algo se ejecute.",
  },
  {
    pregunta: "¿Cuándo conviene esperar antes de automatizar?",
    respuesta: "Si el problema se resuelve cambiando una regla o si todavía falta un registro confiable, partimos por ahí. Comparamos el tiempo y los errores antes de recomendar una inversión.",
  },
  {
    pregunta: "¿Qué preparo para la primera reunión?",
    respuesta: "Elige una tarea frecuente y cuéntanos quién la hace, cuánto demora y cuándo falla. Con un ejemplo ficticio basta. No necesitamos acceso a tus sistemas.",
  },
  {
    pregunta: "¿Qué costos quedan después?",
    respuesta: "Depende de las licencias, el uso de los servicios y el soporte. En la propuesta revisamos contigo qué se paga una sola vez, qué se repite y quién mantendrá el proceso.",
  },
];
