import Image from "next/image";
import MotionSection from "@/components/ui/MotionSection";
import OpenModalButton from "@/components/ui/OpenModalButton";
import TrackedLink from "@/components/ui/TrackedLink";

// Imágenes generadas con GPT Image (3-dic-2026), mismo estilo que el hero.
const RUBROS = [
  {
    slug: "logistica",
    nombre: "Logística y puertos",
    ejemplos: ["Citas y turnos de camiones", "Seguimiento de carga en un solo lugar"],
  },
  {
    slug: "agro",
    nombre: "Agroindustria y packing",
    ejemplos: ["Planificación de cosecha y packing", "Trazabilidad de lotes y despachos"],
  },
  {
    slug: "acuicultura",
    nombre: "Acuicultura",
    ejemplos: ["Registros de centros en una base única", "Alertas e informes automáticos"],
  },
  {
    slug: "mineria",
    nombre: "Minería e industria",
    ejemplos: ["Mantención y dotación planificadas", "Indicadores de seguridad al día"],
  },
  {
    slug: "comercio",
    nombre: "Comercio y retail",
    ejemplos: ["Inventario y reposición sin quiebres", "Ventas, bodega y despacho conectados"],
  },
  {
    slug: "servicios",
    nombre: "Servicios y salud",
    ejemplos: ["Agenda y atención por WhatsApp", "Procesos administrativos sin papeles"],
  },
];

export default function RubrosSection() {
  return (
    <section id="rubros" className="bg-background py-20 lg:py-28">
      <div className="container-content">
        <MotionSection className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Para cada rubro</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4">
            Cada empresa es distinta. La solución también.
          </h2>
          <p className="text-base text-muted-foreground font-body leading-relaxed">
            No vendemos un software igual para todos: diseñamos a la medida de tu operación,
            con las herramientas que ya usas.
          </p>
        </MotionSection>

        <p className="sm:hidden text-xs text-muted-foreground font-body mb-3 text-center">Desliza para ver los 6 rubros →</p>
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 sm:pb-0">
          {RUBROS.map((r, i) => (
            <MotionSection key={r.slug} delay={i * 0.05} className="min-w-[82%] sm:min-w-0 snap-start">
              <article className="group h-full rounded-2xl border border-muted bg-white overflow-hidden hover:shadow-card-hover transition-shadow">
                <div className="relative aspect-[3/2] bg-[#FAFAF7] overflow-hidden">
                  <Image
                    src={`/rubros/${r.slug}.webp`}
                    alt={`Ilustración: ${r.nombre.toLowerCase()} con sus procesos conectados`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                    className="object-contain p-2 mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">{r.nombre}</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground font-body">
                    {r.ejemplos.map((e) => (
                      <li key={e} className="flex gap-2">
                        <span className="text-primary" aria-hidden>→</span>
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionSection>
          ))}
        </div>

        <MotionSection delay={0.1} className="mt-10 text-center">
          <p className="text-foreground font-body mb-4">
            ¿Seguridad privada, contact center, courier o aseo? Turnos y cobertura con la dotación justa:{" "}
            <TrackedLink
              href="/demos/turnos"
              ctaName="Probar demo de turnos"
              location="rubros_turnos"
              className="font-semibold text-primary hover:underline"
            >
              prueba la demo de turnos <span aria-hidden="true">→</span>
            </TrackedLink>
          </p>
          <p className="text-muted-foreground font-body mb-4">¿Tu rubro no está? Igual conversemos: el método es el mismo.</p>
          <OpenModalButton
            location="rubros"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold font-body text-sm hover:bg-primary/90 transition-colors"
          >
            Cuéntanos tu caso →
          </OpenModalButton>
        </MotionSection>
      </div>
    </section>
  );
}
