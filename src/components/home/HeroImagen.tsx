import Image from "next/image";
import { Database, TrendingDown } from "lucide-react";

/**
 * Imagen principal: ecosistema de una empresa chilena (puerto, packing,
 * salmonicultura, minería, bodega, flota, oficina, ERP, POS, nube) integrado
 * en una base de datos central. Generada con GPT Image vía Codex (plan de
 * ChatGPT, 3-dic-2026). El texto va en HTML encima para que se lea nítido.
 */
export default function HeroImagen() {
  return (
    <div className="hero-fade hero-fade-3 relative order-first lg:order-last -mt-4 sm:mt-0 max-w-[420px] sm:max-w-none mx-auto w-full">
      <div className="relative aspect-[1176/1024] w-full">
        <Image
          src="/hero/ecosistema-integrado.webp"
          alt="Maqueta de una empresa chilena —puerto, packing de cerezas, salmonicultura, minería, bodega, camiones, oficina, punto de venta y servidores— conectada por líneas de datos a una base central"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-contain mix-blend-multiply"
        />
      </div>

      {/* Etiqueta de la base, sobre el núcleo de la imagen */}
      <div className="hidden sm:block absolute left-0 top-[78%] rounded-xl bg-white/90 backdrop-blur border border-primary/20 shadow-lg px-3 py-2 max-w-[58%]">
        <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-primary font-body">
          <Database className="w-3.5 h-3.5" aria-hidden />
          Una sola base de datos
        </p>
        <p className="text-[10px] sm:text-[11px] text-muted-foreground font-body leading-snug">
          ERP, planillas, WhatsApp, sensores, bancos: todo integrado y con trazabilidad
        </p>
      </div>

      {/* Resultado, abajo a la derecha */}
      <div className="hidden sm:block absolute right-0 bottom-[4%] rounded-xl bg-primary text-white shadow-xl px-3 py-2">
        <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-accent-glow font-mono">
          <TrendingDown className="w-3.5 h-3.5" aria-hidden />
          Turnos optimizados
        </p>
        <p className="font-heading font-bold text-lg leading-tight">−35 % de costo</p>
        <p className="text-[10px] text-white/70 font-body">misma cobertura · ejemplo de la demo</p>
      </div>
    </div>
  );
}
