import Image from "next/image";
import MotionSection from "@/components/ui/MotionSection";
import { ArrowRight, ArrowDown, ShieldCheck, History, CheckCheck } from "lucide-react";

/**
 * Tesis de 0kbot (Diego, 3-dic-2026): la información de las empresas está
 * dispersa; consolidar datos y procesos es la base, y sobre ella se agregan
 * capas útiles. «Sentar buenas bases y construir encima, no construir por
 * construir.» Ilustración en HTML (no imagen) para que se lea bien en móvil.
 */

// Fuentes dispersas: posición en % dentro de la caja «Antes».
const FUENTES_CAOS = [
  { texto: "Excel v3", x: 4, y: 8 },
  { texto: "WhatsApp", x: 56, y: 4 },
  { texto: "Correos", x: 28, y: 36 },
  { texto: "PDFs", x: 70, y: 40 },
  { texto: "ERP", x: 6, y: 66 },
  { texto: "final_FINAL.xlsx", x: 42, y: 74 },
];

// Líneas cruzadas entre fuentes (coordenadas del viewBox 0-100).
const ENREDO = [
  "M14 14 C 40 40, 60 0, 68 10",
  "M14 14 C 20 60, 50 30, 38 42",
  "M68 10 C 90 30, 70 60, 78 46",
  "M38 42 C 60 80, 30 60, 14 72",
  "M78 46 C 70 90, 60 70, 56 80",
  "M14 72 C 40 95, 70 100, 56 80",
  "M38 42 C 50 50, 70 40, 78 46",
  "M68 10 C 40 30, 20 80, 14 72",
];

// «Hoy se puede integrar de todo» (Diego, 3-dic-2026).
const FUENTES = [
  "ERP",
  "CRM",
  "Excel y Sheets",
  "Correo",
  "WhatsApp",
  "Facturas y PDFs",
  "SII",
  "Bancos",
  "E-commerce",
  "GPS de flota",
  "Sensores IoT",
  "Cámaras",
  "APIs",
];

const GOBERNANZA = [
  { icon: ShieldCheck, texto: "Permisos claros" },
  { icon: History, texto: "Trazabilidad" },
  { icon: CheckCheck, texto: "Reglas que se verifican" },
];

// De arriba hacia abajo; la sangría crece hacia arriba (como un edificio).
const CAPAS = [
  { nombre: "Agentes de IA con revisión humana", sangria: "mx-8" },
  { nombre: "Optimización y simulación", sangria: "mx-6" },
  { nombre: "Tableros e indicadores", sangria: "mx-4" },
  { nombre: "Automatización de procesos", sangria: "mx-2" },
];

function Flecha() {
  return (
    <div className="flex items-center justify-center text-primary" aria-hidden>
      <ArrowDown className="w-6 h-6 lg:hidden" />
      <ArrowRight className="w-6 h-6 hidden lg:block" />
    </div>
  );
}

