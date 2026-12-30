import { describe, expect, it } from "vitest";
import { escenarios, explicar, reproducir } from "../ronda";

describe("Ronda ilustrativa de 0kbot Robots", () => {
  it("un pico aislado no abre un aviso", () => {
    const serie = reproducir(escenarios.pico.muestras);
    expect(serie.map(p => p.estado)).toEqual(["Verificando", "En rango"]);
    expect(serie.every(p => !p.abierta)).toBe(true);
  });
  it("conserva la alerta al cortar la señal y cuenta desde el último dato", () => {
    const serie = reproducir(escenarios.corte.muestras);
    expect(serie.map(p => p.estado)).toEqual([
      "Verificando", "Alerta", "Sin señal", "Sin señal", "Sin señal", "Recuperando", "Recuperando", "En rango",
    ]);
    expect(serie[4]).toMatchObject({ valor: null, abierta: true, ultima: 54, antiguedad: 3 });
    expect(explicar(serie[4]).titulo).toContain("abierta");
    expect(serie[7].evento).toBe("recuperada");
  });
  it("las alzas consecutivas abren una única alerta", () => {
    const serie = reproducir(escenarios.persistente.muestras);
    expect(serie.map(p => p.evento).filter(Boolean)).toEqual(["confirmada", "recuperada"]);
  });
  it("exige dos altas y tres bajas seguidas, incluidos los límites", () => {
    const serie = reproducir([50, null, 50, 50, 48, 48, NaN, 48, 48, 49, 48, 48, 48]);
    expect(serie[2].abierta).toBe(false);
    expect(serie[3].abierta).toBe(true);
    expect(serie[6].valor).toBeNull();
    expect(serie[11].abierta).toBe(true);
    expect(serie[12].abierta).toBe(false);
  });
  it("distingue una señal ausente de un cero y reinicia cada recorrido", () => {
    const serie = reproducir([null, 0]);
    expect(serie[0].antiguedad).toBeNull();
    expect(serie[1].valor).toBe(0);
    expect(reproducir([53])[0].abierta).toBe(false);
  });
});
