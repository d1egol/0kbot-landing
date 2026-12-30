"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import TrackedLink from "@/components/ui/TrackedLink";
import { trackEvent } from "@/lib/analytics";
import css from "./serie.module.css";

const episodios = {
  acuicultura: {
    id: "salmon",
    titulo: "Del sur de Chile al sushi en Japón",
    pregunta: "¿Basta con medir el frío al llegar?",
    tiempo: "1:07",
    accion: "Simular la cadena de frío",
    url: "/demos/cadena-de-frio",
  },
  logistica: {
    id: "puerto",
    titulo: "San Antonio, del barco al volante",
    pregunta: "Si el auto se queda en el patio, ¿cómo vuelve el chofer?",
    tiempo: "1:12",
    accion: "Evaluar mi operación logística",
    url: "/evaluacion#logistica",
  },
};

type Rubro = keyof typeof episodios;
type Episodio = (typeof episodios)[Rubro];

function Capitulo({ video, origen }: { video: Episodio; origen: string }) {
  const ventana = useRef<HTMLDialogElement>(null);
  const medio = useRef<HTMLVideoElement>(null);
  const iniciado = useRef(false);
  const [error, setError] = useState(false);
  const ruta = "/serie/" + video.id;
  const datos = { episodio: video.id, origen };

  function abrir() {
    const player = medio.current;
    if (!player || !ventana.current) return;
    iniciado.current = false;
    setError(false);
    ventana.current.showModal();
    // Asignar la fuente durante el gesto conserva la reproducción en Safari.
    player.src = ruta + ".mp4";
    player.play().catch(() => {
      // Si el dispositivo exige otro toque, los controles siguen disponibles.
      if (player.error && ventana.current?.open) setError(true);
    });
  }

  function detener() {
    const player = medio.current;
    if (!player) return;
    player.pause();
    player.removeAttribute("src");
    player.load();
  }

  return (
    <>
      <button type="button" className={css.capitulo} onClick={abrir}
        aria-haspopup="dialog" aria-label={`Reproducir ${video.titulo}, ${video.tiempo}`}>
        <Image src={ruta + ".webp"} alt="" fill unoptimized loading="lazy" />
        <span className={css.reproducir}><Play size={20} fill="currentColor" aria-hidden /></span>
        <span className={css.tiempo}>{video.tiempo}</span>
        <span className={css.titulo}>{video.titulo}</span>
      </button>
      <dialog className={css.visor} ref={ventana} aria-label={video.titulo} onClose={detener}
        onClick={e => { if (e.target === e.currentTarget) ventana.current?.close(); }}>
        <div className={css.panel}>
          <div className={css.barra}>
            <span>Cómo llega a ti</span>
            <button type="button" aria-label="Cerrar video" onClick={() => ventana.current?.close()}>
              <X size={25} aria-hidden />
            </button>
          </div>
          <video aria-label={video.titulo} ref={medio} controls playsInline preload="none"
            onError={() => { if (ventana.current?.open) setError(true); }}
            onPlaying={() => {
              if (!iniciado.current) trackEvent("video_inicio", datos);
              iniciado.current = true;
            }}
            onEnded={() => trackEvent("video_completo", datos)}>
            <track kind="captions" label="Español" srcLang="es" src={ruta + ".vtt"} default />
          </video>
          {error ? <a href={ruta + ".mp4"}>Abrir el video directamente ↗</a> :
            <TrackedLink href={video.url} ctaName={video.id} location="serie" prefetch={false}>
              {video.accion} →
            </TrackedLink>}
        </div>
      </dialog>
    </>
  );
}

export default function SerieIndustrial({ rubro }: { rubro?: Rubro }) {
  const actual = rubro && episodios[rubro];
  return (
    <section className={css.serie} data-sector={rubro} id="como-llega-a-ti" aria-labelledby="titulo-serie">
      <div className={css.texto}>
        <span className={css.etiqueta}>{actual ? "Cómo llega a ti" : "Serie industrial"}</span>
        <h2 id="titulo-serie">{actual ? actual.pregunta : "Cómo llega a ti."}</h2>
        <span className={css.nota}>Recreaciones con IA y simulaciones de 0kbot.</span>
      </div>
      {(actual ? [actual] : Object.values(episodios)).map(video =>
        <Capitulo video={video} origen={rubro ?? "inicio"} key={video.id} />
      )}
    </section>
  );
}
