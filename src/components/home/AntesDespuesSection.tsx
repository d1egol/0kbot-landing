import Image from "next/image";
import { CalendarClock, FileCheck2, Headphones, UsersRound } from "lucide-react";
import MotionSection from "@/components/ui/MotionSection";

const areas = [
  { nombre: "Clientes", icono: Headphones, ejemplo: "Cada consulta queda con un responsable y una fecha de respuesta." },
  { nombre: "Proveedores", icono: FileCheck2, ejemplo: "Compras recibe un aviso si la factura difiere de lo acordado." },
  { nombre: "Servicios", icono: CalendarClock, ejemplo: "Al cambiar una visita, se actualiza la agenda y se avisa al cliente." },
  { nombre: "RR. HH.", icono: UsersRound, ejemplo: "Si queda un turno sin cubrir, el equipo sabe a quién contactar." },
];

export default function AntesDespuesSection() {
  return (
    <section id="enfoque" aria-labelledby="titulo-enfoque" className="bg-card border-y border-muted py-14 lg:py-24">
      <div className="container-content">
        <MotionSection className="max-w-3xl mb-7 lg:mb-10">
          <p className="text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-3">Nuestro enfoque</p>
          <h2 id="titulo-enfoque" className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-4 text-balance">
            Tus equipos conectados, cada uno con la información que necesita.
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground font-body leading-relaxed">
            Conectamos tus planillas, correos y sistemas. Con los datos ordenados, usamos IA para
            clasificar solicitudes, detectar diferencias y avisar a tiempo a quien puede resolverlas.
          </p>
        </MotionSection>

        <MotionSection delay={0.05}>
          <figure className="rounded-2xl overflow-hidden bg-[#04132d] text-white">
            <div className="relative">
              <Image
                src="/red/enfoque.webp"
                alt="Cuatro personas de distintas áreas trabajan conectadas por una red luminosa sobre la mesa."
                width={1774}
                height={887}
                sizes="(min-width: 1280px) 1120px, (min-width: 768px) 90vw, 100vw"
                className="block w-full h-auto"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#04132d] to-transparent" />
            </div>
            <figcaption>
              <ul className="grid min-[375px]:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 px-5 pb-7 pt-3 sm:p-8 lg:pt-4 font-body">
                {areas.map(({ nombre, icono: Icono, ejemplo }) => (
                  <li key={nombre} className="min-w-0">
                    <h3 className="flex items-center gap-2 font-semibold text-base text-sky-300 mb-1.5">
                      <Icono size={19} className="shrink-0" aria-hidden="true" />
                      {nombre}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-100">{ejemplo}</p>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </MotionSection>
      </div>
    </section>
  );
}
