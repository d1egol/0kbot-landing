import { enPrimera, hora, lista, pallets } from "./frio";

// El sensor mide el aire. Los registros de entrada y salida identifican la carga presente.
const presentes = (minuto: number) => lista(pallets.filter(p => enPrimera(p, minuto)));

export const casosSensor = {
  frio: {
    nombre: "Frío", foto: "frio", alt: "Sensor en la entrada de una cámara frigorífica",
    punto: ["86%", "22%"], fuente: "Sensor de aire", lugar: "Cámara 1",
    unidad: "°C", max: 8, paso: 0.5, normal: 3, ejemplo: 5.5, limite: 4, inclusivo: false,
    lectura: "Temperatura del aire",
    normalTexto: "El aire está en rango.", deteccion: "El aire supera los 4 °C.",
    equipo: "Calidad",
    contexto: "El pallet A salió a las 08:15. El B sigue en la cámara de frío.",
    persona: "Calidad decide si libera el despacho.",
    url: "/demos/cadena-de-frio", enlace: "Seguir el lote",
  },
  packing: {
    nombre: "Packing", foto: "agro", alt: "Cámara de visión sobre una cinta de manzanas",
    punto: ["65%", "43%"], fuente: "Cámara de visión", lugar: "Línea 1",
    unidad: "s", max: 90, paso: 1, normal: 12, ejemplo: 45, limite: 30, inclusivo: true,
    lectura: "Tiempo sin detectar fruta",
    normalTexto: "La pausa aún es breve.", deteccion: "La cámara no ve fruta en la cinta.",
    equipo: "El jefe de turno",
    contexto: "El turno está activo. Una pausa programada no genera esta alerta.",
    persona: "El operador confirma la causa de la pausa.",
    url: "/servicios/videoanalitica", enlace: "Ajustar el tiempo de aviso",
  },
  bodega: {
    nombre: "Bodega", foto: "sensor", alt: "Contador óptico junto a las cajas de una cinta",
    punto: ["49%", "50%"], fuente: "Contador óptico", lugar: "Salida 2",
    unidad: "cajas", max: 10, paso: 1, normal: 3, ejemplo: 8, limite: 6, inclusivo: true,
    lectura: "Cajas pendientes de retiro",
    normalTexto: "Hay espacio en la salida.", deteccion: "Hay suficientes cajas para un retiro.",
    equipo: "Despacho",
    contexto: "El contador suma las entradas y descuenta las cajas retiradas.",
    persona: "El supervisor asigna el retiro.",
    url: "/casos/bodegas-inventario", enlace: "Explorar el inventario",
  },
} as const;

export type CasoSensor = keyof typeof casosSensor;
export const opciones = Object.keys(casosSensor) as CasoSensor[];

export function estadoSensor(clave: CasoSensor, valor: number | null) {
  const c = casosSensor[clave];
  if (valor === null || !Number.isFinite(valor) || valor < 0 || valor > c.max) return "sin-senal";
  return valor > c.limite || (c.inclusivo && valor === c.limite) ? "alerta" : "normal";
}

export function formato(clave: CasoSensor, valor: number) {
  const unidad = clave === "bodega" && valor === 1 ? "caja" : casosSensor[clave].unidad;
  return valor.toLocaleString("es-CL") + " " + unidad;
}

export function disparador(clave: CasoSensor) {
  const lectura = formato(clave, casosSensor[clave].ejemplo);
  if (clave === "frio") return "Subir a " + lectura;
  if (clave === "packing") return "Simular " + lectura + " sin fruta";
  return "Acumular " + lectura;
}

// Cada cambio compara escenarios independientes, sin emitir órdenes ni acumular avisos.
export function pasosSensor(clave: CasoSensor, valor: number | null, alternativa = false, retiro = 0) {
  const c = casosSensor[clave];
  const estado = estadoSensor(clave, valor);
  if (valor === null || estado === "sin-senal") return {
    titulo: "Sin señal", detecta: "Falta una lectura válida.", aviso: "Mantenimiento recibe el punto sin señal.",
    accion: "Abre una revisión y suspende nuevas órdenes.",
    criterio: "El equipo verifica el dispositivo en terreno.",
  };
  if (clave === "bodega" && valor === 0 && retiro > 0) return {
    titulo: "Retirado", detecta: "La salida 2 quedó libre.", aviso: "Despacho recibe la confirmación.",
    accion: "Cierra la orden de " + formato(clave, retiro) + ".", criterio: "El retiro queda registrado en el inventario.",
  };
  if (estado === "normal") return {
    titulo: "En rango", detecta: c.normalTexto, aviso: "Sin avisos al equipo.",
    accion: "Guarda la lectura en el historial.", criterio: c.contexto,
  };
  if (clave === "frio") {
    const min = alternativa ? 10 : 20;
    const carga = presentes(min);
    return {
      titulo: "Alerta", detecta: c.deteccion,
      aviso: c.equipo + " recibe el registro de las " + hora(min) + ".",
      accion: alternativa ? "Marca los pallets " + carga + " para revisión." : "Marca el pallet " + carga + " para revisión.",
      criterio: "El A salió a las 08:15. " + c.persona,
      comparar: alternativa ? "Probar a las 08:20" : "Probar a las 08:10",
    };
  }
  if (clave === "packing") return alternativa ? {
    titulo: "Pausa prevista", detecta: "La pausa coincide con el plan de turno.",
    aviso: "Sin aviso al jefe de turno.", accion: "Registra una pausa programada.",
    criterio: "El tramo queda fuera del tiempo de detención imprevista.", comparar: "Volver al turno activo",
  } : {
    titulo: "Alerta", detecta: c.deteccion, aviso: c.equipo + " recibe una imagen.",
    accion: "Registra la pausa y mide su duración.", criterio: c.persona, comparar: "Probar pausa programada",
  };
  return {
    titulo: "Alerta", detecta: c.deteccion, aviso: c.equipo + " recibe el conteo de la salida 2.",
    accion: "Crea una orden de retiro por " + formato(clave, valor) + ".", criterio: c.persona,
    comparar: "Simular retiro",
  };
}
