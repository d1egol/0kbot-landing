import { expect, it, describe } from "vitest";
import { casosSensor, estadoSensor, formato, opciones, pasosSensor } from "../senales";

describe("Simulación de señales", () => {
  it("el límite de frío es estricto y la revisión solo incluye el pallet presente", () => {
    expect(estadoSensor("frio", 4)).toBe("normal");
    expect(estadoSensor("frio", 4.5)).toBe("alerta");
    expect(pasosSensor("frio", 5).accion).toBe("Marca el pallet B para revisión.");
    expect(pasosSensor("frio", 5).criterio).toContain("Calidad decide");
  });
  it("no atribuye el alza al pallet que ya salió", () => {
    expect(pasosSensor("frio", 5.5, true).accion).toContain("A y B");
    expect(pasosSensor("frio", 5.5, false).accion).toContain("pallet B");
    expect(pasosSensor("frio", 5.5, true).aviso).toContain("08:10");
  });
  it("una pausa planificada no notifica ni oculta fallas de señal", () => {
    expect(pasosSensor("packing", 45, true).aviso).toContain("Sin aviso");
    expect(pasosSensor("packing", null, true).aviso).toContain("Mantenimiento");
  });
  it("packing espera hasta el segundo 30", () => {
    expect(estadoSensor("packing", 29)).toBe("normal");
    expect(estadoSensor("packing", 30)).toBe("alerta");
  });
  it("se solicita el retiro desde seis cajas", () => {
    expect(estadoSensor("bodega", 5)).toBe("normal");
    expect(estadoSensor("bodega", 6)).toBe("alerta");
    expect(pasosSensor("bodega", 7).accion).toContain("orden de retiro");
    expect(formato("bodega", 1)).toBe("1 caja");
    expect(formato("frio", 5.5)).toBe("5,5 °C");
  });
  it("el retiro cierra solo la orden correspondiente y nunca oculta la pérdida de señal", () => {
    expect(pasosSensor("bodega", 0, false, 8).accion).toContain("Cierra la orden de 8 cajas");
    expect(pasosSensor("bodega", null, false, 8).titulo).toBe("Sin señal");
    expect(pasosSensor("bodega", 0).accion).toContain("historial");
  });
  it.each(opciones)("en %s un dato ausente no equivale a cero", clave => {
    for (const lectura of [null, -1, Infinity, NaN, casosSensor[clave].max + 1]) {
      expect(estadoSensor(clave, lectura)).toBe("sin-senal");
      expect(pasosSensor(clave, lectura).accion).toContain("suspende");
    }
    expect(estadoSensor(clave, 0)).toBe("normal");
  });
  it.each(opciones)("el ejemplo de %s cambia el destino del aviso", clave => {
    const c = casosSensor[clave];
    expect(estadoSensor(clave, c.normal)).toBe("normal");
    expect(estadoSensor(clave, c.ejemplo)).toBe("alerta");
    expect(pasosSensor(clave, c.ejemplo).aviso).toContain(c.equipo);
    expect(pasosSensor(clave, null).aviso).toContain("Mantenimiento");
  });
});
