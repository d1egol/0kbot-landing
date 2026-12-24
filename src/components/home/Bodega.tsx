import Link from "next/link";
import { AGENDA_URL } from "@/lib/constants";
import TrackedLink from "@/components/ui/TrackedLink";
import { Inventario } from "./Inventario";
import css from "./guia.module.css";

export function Bodega() {
  return <div className={css.guia}>
    <Inventario />
    <section className={css.cuerpo}>
      <div>
        <h2>Del conteo físico al stock que puedes vender.</h2>
        <p>Para partir, revisemos un pedido que tu equipo tuvo que corregir. ¿En qué momento dejó de coincidir la bodega con el sistema?</p>
        <TrackedLink href={AGENDA_URL} ctaName="abrir_agenda" location="inventario">Revisar un pedido en 30 minutos ↗</TrackedLink>
      </div>
      <div>
        <ol>
          <li><b>Recepción.</b> Al escanear el pallet, cruzamos producto, lote y cantidad con la orden de compra. Una diferencia queda pendiente de revisión.</li>
          <li><b>Ubicación.</b> Comparamos el conteo físico y el registro de cada movimiento en tu sistema de bodega (WMS). Una cámara puede detectar un cruce. La etiqueta identifica la carga.</li>
          <li><b>Venta.</b> Consultamos las reservas del ERP y los bloqueos de calidad. Si una caja tiene ambos estados, la descontamos una sola vez.</li>
        </ol>
        <h3>¿Cuándo conviene automatizar?</h3>
        <p>Medimos minutos por confirmación y pedidos corregidos por cada 100 despachos. Probamos en una zona y comparamos turnos de volumen similar antes de ampliar la integración.</p>
        <Link href="/servicios/videoanalitica">Qué pueden medir tus cámaras →</Link>
      </div>
    </section>
    <nav aria-label="Seguir explorando">
      <Link href="/industria/logistica">Logística y puertos →</Link>
      <Link href="/demos/whatsapp">Responder por WhatsApp con el stock disponible →</Link>
      <Link href="/demos/cadena-de-frio">Revisar un lote en frío →</Link>
    </nav>
  </div>;
}
