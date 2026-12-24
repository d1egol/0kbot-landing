import Link from "next/link";
import { AGENDA_URL } from "@/lib/constants";
import { meta } from "@/components/home/Guia";
import TrackedLink from "@/components/ui/TrackedLink";
import css from "@/components/home/guia.module.css";

export const metadata = meta(
  "Sobre nosotros | Diego López, fundador e ingeniero",
  "Conoce a Diego López, fundador de 0kbot, y cómo combinamos experiencia en operaciones, automatización e IA para evaluar y medir cambios en tu empresa.",
  "/nosotros", "logistica"
);

export default function Nosotros() {
  return <div className={css.guia}>
    <header className={css.inicio + " " + css.origen}>
      <div>
        <span className={css.etiqueta}>Somos 0kbot · Santiago de Chile</span>
        <h1>Ingeniería que parte <em>en terreno.</em></h1>
        <p>Trabajamos con quienes reciben la carga, preparan pedidos o coordinan turnos. Con ellos elegimos qué automatizar y cómo comprobar si valió la pena.</p>
        <TrackedLink href={AGENDA_URL} ctaName="abrir_agenda" location="nosotros">Conversemos 30 minutos ↗</TrackedLink>
      </div>
      <div className={css.fundador}>
        <span className={css.etiqueta}>Fundador de 0kbot</span>
        <h2>Diego López</h2>
        <p>Ingeniero civil industrial de la UDD, con diplomado en Big Data y Data Science de la Universidad Católica.</p>
        <p>Antes de fundar 0kbot, Diego participó en la implementación de una sala de CCTV y la instalación de cámaras en una operación portuaria.</p>
        <p>Hoy combina esa experiencia con análisis de datos e IA para ayudar a los equipos a decidir dónde intervenir.</p>
        <Link href="/servicios/videoanalitica">Ver aplicaciones de videoanalítica →</Link>
      </div>
    </header>
    <section className={css.cuerpo}>
      <div>
        <h2>¿Cómo sabemos si funcionó?</h2>
        <p>Antes de implementar, acordamos contigo qué resultado justificaría la inversión. Puedes explorar el método con ejemplos y datos ficticios.</p>
        <TrackedLink href="/evaluacion" ctaName="evaluar" location="nosotros">Descubre qué podrías mejorar en tu empresa →</TrackedLink>
      </div>
      <ol>
        <li><b>Medir.</b> En bodega, contamos pedidos corregidos por cada 100 despachos y el tiempo que toma confirmarlos.<br /><Link href="/casos/bodegas-inventario">Probar con un pedido →</Link></li>
        <li><b>Simular.</b> Cruzamos la hora de entrada y salida de cada pallet con una alerta de temperatura. Así vemos qué lotes requieren revisión antes de despachar.<br /><Link href="/demos/cadena-de-frio">Probar con dos cámaras de frío →</Link></li>
        <li><b>Validar.</b> Al incorporar IA, revisamos aciertos y errores en una muestra con respuesta conocida antes de delegar tareas.<br /><Link href="/research/mcp-atlas-tool-use-benchmark-latam-2026-W21">Leer nuestra investigación sobre uso de herramientas →</Link></li>
      </ol>
    </section>
  </div>;
}
