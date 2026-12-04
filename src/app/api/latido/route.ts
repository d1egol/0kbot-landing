import { type NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createAdminClient } from "@/lib/supabase";
import { logError, newRequestId } from "@/lib/logger";
import { describirError } from "@/lib/describir-error";

// Latido diario (cron de Vercel, ver vercel.json). El proyecto gratis de
// Supabase se pausa tras 7 días sin actividad; esta consulta liviana lo mantiene
// despierto. Vercel envía `Authorization: Bearer $CRON_SECRET` en cada cron.
export const dynamic = "force-dynamic";

function autorizado(request: NextRequest): boolean {
  const secreto = process.env.CRON_SECRET;
  if (!secreto) return false;
  const esperado = Buffer.from(`Bearer ${secreto}`);
  const recibido = Buffer.from(request.headers.get("authorization") ?? "");
  return recibido.length === esperado.length && timingSafeEqual(recibido, esperado);
}

export async function GET(request: NextRequest) {
  if (!autorizado(request)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const ctx = { flow: "latido", endpoint: "/api/latido", requestId: newRequestId() };
  try {
    // Solo `id` y una fila: la respuesta no devuelve datos de la tabla.
    const { error } = await createAdminClient().from("leads").select("id").limit(1);
    if (error) throw error;
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    logError("Latido a Supabase falló", {
      ...ctx,
      result: "fail",
      errorCode: "latido_failed",
      err: describirError(err),
    });
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
