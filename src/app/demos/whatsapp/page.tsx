import type { Metadata } from "next";
import Link from "next/link";
import { Conversacion } from "./Conversacion";
import { ReunionWhatsApp } from "@/components/blog/ReunionWhatsApp";
import css from "./whatsapp.module.css";

const title = "Demo de WhatsApp para pedidos, horas y cotizaciones";
const description = "Cambia el stock, la agenda o el precio y observa cómo responde un asistente de WhatsApp. Prueba en qué casos debe intervenir una persona.";
const url = "https://0kbot.com/demos/whatsapp";
export const metadata:Metadata={title,description,alternates:{canonical:url},
  twitter:{card:"summary_large_image",title,description,images:["/red/comercio.webp"]},
  openGraph:{title,description,url,locale:"es_CL",images:["/red/comercio.webp"]}};

export default function Page(){
  return <div className={css.pagina}>
    <header className={css.intro}>
      <div>
        <Link href="/blog/automatizacion-whatsapp-pymes">← Guía de WhatsApp para empresas</Link>
        <h1>El mismo mensaje.<br/>Otra respuesta.</h1>
      </div>
      <p>Cambia lo que sabe la empresa y mira cómo responde por WhatsApp. La simulación usa datos ficticios y no envía mensajes.</p>
    </header>
    <Conversacion />
    <div className={css.pie}>
      <div>
        <h2>¿Qué consulta se repite en tu empresa?</h2>
        <p>En 30 minutos podemos revisar un ejemplo sin datos personales, identificar qué sistema tiene la respuesta y definir cuándo conviene que intervenga tu equipo.</p>
      </div>
      <div>
        <ReunionWhatsApp origen="demo_whatsapp"/>
        <Link href="/industria/logistica#inventario">Probar el cálculo de stock disponible →</Link>
      </div>
    </div>
  </div>;
}
