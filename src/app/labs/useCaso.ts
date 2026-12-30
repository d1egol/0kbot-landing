"use client";

import { useEffect, useState } from "react";

// El enlace conserva el caso para una reunión. Nunca incluye datos del visitante.
export function useCaso(casos: readonly { id: string }[]) {
  const [indice, activar] = useState(0);
  useEffect(() => {
    function leerEnlace() {
      const i = casos.findIndex(c => "#" + c.id === window.location.hash);
      if (i >= 0) activar(i);
    }
    leerEnlace();
    window.addEventListener("hashchange", leerEnlace);
    return () => window.removeEventListener("hashchange", leerEnlace);
  }, [casos]);

  function elegir(i: number) {
    activar(i);
    window.history.replaceState(null, "", "#" + casos[i].id);
  }
  return { indice, elegir };
}