export default function BasesSection() {
  return (
    <section id="enfoque" className="bg-background py-20 lg:py-28">
      <div className="container-content">
        <MotionSection className="max-w-3xl mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">
            Nuestro enfoque
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Primero las bases. Después, todo lo demás.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            La mayoría de las empresas no tiene un problema de IA: tiene la información repartida en
            planillas, correos y sistemas que no se hablan. Consolidar datos y procesos es la base, y
            sobre ella se suman capas útiles —automatización, tableros, optimización, agentes—.
            No construimos por construir.
          </p>
        </MotionSection>

        <MotionSection delay={0.03} className="hidden md:block mb-10">
          <figure className="relative overflow-hidden rounded-2xl border border-muted bg-white">
            <Image
              src="/hero/antes-y-despues.webp"
              alt="A la izquierda, una operación real y desordenada (puerto, packing, salmonicultura, camiones, papeles y cables); a la derecha, la misma operación convertida en un sistema ordenado y conectado a una base de datos central con tableros"
              width={1536}
              height={1024}
              sizes="(max-width: 1100px) 100vw, 1036px"
              className="w-full h-auto"
            />
            <figcaption className="absolute left-4 bottom-4 flex gap-2 text-xs font-body">
              <span className="rounded-md bg-white/90 backdrop-blur px-2.5 py-1 text-foreground shadow">Antes: operación real, datos repartidos</span>
              <span className="rounded-md bg-primary text-white px-2.5 py-1 shadow">Después: la misma operación, ordenada y conectada</span>
            </figcaption>
          </figure>
        </MotionSection>

        <MotionSection delay={0.05}>
          <div className="grid lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
            {/* 1 · Antes */}
            <figure className="rounded-xl border border-muted bg-white p-5 flex flex-col">
              <figcaption className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Antes · información repartida
              </figcaption>
              <div className="relative h-56 rounded-lg bg-background border border-dashed border-muted overflow-hidden">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden
                >
                  {ENREDO.map((d) => (
                    <path
                      key={d}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      className="text-muted-foreground/40"
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
                {FUENTES_CAOS.map((f) => (
                  <span
                    key={f.texto}
                    className="absolute text-[11px] font-mono bg-white border border-muted rounded px-2 py-1 text-foreground shadow-sm"
                    style={{ left: `${f.x}%`, top: `${f.y}%` }}
                  >
                    {f.texto}
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-body mt-3 leading-relaxed">
                La misma cifra en tres versiones, copiada a mano. Nadie sabe cuál es la buena.
              </p>
            </figure>

            <Flecha />

            {/* 2 · La base */}
            <figure className="rounded-xl border border-primary/40 bg-white p-5 flex flex-col">
              <figcaption className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">
                Primero · sentar las bases
              </figcaption>
              <div className="flex flex-wrap gap-1.5 justify-center mb-2">
                {FUENTES.map((f) => (
                  <span key={f} className="text-[11px] font-mono bg-background border border-muted rounded px-2 py-1 text-foreground">
                    {f}
                  </span>
                ))}
              </div>
              <div className="flex justify-center text-primary/60 mb-2" aria-hidden>
                <ArrowDown className="w-4 h-4" />
                <ArrowDown className="w-4 h-4" />
                <ArrowDown className="w-4 h-4" />
              </div>
              <div className="rounded-lg bg-primary text-white p-4 space-y-3 flex-1">
                <div>
                  <p className="font-heading font-bold text-base leading-snug">Datos y procesos consolidados</p>
                  <p className="text-xs text-white/75 font-body">Una sola fuente de verdad, integrada a lo que ya usas</p>
                </div>
                <ul className="space-y-1.5">
                  {GOBERNANZA.map((g) => {
                    const Icon = g.icon;
                    return (
                      <li key={g.texto} className="flex items-center gap-2 text-sm font-body">
                        <Icon className="w-4 h-4 text-accent-glow shrink-0" aria-hidden />
                        {g.texto}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="text-sm text-muted-foreground font-body mt-3 leading-relaxed">
                Hoy se puede integrar casi todo. Integrar y ordenar es el trabajo menos vistoso y el que
                más rinde.
              </p>
            </figure>

            <Flecha />

            {/* 3 · Las capas */}
            <figure className="rounded-xl border border-muted bg-white p-5 flex flex-col">
              <figcaption className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Después · capas útiles encima
              </figcaption>
              <div className="flex-1 flex flex-col justify-end gap-1.5">
                {CAPAS.map((c) => (
                  <div
                    key={c.nombre}
                    className={`${c.sangria} rounded-md border border-primary/25 bg-primary/5 px-3 py-2 text-center text-sm font-body text-foreground`}
                  >
                    {c.nombre}
                  </div>
                ))}
                <div className="rounded-md bg-primary text-white px-3 py-2.5 text-center text-sm font-semibold font-body">
                  Base: datos y procesos consolidados
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-body mt-3 leading-relaxed">
                Cada capa se apoya en la de abajo. Sin base, cualquier capa se cae.
              </p>
            </figure>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
