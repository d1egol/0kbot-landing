import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Robots from "./Robots";
import Proyectos from "./Proyectos";
import css from "./labs.module.css";

const title = "0kbot Labs | Robótica, automatización y datos";
const description = "Prueba simulaciones de 0kbot Robots y explora proyectos de planificación, compras y trabajo en equipo con ejemplos interactivos.";
const url = "https://0kbot.com/labs";
const images = ["https://0kbot.com/visual/robot-movil.webp"];

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, locale: "es_CL", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Labs() {
  return <div className={css.labs}>
    <header className={css.portada}>
      <Image src="/visual/robot-movil.webp" alt="Concepto de un robot móvil que transporta una caja en una bodega" fill priority sizes="100vw" />
      <div>
        <p className={css.rotulo}>Simulaciones · Datos ficticios</p>
        <h1>0kbot <em>Labs</em></h1>
        <p>Descubre qué puede detectar un robot antes de invertir en uno.</p>
        <div className={css.acciones}>
          <a className={css.boton} href="#robots">Simular una ronda <ArrowDown size={17} aria-hidden /></a>
          <a href="#proyectos">Ver proyectos <ArrowDown size={17} aria-hidden /></a>
        </div>
      </div>
      <small>Imagen conceptual · IA</small>
    </header>
    <Robots />
    <Proyectos />
    <div className={css.pie}>
      <span>También puedes probar</span>
      <Link href="/demos/turnos">Turnos <ArrowUpRight size={16} aria-hidden /></Link>
      <Link href="/demos/cadena-de-frio">Cadena de frío <ArrowUpRight size={16} aria-hidden /></Link>
      <Link href="/servicios/videoanalitica">Videoanalítica <ArrowUpRight size={16} aria-hidden /></Link>
    </div>
  </div>;
}
