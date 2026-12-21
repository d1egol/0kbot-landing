/** Ejemplo ficticio. Los movimientos se registran al minuto y los intervalos son [inicio, fin). */
export const pallets = [
  { id: "A", enC1: [0, 15], vida: 60 },
  { id: "B", enC1: [0, 41], vida: 65 },
  { id: "C", enC1: [35, 41], vida: 80 },
  { id: "D", enC1: [0, 0], vida: 110 },
] as const;
export type Pallet = (typeof pallets)[number];
export type Ventana = readonly [number, number];

export const alertas = [[10, 30], [15, 35], [25, 40]] as const;
export const hora = (min: number) => "08:" + String(min).padStart(2, "0");
export const enPrimera = (p: Pallet, min: number) => p.enC1[0] <= min && min < p.enC1[1];
export const lista = (items: readonly {id:string}[]) => items.map(p => p.id).join(" y ");

/** Lectura sintética del aire. El umbral pertenece solo a este ejercicio. */
export function lectura(min: number, [inicio,fin]: Ventana) {
  const dentro = min >= inicio && min < fin;
  const distancia = dentro ? Math.min(min-inicio,fin-1-min) : Math.min(Math.abs(min-inicio),Math.abs(min-fin+1));
  const nivel = dentro ? 4.4 + Math.min(distancia, 5) * 0.32 : 3.9 - Math.min(distancia, 5) * 0.32;
  return Math.round((nivel + 0.16*Math.sin(min*1.35))*10)/10;
}

export function minutos([a,b]: Ventana, [inicio,fin]: Ventana) {
  return Math.max(0, Math.min(b,fin) - Math.max(a,inicio));
}

export function evaluar(alerta: Ventana, viaje: number, minimo: number) {
  const filas = pallets.map(p => {
    const duracion = minutos(p.enC1, alerta);
    const restante = p.vida - viaje;
    return { ...p, duracion, restante, cumple: !duracion && restante >= minimo };
  });
  const revisar = filas.filter(p => p.duracion > 0);
  const candidatos = filas.filter(p => p.cumple).sort((a,b) => a.vida - b.vida);
  return { filas, revisar, candidatos };
}
