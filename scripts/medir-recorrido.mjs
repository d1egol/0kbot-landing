/**
 * Reconciliación local de conteos agregados. Sin conexiones, IDs ni datos de personas.
 * node scripts/medir-recorrido.mjs <carpeta SEO> [verificacion.json]
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const leer = (ruta) => JSON.parse(readFileSync(ruta, "utf8").replace(/^\uFEFF/, ""));
const cuenta = n => Number.isSafeInteger(n) && n >= 0;
const mostrar = n => cuenta(n) ? String(n) : "Sin verificar";
const dia = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s)
  && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const eventos = ["rubro_elegido", "agenda_proyecto_directo", "muestra_caso_abierta", "inventario_muestra_vista", "inventario_probar", "problema_elegido", "evaluacion_inicio", "evaluacion_propuesta", "diagnostico_muestra_abierta", "agenda_clic"];
const hitos = ["reservas_confirmadas", "reuniones_realizadas"];

export function medir(consulta, datos = {}) {
  const {ini, fin, totales_cl: filas} = consulta.reciente;
  if (!dia(ini) || !dia(fin) || ini > fin || consulta.ultimo !== fin) throw Error("Corte de Google incompleto");
  const dias = 1 + (Date.parse(fin) - Date.parse(ini)) / 86400000;
  if (!Array.isArray(filas) || filas.length !== dias || new Set(filas.map(f => f.keys?.[0])).size !== dias ||
    filas.some(f => !dia(f.keys?.[0]) || f.keys[0] < ini || f.keys[0] > fin ||
      !cuenta(f.impressions) || !cuenta(f.clicks))) throw Error("Cobertura diaria sin validar");
  const suma = k => filas.reduce((a,f) => a + f[k],0);
  if (Object.keys(datos).length) {
    if (datos.ini !== ini || datos.fin !== fin || datos.origen !== "web_0kbot") throw Error("Origen o período incompatible");
    const permitidos = ["ini","fin","origen",...eventos,...hitos];
    for (const [k,n] of Object.entries(datos)) {
      if (!permitidos.includes(k) || (permitidos.indexOf(k) >= 3 && n !== null && !cuenta(n))) {
        throw Error("Acepta solo conteos agregados o null");
      }
    }
    if (cuenta(datos.agenda_proyecto_directo) && cuenta(datos.agenda_clic) &&
        datos.agenda_proyecto_directo > datos.agenda_clic) throw Error("Revisar total de agenda");
    if (cuenta(datos.reuniones_realizadas) && (!cuenta(datos.reservas_confirmadas) ||
      datos.reuniones_realizadas > datos.reservas_confirmadas)) throw Error("Revisar cohorte de reservas");
  }
  const linea = (titulo,k) => "- " + titulo + " · " + mostrar(datos[k]);
  return [
    "# 0kbot · Del buscador a la reunión", "", ini + " al " + fin,
    "", "## Google orgánico · Chile", "",
    "- Impresiones · " + suma("impressions"), "- Clics · " + suma("clicks"),
    "", "## Sitio · Todos los canales", "",
    linea("Selecciones de rubro", "rubro_elegido"), linea("Selecciones de problema","problema_elegido"),
    linea("Inicios de evaluación","evaluacion_inicio"), linea("Propuestas vistas","evaluacion_propuesta"),
    linea("Muestras de caso abiertas", "muestra_caso_abierta"),
    linea("Ejemplos de stock vistos", "inventario_muestra_vista"), linea("Pruebas de stock", "inventario_probar"),
    linea("Aperturas de la muestra","diagnostico_muestra_abierta"), linea("Clics hacia la agenda","agenda_clic"),
    linea("De ellos, proyectos directos", "agenda_proyecto_directo"),
    "", "## Reservas del período con origen web comprobado", "",
    linea("Reservas confirmadas","reservas_confirmadas"),
    linea("Reuniones realizadas de esas reservas","reuniones_realizadas"),
    "", "Los clics no acreditan reservas. No se atribuyen a Google las reuniones sin evidencia de ese origen."
  ].join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [dir, archivo] = process.argv.slice(2);
  if (!dir) throw Error("Falta la carpeta del corte SEO");
  console.log(medir(leer(resolve(dir, "consulta.json")), archivo ? leer(archivo) : {}));
}
