import OpenModalButton from "@/components/ui/OpenModalButton";
import {
  CONDICIONES_DIAGNOSTICO,
  CUPOS_DIAGNOSTICO_DICIEMBRE,
  CUPOS_LANZAMIENTO,
  FIN_LANZAMIENTO,
  PUERTAS_PORTADA,
} from "@/lib/servicios";

export default function ServiciosSection() {
  return (
    <section id="servicios" className="editorial">
      <div className="condiciones">
        <p className="leyenda"><span /> Servicios</p>
        <h2>Precios y plazos.</h2>
        <p>Cerramos el precio antes de empezar. Valores netos más IVA, facturados por 0KBOT CONSULTING SPA.</p>
        <details>
          <summary>Condiciones de lanzamiento</summary>
          <p>{CUPOS_DIAGNOSTICO_DICIEMBRE} cupos de diagnóstico en diciembre,
            dentro de {CUPOS_LANZAMIENTO} cupos totales hasta el {FIN_LANZAMIENTO}.</p>
          <p>{CONDICIONES_DIAGNOSTICO} El caso puede quedar confidencial.</p>
        </details>
        <OpenModalButton location="servicios" className="enlace-cita">Conversemos 30 minutos ↗</OpenModalButton>
      </div>
      <ul>
        {PUERTAS_PORTADA.map(s => (
          <li key={s.slug} id={`servicio-${s.slug}`}>
            <details>
              <summary>
                <span>{s.nombre}</span>
                <span className="precio">{s.precioFijo ? `${s.desde} + IVA` : `desde ${s.desde}`}</span>
              </summary>
              <p><strong>{s.precioFijo ? "Precio fijo" : "Plazo estimado"} · {s.plazo}</strong></p>
              <p>{s.corto}</p>
              <p>{s.detalle}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
