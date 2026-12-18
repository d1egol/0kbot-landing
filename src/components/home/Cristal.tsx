import { useEffect, useRef } from "react";

// Los filamentos se dibujan entre puntos reales de la imagen y el centro de la red.
// El desplazamiento solo cambia la longitud visible. La geometría se calcula al redimensionar.
export default function Cristal({ activo }: { activo: boolean }) {
  const puente = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = puente.current;
    const contenedor = svg?.parentElement;
    const arte = contenedor?.querySelector<HTMLElement>(".organismo");
    const mapa = contenedor?.querySelector<HTMLElement>(".mapa");
    const portada = contenedor?.querySelector<HTMLElement>("#inicio");
    if (!svg || !arte || !mapa || !portada || !contenedor) return;

    let borde = 0, final = 0, frame = 0;
    const avance = () => {
      frame = 0;
      const visible = innerHeight - contenedor.getBoundingClientRect().top;
      const t = Math.max(0, Math.min(1, (visible - borde + 80) / (final - borde + 40)));
      svg.style.strokeDashoffset = activo ? String(1 - t) : "0";
    };
    const dibujar = () => {
      const caja = contenedor.getBoundingClientRect();
      const imagen = arte.getBoundingClientRect();
      const red = mapa.getBoundingClientRect();
      const cx = red.left - caja.left + red.width / 2;
      final = red.top - caja.top + red.height / 2;
      borde = portada.offsetHeight;
      const vertical = caja.width <= 850;
      const lateral = vertical ? caja.width * .93 : red.right - caja.left + 25;
      const giro = red.top - caja.top - 12;
      svg.setAttribute("viewBox", `0 0 ${caja.width} ${caja.height}`);
      svg.querySelectorAll("path").forEach((linea, i) => {
        const delta = i - 2.5;
        const x = imagen.left - caja.left + imagen.width * (.23 + delta * .04);
        const y = Math.min(borde - 35, imagen.top - caja.top + imagen.height * (.74 - delta * .025));
        const paso = caja.width * (vertical ? .69 : .63) + delta * 7;
        const costado = lateral + delta * 6;
        linea.setAttribute("d", [
          `M${x} ${y}`,
          `C${x + 25} ${y + 90} ${paso} ${borde - 62} ${paso} ${borde}`,
          `C${paso + (vertical ? 0 : 90)} ${borde + (vertical ? 65 : 135)} ${costado + (vertical ? 0 : 115)} ${giro - (vertical ? 110 : 80)} ${costado} ${giro - 6}`,
          `C${costado} ${giro + 34} ${cx + delta * 18} ${giro - 58} ${cx} ${final}`,
        ].join(" "));
      });
      avance();
    };
    const alBajar = () => {
      if (!frame && scrollY <= final + innerHeight) frame = requestAnimationFrame(avance);
    };
    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = arte.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      arte.style.setProperty("--luz-x", x * 100 + "%");
      arte.style.setProperty("--luz-y", y * 100 + "%");
      arte.style.setProperty("--dx", (x - .5) * 32 + "px");
      arte.style.setProperty("--dy", (y - .5) * 32 + "px");
    };
    const salir = () => {
      for (const variable of ["--luz-x", "--luz-y", "--dx", "--dy"]) arte.style.removeProperty(variable);
    };
    const observador = typeof ResizeObserver !== "undefined" ? new ResizeObserver(dibujar) : null;
    observador?.observe(contenedor);
    observador?.observe(mapa);
    observador?.observe(arte);
    dibujar();
    window.addEventListener("resize", dibujar);
    if (activo) {
      window.addEventListener("scroll", alBajar, { passive: true });
      arte.addEventListener("pointermove", alMover);
      arte.addEventListener("pointerleave", salir);
    }
    return () => {
      observador?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", dibujar);
      window.removeEventListener("scroll", alBajar);
      arte.removeEventListener("pointermove", alMover);
      arte.removeEventListener("pointerleave", salir);
      salir();
    };
  }, [activo]);

  return (
    <svg className="filamentos" ref={puente} aria-hidden="true" preserveAspectRatio="none">
      {[1, 2, 3, 4, 5, 6].map(n => <path key={n} pathLength="1" />)}
    </svg>
  );
}
