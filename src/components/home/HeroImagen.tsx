"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./RedOperativa.module.css";

// Coordenadas del original de 1334 × 1179. Cada pulso sigue una fibra de la ilustración.
const fibras = [
  "M266 576 C355 613 350 582 411 653 Q435 679 510 682 Q597 658 659 708",
  "M1083 615 C1003 614 1048 688 933 676 Q882 670 831 683 Q745 659 669 708",
  "M319 871 Q359 823 467 833 C618 846 596 771 659 708",
  "M669 708 C760 720 741 813 832 843 Q863 852 922 848",
  "M659 708 C657 556 664 519 618 477 Q539 417 492 449",
  "M664 708 C679 555 625 529 752 437 Q810 397 846 367",
  "M568 387 Q593 313 601 296 Q600 220 643 212",
  "M713 273 Q746 251 746 315 Q808 354 810 431",
];
const nodos = [[266,576],[1083,615],[467,833],[832,843],[568,387],[752,437],[601,296],[713,273],[664,708]];

export default function HeroImagen() {
  const zona = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    const el = zona.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={zona} className={styles.escena} data-activa={visible && !pausa}>
      <div className={styles.lienzo}>
        <Image
          src="/red/operacion.webp"
          alt="Una red neuronal luminosa conecta un puerto, una planta, un camión y una oficina."
          width={1334}
          height={1179}
          sizes="(max-width: 700px) 100vw, 680px"
          priority
          className="block w-full h-auto"
        />
        <svg viewBox="0 0 1334 1179" aria-hidden="true" className={styles.senales}>
          {fibras.map((d, i) => (
            <path key={d} d={d} pathLength="100" className={styles.fibra}
              style={{ animationDelay: `-${i * 0.71}s` }} />
          ))}
          {nodos.map(([cx, cy], i) => (
            <circle key={cx} cx={cx} cy={cy} r={i < 4 ? 15 : 19}
              className={styles.nodo} style={{ animationDelay: `-${i * 0.63}s` }} />
          ))}
        </svg>
      </div>
      <button type="button" className={styles.control}
        onClick={() => setPausa((p) => !p)}
        aria-label={pausa ? "Reanudar animación de la red" : "Pausar animación de la red"}>
        {pausa ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}
      </button>
    </div>
  );
}
