// Describe un error para los logs SIN copiar su contenido.
// Los errores de Supabase/PostgREST pueden traer en `details` (y a veces en
// `message`) la fila rechazada, con correo, teléfono o texto libre del
// visitante. Por eso solo se registra un código validado y una categoría fija.

const CODIGOS: Record<string, string> = {
  "23502": "falta un dato obligatorio",
  "23503": "referencia a un registro que no existe",
  "23505": "registro duplicado",
  "23514": "no cumple una restriccion",
  "22001": "texto mas largo que la columna",
  "42501": "sin permiso (RLS o rol)",
  "42P01": "la tabla no existe",
  "42703": "la columna no existe",
  PGRST204: "columna desconocida en el esquema",
  PGRST301: "token invalido o vencido",
};

// Listas cerradas: ningún valor del error se copia al log si no está aquí.
const CLASES = new Set([
  "Error",
  "TypeError",
  "RangeError",
  "SyntaxError",
  "AbortError",
  "TimeoutError",
  "PostgrestError",
  "AuthApiError",
  "AuthError",
  "StorageError",
  "FunctionsHttpError",
  "ResendNotConfiguredError",
  "ResendSendError",
]);

// Identificadores estructurados de Resend (campo `name` de su error).
const CATEGORIAS_ENVIO = new Set([
  "rate_limit_exceeded",
  "daily_quota_exceeded",
  "monthly_quota_exceeded",
  "validation_error",
  "missing_api_key",
  "invalid_api_key",
  "restricted_api_key",
  "invalid_from_address",
  "invalid_access",
  "not_found",
  "application_error",
  "internal_server_error",
  "dominio_sin_verificar",
]);

/** Categoría fija de un error de Resend, derivada de su identificador estructurado. */
export function categoriaEnvioResend(error: unknown): string {
  if (!error || typeof error !== "object") return "otro";
  const e = error as Record<string, unknown>;
  const nombre = typeof e.name === "string" ? e.name : "";
  if (!CATEGORIAS_ENVIO.has(nombre)) return "otro";
  // El dominio sin verificar llega como validation_error: se separa por el
  // texto solo para elegir la categoría; el texto nunca se registra.
  if (nombre === "validation_error" && typeof e.message === "string" && /domain.*not verified|not verified/i.test(e.message)) {
    return "dominio_sin_verificar";
  }
  return nombre;
}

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

  // Cada propiedad se lee una sola vez: lo que se valida es lo que se formatea
  // (un getter podria devolver valores distintos entre lecturas).
  const code = o.code;
  const status = o.status;
  const name = o.name;
  const categoriaEnvio = o.categoriaEnvio;
  const msg = o.message;

  if (typeof code === "string" && code !== "") {
    if (Object.hasOwn(CODIGOS, code)) partes.push(`code=${code}`, `tipo=${CODIGOS[code]}`);
    else partes.push("code=otro");
  }
  if (typeof status === "number") {
    partes.push(Number.isInteger(status) && status >= 100 && status <= 599 ? `status=${status}` : "status=otro");
  }
  if (typeof name === "string") partes.push(`clase=${CLASES.has(name) ? name : "otro"}`);
  if (typeof categoriaEnvio === "string") {
    partes.push(`envio=${CATEGORIAS_ENVIO.has(categoriaEnvio) ? categoriaEnvio : "otro"}`);
  }

  const mensaje = typeof msg === "string" ? msg : "";
  const categoria = PATRONES.find(([re]) => re.test(mensaje))?.[1];
  if (categoria) partes.push(`categoria=${categoria}`);

  return partes.length ? partes.join(" · ") : "tipo=desconocido";
}
