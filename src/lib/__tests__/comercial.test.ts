import { describe, expect, it } from "vitest";
import { explorar, guardarFoco, leerFoco } from "../interes";
import { rubros } from "@/components/home/rubros";
import { areas, escenarios } from "@/components/home/casosRed";
import { estimar, indiceProceso, procesos } from "../capacidad";
import { estimarPedido, pasosPedido } from "../muestra";

describe("Contexto de una decisión", () => {
  const logistica = rubros[0];
  const agro = rubros[1];
  it("no registra un problema por mirar un rubro ni duplica la misma intención", () => {
    const mostrar = explorar(leerFoco(""), agro);
    expect(mostrar.evento).toBe("rubro_elegido");
    expect(mostrar.foco.seleccion).toBeNull();
    expect(explorar(mostrar.foco, agro).evento).toBeNull();
    const confirmar = explorar(mostrar.foco, agro, agro.problemas[0]);
    expect(confirmar.evento).toBe("problema_elegido");
    expect(explorar(confirmar.foco, agro, agro.problemas[0]).evento).toBeNull();
    expect(explorar(confirmar.foco, logistica).foco.seleccion).toBeNull();
  });
  for (const rubro of rubros) for (const problema of rubro.problemas) {
    it("restaura " + problema.tema + " sin perder el área anterior", () => {
      const { foco } = explorar(leerFoco("Proveedores|||area"), rubro, problema);
      const estado = leerFoco(guardarFoco(foco));
      expect(estado.interes).toBe("Proveedores");
      expect(estado.seleccion?.problema).toBe(problema);
      expect(estado.ultimo).toBe("rubro");
    });
  }
  it("descarta entradas ajenas al catálogo", () => {
    expect(leerFoco("otra|logistica|Fruta dañada|rubro").seleccion).toBeNull();
    expect(leerFoco("sin|rubro|libre|area").ultimo).toBeNull();
  });
});

describe("Simulación por área", () => {
  for (const area of areas) {
    it(area, () => {
      const hash = escenarios[area];
      if (area === "RR. HH.") return expect(hash).toBe("demo");
      const p = procesos[indiceProceso("#" + hash)];
      expect(p.slug).toBe(hash);
      expect(estimar(p.volumen,p.minutos,p.nuevo,8000)?.capacidad).toBeGreaterThan(0);
    });
  }
  it("mapea factura y pago a su propia unidad", () => {
    expect(escenarios.Proveedores).toBe("facturas");
    expect(escenarios.Finanzas).toBe("abonos");
    expect(indiceProceso("#desconocido")).toBe(0);
  });
  it("reconcilia los tres renglones con el total para cada volumen", () => {
    for (let n = 30; n <= 900; n += 30) {
      const r = estimarPedido(n);
      const suma = pasosPedido.reduce((t,p) => t + Math.round(n * (p.hoy - p.meta) * r.valorHora / 60), 0);
      expect(suma).toBe(r.capacidad);
    }
  });
});
