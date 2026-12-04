// Describe un error para los logs SIN copiar su contenido.
// Los errores de Supabase/PostgREST pueden traer en `details` (y a veces en
// `message`) la fila rechazada, con correo, teléfono o texto libre del
// visitante. Por eso solo se registra un código validado y una categoría fija.

const CODIGOS: Record<string, string> = {
  "23502": "falta un dato obligatorio",
  "23505": "registro duplicado",
  "23514": "no cumple una restriccion",
  "22001": "texto mas largo que la columna",
  "42501": "sin permiso (RLS o rol)",
  "42P01": "la tabla no existe",
  "42703": "la columna no existe",
  PGRST204: "columna desconocida en el esquema",
  PGRST301: "token invalido o vencido",
};

const CODIGO_VALIDO = /^(?:[0-9A-Z]{5}|PGRST\d{3})$/;
const NOMBRE_VALIDO = /^[A-Za-z_]{1,40}$/;

// Categorías por patrón del mensaje: se registra la categoría, nunca el mensaje.
const PATRONES: Array<[RegExp, string]> = [
  [/fetch failed|ECONNREFUSED|ENOTFOUND|ETIMEDOUT|ECONNRESET|network/i, "red: no conecta con el servicio (proyecto pausado o caido)"],
  [/jwt|api key|apikey|unauthori[sz]ed/i, "credencial invalida"],
  [/timeout|timed out/i, "tiempo de espera agotado"],
];

export function describirError(err: unknown): string {
  if (!err || typeof err !== "object") return "tipo=desconocido";
  const o = err as Record<string, unknown>;
  const partes: string[] = [];

  if (typeof o.code === "string" && CODIGO_VALIDO.test(o.code)) {
    partes.push(`code=${o.code}`, `tipo=${CODIGOS[o.code] ?? "error de base de datos"}`);
  }
  if (typeof o.status === "number") partes.push(`status=${o.status}`);
  if (typeof o.name === "string" && NOMBRE_VALIDO.test(o.name)) partes.push(`clase=${o.name}`);

  const mensaje = typeof o.message === "string" ? o.message : "";
  const categoria = PATRONES.find(([re]) => re.test(mensaje))?.[1];
  if (categoria) partes.push(`categoria=${categoria}`);

  return partes.length ? partes.join(" · ") : "tipo=desconocido";
}
