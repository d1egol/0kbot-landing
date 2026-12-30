import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Bot, CalendarRange, Cpu, DatabaseZap, ScanLine, Snowflake, Zap } from "lucide-react";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import TrackedLink from "@/components/ui/TrackedLink";
import Ronda from "./Ronda";
import css from "./nosotros.module.css";

const title = "Nosotros | Ingeniería, IA y 0kbot Robots";
const description = "Conoce a Diego López y prueba los proyectos de 0kbot en Chile. Simula una ronda de inspección, planifica turnos y sigue la cadena de frío.";
const url = "https://0kbot.com/nosotros";
const images = ["https://0kbot.com/visual/robot-inspeccion.webp"];

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, locale: "es_CL", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

const proyectos = [
  {
    id: "vision", titulo: "Visión local", icono: ScanLine, estado: "Prototipo",
    pregunta: "¿Cuándo conviene avisar que una línea se detuvo?",
    entrega: "Cruzamos video y bitácora. Identificamos falsas alarmas y eventos omitidos para ajustar los avisos.",
    ruta: "/servicios/videoanalitica", enlace: "Simular una pausa en packing",
  },
  {
    id: "turnos", titulo: "Planificador de turnos", icono: CalendarRange, estado: "Demo interactiva",
    pregunta: "¿Dónde falta cobertura esta semana?",
    entrega: "Recibes una propuesta de turnos con cobertura y costo por escenario, según tu demanda, disponibilidad y descansos.",
    ruta: "/demos/turnos", enlace: "Probar el planificador",
  },
  {
    id: "frio", titulo: "Trazabilidad de lotes", icono: Snowflake, estado: "Demo interactiva",
    pregunta: "¿Qué carga estaba en la cámara cuando subió la temperatura?",
    entrega: "Cruzamos movimientos y lecturas. Recibes la historia de cada lote y una lista de prioridades para que Calidad revise el despacho.",
    ruta: "/demos/cadena-de-frio", enlace: "Seguir un lote",
  },
  {
    id: "energia", titulo: "Consumo por turno", icono: Zap, estado: "Investigación",
    pregunta: "¿Sirve anticipar el consumo de la próxima hora?",
    entrega: "Comparamos un pronóstico con una regla de calendario. Recibes el error por turno y una recomendación sobre el piloto.",
    ruta: "/evaluacion", enlace: "Evaluar mi proceso",
  },
];

