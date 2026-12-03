import Image from "next/image";
import MotionSection from "@/components/ui/MotionSection";

/**
 * La tesis de Diego en una imagen: primero se ordenan las bases (datos y
 * procesos), después se construye encima. Imagen generada con GPT Image.
 */
export default function AntesDespuesSection() {
  return (
    <section id="enfoque" className="bg-card border-y border-muted py-20 lg:py-28">
      <div className="container-content">
        <MotionSection className="max-w-2xl mb-10">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Nuestro enfoque</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Primero ordenamos. Después construimos encima.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            Conectamos lo que hoy está repartido y dejamos una base sólida. Sobre ella sumamos lo que
            tu empresa necesita, y nada que no necesite.
          </p>
        </MotionSection>

        <MotionSection delay={0.05}>
          <figure className="relative overflow-hidden rounded-2xl border border-muted bg-white shadow-card">
            <Image
              src="/hero/antes-y-despues.webp"
              alt="Ilustración: a la izquierda, una operación desordenada (puerto, packing, salmonicultura, camiones, papeles y cables); a la derecha, la misma operación ordenada y conectada a una base de datos central con tableros"
              width={1536}
              height={1024}
              sizes="(max-width: 1100px) 100vw, 1036px"
              className="w-full h-auto"
            />
            <figcaption className="absolute inset-x-3 bottom-3 flex justify-between gap-2 text-[11px] sm:text-sm font-body">
              <span className="rounded-lg bg-white/90 backdrop-blur px-3 py-1.5 text-foreground shadow">Antes: todo repartido</span>
              <span className="rounded-lg bg-primary text-white px-3 py-1.5 shadow">Después: todo conectado</span>
            </figcaption>
          </figure>
        </MotionSection>

        <MotionSection delay={0.1} className="mt-6 grid sm:grid-cols-3 gap-3 text-sm font-body">
          {[
            ["1", "Conectamos tus fuentes", "planillas, sistemas, WhatsApp, terreno"],
            ["2", "Dejamos una base sólida", "una sola versión de los datos, con control"],
            ["3", "Construimos encima", "automatización, tableros, planificación, IA"],
          ].map(([n, t, d]) => (
            <div key={n} className="flex items-start gap-3 rounded-xl bg-white border border-muted p-4">
              <span className="w-7 h-7 shrink-0 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{n}</span>
              <div>
                <p className="font-semibold text-foreground">{t}</p>
                <p className="text-muted-foreground text-xs">{d}</p>
              </div>
            </div>
          ))}
        </MotionSection>
      </div>
    </section>
  );
}
