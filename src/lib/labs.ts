/** Casos sintéticos. La trayectoria se recorre en sentido de ida y vuelta. */
let tiempo = 0;
export const puntos = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"].map((punto, i) => {
  const metros = i === 4 ? 2 : 1;
  const segundos = metros / 0.25 + 16;
  tiempo += segundos;
  return { punto, segundos, t: tiempo, util: punto !== "A3", revisar: punto === "B1" };
});

export function recorrido(paso: number) {
  const vistos = puntos.slice(0, paso);
  const utiles = vistos.filter(p => p.util).length;
  return {
    visitados: vistos.length, utiles, cobertura: utiles / puntos.length,
    tiempo: vistos.at(-1)?.t ?? 0,
    pendientes: puntos.filter((p, i) => !p.util || i >= paso).map(p => p.punto),
    porRevisar: vistos.filter(p => p.revisar).map(p => p.punto),
  };
}

export const pruebas = ["Códigos repetidos", "Cajas cruzadas", "Sin registro", "Todo en orden"] as const;
const codigo = (pos: number) => "C" + String(pos).padStart(2, "0");

export function paletizado(caso: number) {
  // Un evento sin código ("") es distinto de un ciclo sin evento (null).
  const lecturas: (string | null)[] = Array.from({ length: 40 }, (_, i) => codigo(i + 1));
  if (caso === 0) { lecturas[23] = "C17"; lecturas[30] = ""; }
  if (caso === 1) { lecturas[7] = "C26"; lecturas[25] = "C08"; }
  if (caso === 2) lecturas[30] = null;
  const ids = lecturas.filter(Boolean);
  const filas = lecturas.map((leido, i) => {
    const pos = i + 1;
    const esperado = codigo(pos);
    const estado = leido !== esperado ? "alerta" : ids.filter(id => id === leido).length > 1 ? "repetida" : "ok";
    return { pos, esperado, ciclo: pos, leido, estado };
  });
  return {
    filas, ciclos: filas.length, eventos: lecturas.filter(x => x !== null).length,
    unicos: new Set(ids).size, revision: filas.filter(f => f.estado !== "ok").length,
  };
}

// Ejemplos de planificación a escala reducida. Minutos desde las 09:00.
const entregas = [
  { nombre: "Tienda", limite: 60 }, { nombre: "Clínica", limite: 30 }, { nombre: "Hotel", limite: 75 },
];
const desdeBase = [10, 15, 30];
const viaje = [[0, 15, 20], [15, 0, 20], [20, 20, 0]];

export function reparto(ajustar: boolean) {
  const orden = ajustar ? [1, 0, 2] : [0, 1, 2];
  let minutos = 0;
  return orden.map((id, i) => {
    minutos += i === 0 ? desdeBase[id] : 10 + viaje[orden[i - 1]][id];
    const { nombre, limite } = entregas[id];
    return { nombre, limite, minutos, atraso: Math.max(0, minutos - limite) };
  });
}

export function cortes(ajustar: boolean) {
  const piezas = [6, 5, 4, 3, 2];
  const barras: number[][] = [];
  const cabe = (barra: number[], pieza: number) => barra.reduce((a, b) => a + b, 0) + pieza <= 10;
  for (const pieza of piezas) {
    const candidatas = ajustar ? barras : barras.slice(-1);
    const destino = candidatas.find(b => cabe(b, pieza));
    if (destino) destino.push(pieza);
    else barras.push([pieza]);
  }
  return barras;
}
