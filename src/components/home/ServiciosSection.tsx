import Link from "next/link";
import MuestraDiagnostico from "./MuestraDiagnostico";
import { rutasServicio } from "@/lib/guias";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import {
  CONDICIONES_DIAGNOSTICO,
  CUPOS_LANZAMIENTO,
  FIN_LANZAMIENTO,
  PUERTAS_PORTADA,
  SERVICIOS,
} from "@/lib/servicios";

const automatizaciones = SERVICIOS.filter(s =>
  ["bot-whatsapp", "tablero", "automatizacion"].includes(s.slug)
);

export default function ServiciosSection() {
  return (
    <section id="servicios" className="editorial">
      <div className="condiciones">
        <p className="leyenda"><span /> Servicios</p>
        <h2>Precios y plazos.</h2>
        <p>Acordamos el alcance y el precio antes de empezar. Valores netos más IVA. Factura 0kbot Consulting SpA.</p>
        <MuestraDiagnostico />
        <details id="condiciones-diagnostico">
          <summary>Condiciones de lanzamiento</summary>
          <p>El lanzamiento contempla {CUPOS_LANZAMIENTO} cupos en total hasta el {FIN_LANZAMIENTO}. Consulta disponibilidad.</p>
          <p>{CONDICIONES_DIAGNOSTICO} El caso puede quedar confidencial.</p>
        </details>
        <Link href="/servicios/ia-por-rubro" className="flex w-fit py-3 text-[#123bd6] underline underline-offset-4">
          ¿Por dónde partir con IA en mi rubro? →
        </Link>
        <AgendaDirecta location="servicios" className="enlace-cita">Revisar mi proceso sin costo · 30 min ↗</AgendaDirecta>
      </div>
      <ul>
        {PUERTAS_PORTADA.map(s => (
          <li key={s.slug} id={`servicio-${s.slug}`}>
            <details>
              <summary>
                <span>{s.nombre}</span>
                <span className="precio">{!s.precioFijo && "desde "}{s.desde} + IVA</span>
              </summary>
              {s.slug === "automatizacion" ? <>
                {automatizaciones.map(item => (
                  <p key={item.slug}>
                    <strong>{item.nombre}</strong><br />
                    Desde {item.precio} + IVA · {item.plazo}
                  </p>
                ))}
                <p>Incluimos manual y capacitación. Para los flujos usamos Power Automate o n8n.</p>
              </> : <>
                <p><strong>{s.precioFijo ? "Precio fijo" : "Plazo estimado"} · {s.plazo}</strong></p>
                <p>{s.corto}</p>
                {s.slug === "radiografia" ? <p>Revisamos el proceso con tu equipo. Si contratas el proyecto dentro de 30 días, descontamos el diagnóstico completo. La garantía cubre la entrega acordada.</p> : <p>{s.detalle}</p>}
              </>}
              <p><Link className="text-[#123bd6] underline underline-offset-4" href={rutasServicio[s.slug]}>
                {s.slug === "diseno-a-medida" ? "Conocer la videoanalítica" : "Ver cómo funciona"} →
              </Link></p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
