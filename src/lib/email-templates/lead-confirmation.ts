import type { LeadInput } from "@/lib/validations";
import { EMAIL_COLORS as C, contactoWhatsappHtml, escaparHtml, pieConfirmacionHtml } from "./shared";
import { AGENDA_URL } from "@/lib/constants";

export function leadConfirmationHtml(lead: LeadInput): string {
  const firstName = escaparHtml(lead.nombre.split(" ")[0]);
  const empresa = lead.empresa?.trim();
  const empresaLine = empresa ? `→ Revisamos lo que nos contaste de ${escaparHtml(empresa)}<br>` : "";
  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: system-ui, -apple-system, sans-serif; background: ${C.bg}; margin: 0; padding: 40px 20px;">
  <div style="max-width: 520px; margin: 0 auto; background: ${C.surface}; border-radius: 8px; overflow: hidden; border: 1px solid ${C.border};">
    <div style="background: ${C.primary}; padding: 32px; text-align: center;">
      <h1 style="color: ${C.surface}; font-size: 24px; font-weight: 700; margin: 0;">0kbot</h1>
    </div>
    <div style="padding: 32px;">
      <p style="color: ${C.textDark}; font-size: 16px; margin: 0 0 16px;">Hola ${firstName},</p>
      <p style="color: ${C.textMid}; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
        Recibimos tu solicitud. Si ya elegiste una hora en la agenda, la invitación te llega aparte. Si no alcanzaste, <a href="${AGENDA_URL}" style="color: ${C.primary};">elige una hora aquí</a> o te escribimos en <strong>menos de 24 horas hábiles</strong> para coordinarla.
      </p>
      <div style="background: ${C.bg}; border-radius: 6px; padding: 20px; margin: 24px 0; border-left: 4px solid ${C.accent};">
        <p style="color: ${C.textDark}; font-size: 13px; font-weight: 600; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">En la conversación (30 minutos, sin costo)</p>
        <p style="color: ${C.textMid}; font-size: 14px; line-height: 1.8; margin: 0;">
          ${empresaLine}→ Entendemos cómo funciona hoy tu operación<br>
          → Te decimos con franqueza si conviene un diagnóstico
        </p>
      </div>
      <p style="color: ${C.textMid}; font-size: 14px; line-height: 1.6; margin: 0 0 8px;">
        ${contactoWhatsappHtml()}
      </p>
    </div>
    <div style="border-top: 1px solid ${C.border}; padding: 20px 32px; text-align: center;">
      ${pieConfirmacionHtml()}
    </div>
  </div>
</body>
</html>
  `.trim();
}
