import type { DiagnosticoInput } from "@/lib/validations";
import {
  EMAIL_COLORS as C,
  TAMANO_LABELS,
  TIMELINE_LABELS,
  escaparHtml,
  formatSantiagoTimestamp,
  telefonoHtml,
} from "./shared";

export function diagnosticoNotificationHtml(d: DiagnosticoInput): string {
  const timelineLabel = TIMELINE_LABELS[d.timeline] ?? d.timeline;
  const tamanoLabel = TAMANO_LABELS[d.tamano] ?? d.tamano;
  const intentadoText = d.intentadoAntes
    ? `Sí${d.intentadoDetalle ? ` — ${d.intentadoDetalle}` : ""}`
    : "No";
  const timestamp = formatSantiagoTimestamp();
  const timelineTxt = escaparHtml(timelineLabel);
  const nombre = escaparHtml(d.nombre);
  const email = escaparHtml(d.email);
  const intentadoTxt = escaparHtml(intentadoText);

  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"></head>
<body style="font-family: system-ui, sans-serif; background: ${C.bg}; margin: 0; padding: 40px 20px;">
  <div style="max-width: 520px; margin: 0 auto; background: ${C.surface}; border-radius: 8px; border: 1px solid ${C.border}; overflow: hidden;">
    <div style="background: ${C.primary}; padding: 20px 28px;">
      <p style="color: ${C.accent}; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 4px;">Nuevo diagnóstico · ${timelineTxt}</p>
      <h1 style="color: ${C.surface}; font-size: 20px; font-weight: 700; margin: 0;">${nombre}</h1>
    </div>
    <div style="padding: 28px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px; width: 35%;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; font-size: 13px; font-weight: 500;">
            <a href="mailto:${email}" style="color: ${C.primary};">${email}</a>
          </td>
        </tr>
        ${d.telefono ? `
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Teléfono</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; font-weight: 500;">${telefonoHtml(d.telefono)}</td>
        </tr>` : ""}
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Empresa</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; font-weight: 500;">${escaparHtml(d.empresa) || "(no especificada)"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Tamaño</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px;">${escaparHtml(tamanoLabel)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Industria</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px;">${escaparHtml(d.industria)}</td>
        </tr>
        ${d.servicioInteres ? `
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Servicio de interés</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; font-weight: 500;">${escaparHtml(d.servicioInteres)}</td>
        </tr>` : ""}
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px; vertical-align: top;">Problema</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; line-height: 1.5;">${escaparHtml(d.dolor)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px; vertical-align: top;">¿Intentó antes?</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; line-height: 1.5;">${intentadoTxt}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: ${C.textMid}; font-size: 13px;">Timeline</td>
          <td style="padding: 10px 0; color: ${C.textDark}; font-size: 13px; font-weight: 600;">${timelineTxt}</td>
        </tr>
      </table>
    </div>
    <div style="background: ${C.bg}; padding: 16px 28px; border-top: 1px solid ${C.border};">
      <p style="font-size: 11px; color: ${C.textMid}; margin: 0;">Diagnóstico wizard · ${timestamp}</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
