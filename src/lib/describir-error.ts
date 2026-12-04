/**
 * Texto legible de un error para los logs.
 * Los errores de Supabase (PostgrestError) son objetos planos: `String(err)` daba
 * "[object Object]" y escondía la causa (visto en producción el 3-dic-2026).
 */
export function describirError(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object") {
    const o = err as Record<string, unknown>;
    const partes = ["message", "code", "details", "hint", "status"]
      .filter((k) => o[k] !== undefined && o[k] !== null && o[k] !== "")
      .map((k) => `${k}=${String(o[k])}`);
    if (partes.length) return partes.join(" · ");
    try {
      return JSON.stringify(err);
    } catch {
      return Object.prototype.toString.call(err);
    }
  }
  return String(err);
}
