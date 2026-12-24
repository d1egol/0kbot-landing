import Link from "next/link";
import { rutasServicio } from "@/lib/guias";
import OpenModalButton from "@/components/ui/OpenModalButton";
import {
  CONDICIONES_DIAGNOSTICO,
  CUPOS_DIAGNOSTICO_DICIEMBRE,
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
        <details>
          <summary>Condiciones de lanzamiento</summary>
          <p>{CUPOS_DIAGNOSTICO_DICIEMBRE} cupos de diagnóstico en diciembre,
            dentro de {CUPOS_LANZAMIENTO} cupos totales hasta el {FIN_LANZAMIENTO}.</p>
          <p>{CONDICIONES_DIAGNOSTICO} El caso puede quedar confidencial.</p>
        </details>
        <Link href="/servicios/ia-por-rubro" className="flex w-fit py-3 text-[#123bd6] underline underline-offset-4">
          ¿Por dónde partir con IA en mi rubro? →
        </Link>
        <OpenModalButton location="servicios" className="enlace-cita">Conversemos 30 minutos ↗</OpenModalButton>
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
                <p>{s.detalle}</p>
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
