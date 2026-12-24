import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/ui/TrackedLink";
import { Simulacion } from "./Simulacion";
import css from "./frio.module.css";

const title = "Simulador de cadena de frío y despacho por lote";
const description = "Reconstruye una alerta de temperatura en dos cámaras de frío. Prueba qué pallets revisar y cómo cambia el despacho con la vida útil exigida al recibir.";
const url = "https://0kbot.com/demos/cadena-de-frio";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  twitter: { card: "summary_large_image", title, description, images: ["/red/agro.webp"] },
  openGraph: { title, description, url, locale: "es_CL", images: ["/red/agro.webp"] },
};

export default function CadenaDeFrio() {
  return <div className={css.pagina}>
    <header className={css.intro}>
      <div>
        <Link href="/industria/agroindustria">← Agroindustria y packing</Link>
        <h1>¿Qué pallets hay que revisar?</h1>
      </div>
      <p>Una cámara de frío salió de rango. Sigue cuatro pallets antes, durante y después de la alerta. Luego elige qué despachar con datos simulados.</p>
    </header>
    <Simulacion />
    <section className={css.pie}>
      <div>
        <h2>¿Cómo lo harías en tu bodega?</h2>
        <TrackedLink href="/contacto" ctaName="Revisar trazabilidad" location="demo_frio">Conversar con 0kbot ↗</TrackedLink>
      </div>
      <div>
        <p>Para reconstruir un caso se necesitan los horarios de la alerta, los movimientos de cada pallet y las condiciones de entrega. Podemos partir con una exportación de tus sistemas.</p>
        <p>Esta simulación usa horas de vida útil ficticias al momento de salir. El tiempo de viaje incluye las esperas. La alerta corresponde al aire de la cámara y requiere revisión de Calidad.</p>
        <Link href="/blog/trazabilidad-cadena-de-frio">Leer el caso paso a paso →</Link>
      </div>
    </section>
  </div>;
}
