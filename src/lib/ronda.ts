// Versión para web del monitor de rondas de 0kbot Robots. Solo usa series de demostración.
// Una posición equivale a un segundo. Un vacío corta la racha, pero no borra la alerta.
export const regla = { alta: 50, baja: 48, confirmar: 2, recuperar: 3 } as const;

export const escenarios = {
  corte: { nombre: "Corte de señal", muestras: [53, 54, null, null, null, 47, 46, 45], inicio: 2 },
  pico: { nombre: "Pico breve", muestras: [54, 43], inicio: 0 },
  persistente: { nombre: "Alza sostenida", muestras: [52, 54, 55, 54, 47, 46, 45], inicio: 1 },
} as const;

export type Escenario = keyof typeof escenarios;
export const opciones = Object.keys(escenarios) as Escenario[];

export function reproducir(serie: readonly (number | null)[]) {
  let altas = 0, bajas = 0, abierta = false;
  let ultima: number | null = null;
  let origen = 0;
  return serie.map((muestra, segundo) => {
    const valor = muestra !== null && Number.isFinite(muestra) ? muestra : null;
    let evento: "confirmada" | "recuperada" | null = null;

    if (valor === null) {
      altas = bajas = 0;
    } else {
      origen = segundo;
      ultima = valor;
      if (!abierta) {
        altas = valor >= regla.alta ? altas + 1 : 0;
        if (altas === regla.confirmar) {
          abierta = true;
          evento = "confirmada";
        }
      } else {
        bajas = valor <= regla.baja ? bajas + 1 : 0;
        if (bajas === regla.recuperar) {
          abierta = false;
          altas = bajas = 0;
          evento = "recuperada";
        }
      }
    }
    const estado = valor === null ? "Sin señal" : abierta ? (bajas ? "Recuperando" : "Alerta")
      : altas ? "Verificando" : "En rango";
    return { segundo, valor, abierta, estado, evento, bajas, ultima, antiguedad: ultima === null ? null : segundo - origen };
  });
}

export type Lectura = ReturnType<typeof reproducir>[number];

export function explicar(p: Lectura) {
  if (p.valor === null) {
    const dato = p.ultima === null ? "Aún no hay lecturas." : "La última lectura fue de " + p.ultima + " °C hace " + p.antiguedad + " s.";
    return {
      titulo: p.abierta ? "La alerta sigue abierta." : "Faltan datos.",
      detalle: dato + (p.abierta ? " Faltan tres lecturas de recuperación." : " Se necesita una nueva lectura."),
    };
  }
  if (p.evento === "recuperada") return {
    titulo: "La señal volvió a rango.",
    detalle: "Tres lecturas bajas cierran el aviso. El equipo verifica el estado de la máquina.",
  };
  if (p.abierta && p.bajas) return {
    titulo: "La alerta sigue abierta.",
    detalle: "Recuperación en curso · " + p.bajas + " de " + regla.recuperar + " lecturas de " + regla.baja + " °C o menos.",
  };
  if (p.abierta) return {
    titulo: p.evento ? "Se abre una alerta." : "Un aviso es suficiente.",
    detalle: p.evento ? "Dos lecturas altas seguidas. Mantenimiento recibe el registro y revisa la causa."
      : "La temperatura sigue alta. El sistema mantiene el aviso sin duplicarlo.",
  };
  if (p.estado === "Verificando") return {
    titulo: "¿Un pico o un problema?",
    detalle: "La primera lectura es alta. El sistema espera una segunda antes de avisar.",
  };
  return { titulo: "El pico fue breve.", detalle: "La segunda lectura volvió a rango. No se genera una alerta." };
}