export default function Nosotros() {
  return <div className={css.pagina}>
    <header className={css.inicio}>
      <div className={css.mensaje}>
        <a className={css.rotulo} href="#equipo">Somos 0kbot · Santiago de Chile <ArrowDownRight aria-hidden size={14} /></a>
        <h1>Ingeniería que empieza <em>en terreno.</em></h1>
        <p>Conectamos sensores y datos de tu empresa. Simulamos un cambio y medimos contigo si vale la pena invertir.</p>
        <div className={css.enlaces}>
          <a href="#robots" className={css.boton}>Probar la ronda <ArrowDown size={18} aria-hidden /></a>
          <Link href="/labs">Explorar 0kbot Labs <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </div>
      <a className={css.foto} href="#robots" aria-label="0kbot Robots. Probar la ronda de inspección simulada">
        <Image src="/visual/robot-inspeccion.webp" alt="Ilustración de un robot móvil frente a una bomba industrial"
          width={1280} height={720} priority sizes="(max-width: 850px) 92vw, 50vw" />
        <span className={css.tipo}>Imagen conceptual · IA</span>
        <span className={css.pulso} aria-hidden />
        <span className={css.sello}>
          <span><strong>0kbot Robots</strong>Simular una ronda de inspección</span>
          <ArrowDownRight aria-hidden size={46} />
        </span>
      </a>
    </header>

    <section className={css.robots} id="robots" aria-labelledby="titulo-robots">
      <div className={css.propuesta}>
        <p className={css.rotulo}>0kbot Robots · Simulación</p>
        <h2 id="titulo-robots">¿Qué pasa si el robot pierde la señal?</h2>
        <p>Durante la ronda, el robot mide la temperatura de un motor. Dos lecturas seguidas desde 50 °C activan el aviso a Mantenimiento.</p>
        <div className={css.piloto}>
          <h3>¿Sensor fijo o robot móvil?</h3>
          <p>Comparamos ambas opciones con tu ronda manual. Recibes un mapa de cobertura, tiempos estimados y una recomendación.</p>
          <AgendaDirecta location="nosotros_robots" className={css.boton}>Agendar 30 min sin costo <ArrowUpRight aria-hidden size={17} /></AgendaDirecta>
        </div>
      </div>
      <Ronda />
      <details className={css.avances}>
        <summary>En el laboratorio · 60.000 lecturas simuladas</summary>
        <p>Probamos el software con señales sintéticas. Registramos 604 alertas y 594 muestras sin dato.</p>
        <div>
          <p><b>Visión.</b> Probamos detección local de objetos sobre imágenes de referencia y revisamos detecciones duplicadas.</p>
          <p><b>Voz.</b> Probamos un asistente que lee el último dato válido y explica el estado de una alerta.</p>
          <p><b>Integración.</b> Probamos la lectura y escritura del formato de temperatura de ROS 2. Falta validar la conexión con un robot físico.</p>
        </div>
      </details>
    </section>

    <section id="proyectos" className={css.proyectos} aria-labelledby="titulo-proyectos">
      <div>
        <p className={css.rotulo}>Proyectos propios</p>
        <h2 id="titulo-proyectos">Del laboratorio a tu operación.</h2>
        <p>Elige un proyecto para ver el alcance.</p>
        <div className={css.enlaces}><Link href="/labs#proyectos">Más proyectos en 0kbot Labs <ArrowUpRight size={17} aria-hidden /></Link></div>
      </div>
      <div className={css.lista}>
        {proyectos.map(({ id, titulo, icono: Icono, estado, pregunta, entrega, ruta, enlace }, i) =>
          <details name="proyecto" key={id} open={i === 0}>
            <summary><Icono aria-hidden size={24} strokeWidth={1.7} /><span>{titulo}<small>{estado}</small></span></summary>
            <div>
              <h3>{pregunta}</h3>
              <p>{entrega}</p>
              <TrackedLink ctaName={id} location="nosotros_proyectos" href={ruta} prefetch={false}>
                {enlace} <ArrowUpRight size={17} aria-hidden />
              </TrackedLink>
              <AgendaDirecta location={"proyecto_" + id}>Agendar 30 min sin costo <ArrowUpRight size={17} aria-hidden /></AgendaDirecta>
            </div>
          </details>)}
      </div>
    </section>

    <section id="equipo" aria-labelledby="titulo-equipo" className={css.equipo}>
      <div>
        <p className={css.rotulo}>Fundador de 0kbot</p>
        <h2 id="titulo-equipo">Diego López</h2>
        <p className={css.rol}>Lidero el desarrollo de robótica, IA y automatización en 0kbot.</p>
        <p className={css.formacion}>Ingeniero civil industrial de la UDD. Diplomado en Big Data y Data Science de la Universidad Católica.</p>
        <div className={css.enlaces}>
          <AgendaDirecta location="nosotros" className={css.boton}>Agendar 30 min sin costo <ArrowUpRight size={17} aria-hidden /></AgendaDirecta>
        </div>
      </div>
      <div className={css.lista + " " + css.perfil}>
        <details name="experiencia" open>
          <summary><Bot size={24} aria-hidden />Robótica y sensores</summary>
          <div>
            <p>Antes de fundar 0kbot participé en la instalación de cámaras y una sala de CCTV en un puerto. Hoy simulo rondas con cámaras y sensores para detectar puntos sin cobertura.</p>
            <Link href="/labs#vivero">Probar una ronda en un vivero <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </details>
        <details name="experiencia">
          <summary><DatabaseZap size={24} aria-hidden />Integración de datos</summary>
          <div>
            <p>Conecto los registros de planta con pedidos e inventario. En la simulación, si dos cajas se cruzan, puedes ver cuáles revisar antes del despacho.</p>
            <Link href="/labs#paletizado">Detectar dos cajas cruzadas <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </details>
        <details name="experiencia">
          <summary><Cpu size={24} aria-hidden /><span>IA aplicada y modelos locales<small>Microsoft Copilot · Claude · Codex</small></span></summary>
          <div>
            <p>Con Microsoft 365 y Copilot ayudo a automatizar informes. Uso Claude y Codex para desarrollar integraciones. Cuando los datos deben quedarse en la empresa, pruebo modelos de lenguaje locales (LLM).</p>
            <Link href="/research/mcp-atlas-tool-use-benchmark-latam-2026-W21">Ver investigación sobre IA <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </details>
      </div>
    </section>
  </div>;
}
