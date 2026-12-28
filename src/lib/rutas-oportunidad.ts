export const rutaCatalogo = "/servicios/ia-por-rubro";

export function clave(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function rutaCaso(slug: string, tema: string, etapa: string = "diagnostico") {
  return rutaCatalogo + "#" + [slug, clave(tema), etapa].join("/");
}


export function evaluarCaso(slug: string, tema: string) {
  return "/evaluacion#" + slug + "/" + clave(tema);
}
