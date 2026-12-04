import { type NextRequest, NextResponse, after } from "next/server";
import { createAdminClient } from "@/lib/supabase";
import { leadSchema } from "@/lib/validations";
import { sendTransactionalEmail } from "@/lib/email";
import { rateLimitParseValidate } from "@/lib/api-handler";
import { logInfo, logError, newRequestId } from "@/lib/logger";
import { describirError } from "@/lib/describir-error";

export async function POST(request: NextRequest) {
  const requestId = newRequestId();
  const ctx = { flow: "lead", endpoint: "/api/leads", requestId };

  const guard = await rateLimitParseValidate(request, leadSchema);
  if (guard instanceof NextResponse) return guard;

  const lead = guard.data;
  logInfo("Guardando lead", { ...ctx, email: lead.email });

  // 1. Guardar en Supabase (crítico — si falla, retornamos 500)
  // El insert aplica defaults para columnas con NOT NULL; los emails reciben
  // el `lead` crudo y cada template decide cómo presentar campos vacíos
  // (ver lead-notification.ts y lead-confirmation.ts).
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("leads").insert({
      nombre: lead.nombre,
      email: lead.email,
      empresa: lead.empresa?.trim() || "(sin especificar)",
      cargo: lead.cargo ?? null,
      tamano_empresa: lead.tamano_empresa ?? null,
      problema: lead.problema ?? null,
      fuente: lead.fuente,
      estado: lead.estado,
    });
    if (error) throw error;
    logInfo("Lead guardado en Supabase", { ...ctx, email: lead.email, result: "ok" });
  } catch (err) {
    logError("Error guardando en Supabase", {
      ...ctx,
      result: "fail",
      errorCode: "supabase_insert_failed",
      err: describirError(err),
    });
    // Respaldo: si la base falla, el aviso a hola@ lleva todos los datos del
    // lead. Si ese correo sale, el lead no se pierde y el visitante ve éxito.
    // Si también falla, 500 para que el cliente muestre el error y el correo.
    try {
      await sendTransactionalEmail("lead", "notification", lead);
    } catch (mailErr) {
      logError("Falló también el correo de respaldo", {
        ...ctx,
        result: "fail",
        errorCode: "lead_lost",
        err: describirError(mailErr),
      });
      return NextResponse.json({ error: "Error interno al guardar el lead" }, { status: 500 });
    }
    logInfo("Lead enviado por correo de respaldo", { ...ctx, email: lead.email, result: "ok", errorCode: "lead_via_correo_respaldo" });
    // El aviso interno ya salió: el lead está recibido y la respuesta es 200 pase
    // lo que pase con la confirmación al visitante (no crítica, después de responder).
    try {
      after(async () => {
        try {
          await sendTransactionalEmail("lead", "confirmation", lead);
        } catch (confErr) {
          logError("Error email confirmación (respaldo)", {
            ...ctx,
            errorCode: "email_confirmation_failed",
            reason: describirError(confErr),
          });
        }
      });
    } catch (programarErr) {
      logError("No se pudo programar la confirmación (respaldo)", {
        ...ctx,
        errorCode: "email_confirmation_not_scheduled",
        reason: describirError(programarErr),
      });
    }
    return NextResponse.json(
      { success: true, leadSaved: false, notified: true },
      { status: 200 }
    );
  }

  // 2. Enviar emails (no crítico) — DESPUÉS de responder vía after(), fuera del
  // camino crítico del round-trip. El cliente recibe success apenas el lead
  // queda en Supabase; los envíos de Resend ya no suman latencia a la respuesta.
  // (Se quitó `emailSent` de la respuesta: ningún cliente lo consumía y ahora
  // el resultado del email no se conoce al momento de responder.)
  after(async () => {
    const [confirmResult, notifResult] = await Promise.allSettled([
      sendTransactionalEmail("lead", "confirmation", lead),
      sendTransactionalEmail("lead", "notification", lead),
    ]);
    if (confirmResult.status === "rejected") {
      logError("Error email confirmación", {
        ...ctx,
        errorCode: "email_confirmation_failed",
        reason: describirError(confirmResult.reason),
      });
    }
    if (notifResult.status === "rejected") {
      logError("Error email notificación", {
        ...ctx,
        errorCode: "email_notification_failed",
        reason: describirError(notifResult.reason),
      });
    }
  });

  return NextResponse.json({ success: true, leadSaved: true }, { status: 200 });
}
