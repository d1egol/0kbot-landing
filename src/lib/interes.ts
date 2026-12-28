import { areas, type Area } from "@/components/home/casosRed";
import { rubros, type Rubro } from "@/components/home/rubros";

export type Foco = {
  interes: Area | null;
  rubro: Rubro | null;
  seleccion: { rubro: Rubro; problema: Rubro["problemas"][number] } | null;
  ultimo: "area" | "rubro" | null;
};

export function leerFoco(texto: string): Foco {
  const [area, slug, tema, orden] = texto.split("|");
  const interes = areas.find(a => a === area) ?? null;
  const rubro = rubros.find(r => r.slug === slug) ?? null;
  const problema = rubro?.problemas.find(p => p.tema === tema);
  const seleccion = rubro && problema ? { rubro, problema } : null;
  return { interes, rubro, seleccion, ultimo: orden === "rubro" && rubro ? "rubro" : interes ? "area" : null };
}

export function guardarFoco(f: Foco) {
  return [f.interes, f.rubro?.slug, f.seleccion?.problema.tema, f.ultimo].join("|");
}

export function explorar(f: Foco, rubro: Rubro, problema?: Rubro["problemas"][number]) {
  const mismo = rubro === f.rubro;
  const seleccion = problema ? { rubro, problema } : mismo ? f.seleccion : null;
  const evento = problema ? (f.seleccion?.problema === problema ? null : "problema_elegido")
    : mismo ? null : "rubro_elegido";
  const foco: Foco = { ...f, rubro, seleccion, ultimo: "rubro" };
  return { foco, evento };
}
