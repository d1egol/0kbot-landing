export const rutasServicio: Record<string, string> = {
  radiografia: "/servicios/levantamiento-de-procesos",
  automatizacion: "/automatizacion-procesos-chile",
  "diseno-a-medida": "/servicios/videoanalitica",
  optimizacion: "/servicios/optimizacion-de-turnos",
  "gemelo-de-proceso": "/servicios/gemelos-digitales",
};

export const guias = {
  "levantamiento-de-procesos": {
    titulo: "Levantamiento de procesos",
    imagen: "operacion",
    resumen: "Reconstruimos el recorrido de una solicitud. Identificamos quién la recibe, dónde espera y qué datos se vuelven a digitar.",
    pregunta: "¿Por qué una cotización tarda dos días si prepararla toma diez minutos?",
    pasos: [
      "Elige una cotización enviada y otra que volvió con errores. Recorre los correos y las planillas con quien hace el trabajo.",
      "Marca la hora de entrada, cada traspaso y la aprobación. Separa los minutos de trabajo del tiempo en espera.",
      "Si el atraso ocurre al pedir un código de producto, prueba pedirlo al inicio. Compara devoluciones antes de automatizar.",
    ],
    entrega: "Mapa del proceso actual y propuesto, responsables por etapa y una lista de mejoras ordenadas por esfuerzo e impacto.",
    prueba: "Calcular el costo del trabajo manual", destino: "/calculadora-roi", rubro: "comercio",
  },
  "gemelos-digitales": {
    titulo: "Gemelos digitales de procesos",
    imagen: "logistica",
    resumen: "Construimos una representación de tu operación con datos de demanda y capacidad para ensayar cambios antes de intervenir la planta.",
    pregunta: "¿Qué pasa si los camiones llegan media hora antes?",
    pasos: [
      "Relaciona las llegadas con el tiempo de descarga y la disponibilidad de andenes. Incorpora turnos, pausas y excepciones.",
      "Reserva una jornada conocida para comprobar si la simulación reproduce sus filas. Si el error cambia la decisión, revisa el modelo.",
      "Ensaya citas escalonadas y un andén adicional con la misma demanda. Contrasta esperas, utilización y costo. Define cada cuánto actualizar los datos.",
    ],
    entrega: "Modelo con supuestos explícitos, escenarios comparables y límites de uso. La simulación inicial puede evolucionar a un gemelo conectado a tus sistemas.",
    prueba: "Explorar el simulador de operación", destino: "/simulador", rubro: "logistica",
  },
  videoanalitica: {
    titulo: "Videoanalítica para operaciones",
    imagen: "agro",
    resumen: "Convertimos imágenes de una zona de trabajo en conteos, tiempos y alertas para que el equipo pueda intervenir donde se forma una fila.",
    pregunta: "¿Cómo detectar una línea detenida sin identificar personas?",
    pasos: [
      "Delimita la zona de paso de las cajas y acuerda qué pausa amerita atención. Revisa permisos y encuadre antes de usar imágenes.",
      "Contrasta el conteo con una muestra manual en distintos turnos. Incluye reflejos, cajas superpuestas y cambios de iluminación.",
      "Prueba el aviso en silencio. Cuenta detenciones omitidas y falsas alarmas. Define quién valida cada evento y cuánto tiempo conservar los datos.",
    ],
    entrega: "Prueba acotada a una zona, matriz de errores, criterio de alerta y propuesta de integración con el sistema de operación.",
    prueba: "Ver el caso de una línea de packing", destino: "/industria/agroindustria", rubro: "mineria",
  },
  "optimizacion-de-turnos": {
    titulo: "Optimización de turnos y recursos",
    imagen: "servicios",
    resumen: "Comparamos alternativas de cobertura para distribuir personas y recursos entre puestos, sedes y franjas horarias.",
    pregunta: "¿Se puede cubrir el viernes si falta una persona habilitada?",
    pasos: [
      "Anota por hora los puestos que deben cubrirse, las competencias necesarias y la disponibilidad. Valida las restricciones con el responsable de turnos.",
      "Separa requisitos obligatorios de preferencias. Si no hay solución, identifica el puesto sin cobertura antes de relajar una condición.",
      "Compara el plan actual con una alternativa usando horas descubiertas, cambios de sede y distribución de turnos. La jefatura revisa el resultado.",
    ],
    entrega: "Plan de asignación revisable, excepciones visibles y escenarios para evaluar ausencias o cambios de demanda.",
    prueba: "Probar el optimizador de turnos", destino: "/demos/turnos", rubro: "servicios",
  },
};
