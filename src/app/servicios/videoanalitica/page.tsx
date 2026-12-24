import Link from "next/link";
import { AGENDA_URL } from "@/lib/constants";
import { guias } from "@/lib/guias";
import { meta } from "@/components/home/Guia";
import TrackedLink from "@/components/ui/TrackedLink";
import css from "@/components/home/guia.module.css";
import { Prueba } from "./Prueba";

export const metadata = meta(
  "Videoanalítica con IA y cámaras CCTV en Chile",
  "Evalúa tus cámaras para medir filas, pausas y movimientos en bodegas, plantas y packing. Integramos alertas con tus sistemas y tu proveedor de CCTV.",
  "/servicios/videoanalitica", "agro"
);

const ejemplos = [
  ["Bodegas", "¿Qué pallet cambió de zona?", "Comparamos los cruces visibles con las lecturas de etiquetas del WMS. Bodega revisa los movimientos sin respaldo.", "/casos/bodegas-inventario", "Ver el control de inventario"],
  ["Packing", "¿Cuánto duró la pausa?", "Registramos intervalos sin producto. El supervisor distingue un cambio de lote de una detención y mide minutos perdidos por turno.", "/evaluacion#agro", "Evaluar mi packing"],
  ["Estacionamientos", "¿Cuándo abrir otro acceso?", "Medimos el largo de la fila y el tiempo de espera antes de la barrera. El encargado recibe un aviso si se supera el límite acordado.", AGENDA_URL, "Revisar un acceso en 30 minutos"],
  ["Plantas", "¿Qué estación espera material?", "Contrastamos los espacios vacíos entre piezas con el plan de producción para ubicar pausas repetidas.", "/evaluacion#manufactura", "Evaluar mi planta"],
  ["Centros de distribución", "¿Dónde se forma la espera?", "Comparamos tiempos entre portería, patio y andén con las reservas. Probamos otros horarios antes de sumar capacidad.", "/evaluacion#logistica", "Evaluar mis andenes"],
];

export default function Page() {
  return <div className={css.guia}>
    <header className={css.inicio}>
      <div>
        <span className={css.etiqueta}>Videoanalítica con IA · CCTV</span>
        <h1>Tus cámaras ya registran tu operación. <em>¿Qué más podrían hacer?</em></h1>
        <p>Medir esperas, detectar pausas y avisar a quien puede intervenir. Primero comprobamos qué se ve desde tu instalación actual.</p>
        <div className={css.enlaces}>
          <TrackedLink href="/evaluacion" ctaName="evaluar" location="videoanalitica">Evaluar mi operación →</TrackedLink>
          <a href="#integradores">Instalo cámaras ↓</a>
        </div>
      </div>
      <Prueba />
    </header>
    <section className={css.cuerpo}>
      <div><h2>¿Qué decisión quieres tomar?</h2>
        <p>Elige una zona de trabajo y revisa qué podrías medir con las cámaras que ya tienes.</p>
        <TrackedLink href={AGENDA_URL} ctaName="abrir_agenda" location="videoanalitica">Revisar una zona en 30 minutos ↗</TrackedLink>
      </div>
      <div>{ejemplos.map(([rubro, pregunta, texto, href, accion], i) =>
        <details key={rubro} open={i === 0}>
          <summary>{rubro}</summary><p><b>{pregunta}</b> {texto}</p>
          <TrackedLink href={href} ctaName={href === AGENDA_URL ? "abrir_agenda" : i ? "evaluar" : "inventario"} location={"videoanalitica_" + i}>{accion} →</TrackedLink>
        </details>)}</div>
    </section>
    <section id="integradores" className={css.cuerpo + " " + css.alianza}>
      <div>
        <span className={css.etiqueta}>Para integradores de CCTV</span>
        <h2>Sumemos analítica a tu instalación.</h2>
        <p>Tú conoces las cámaras, la red y al cliente. En 0kbot validamos qué se puede medir y conectamos los avisos con sus sistemas.</p>
        <TrackedLink href={AGENDA_URL} ctaName="abrir_agenda" location="integradores_cctv">Conversar sobre una instalación ↗</TrackedLink>
      </div>
      <div>
        <p><b>Una primera prueba sin identificar personas</b></p>
        <ol>{guias.videoanalitica.pasos.map(p => <li key={p}>{p}</li>)}</ol>
        <p>Al cierre entregamos los errores observados y una recomendación sobre qué integrar, qué ajustar o cuándo descartar la prueba.</p>
      </div>
    </section>
    <nav aria-label="Explorar"><Link href="/nosotros">Experiencia en terreno →</Link>
      <Link href="/servicios/gemelos-digitales">Simular cambios en la operación →</Link></nav>
  </div>;
}
