import type { LeadInput } from "@/lib/validations";
import { EMAIL_COLORS as C, TAMANO_LABELS, escaparHtml, formatSantiagoTimestamp } from "./shared";

export function leadNotificationHtml(lead: LeadInput): string {
  const tamanoLabel = TAMANO_LABELS[lead.tamano_empresa ?? "<20"] ?? lead.tamano_empresa;
  const empresa = lead.empresa?.trim() || "(sin especificar)";
  const problema = lead.problema?.trim() || "(no especificado)";
  const cargo = lead.cargo?.trim() || "(no especificado)";
  const timestamp = formatSantiagoTimestamp();
  const fuente = escaparHtml(lead.fuente);
  const nombre = escaparHtml(lead.nombre);
  const email = escaparHtml(lead.email);
  const empresaTxt = escaparHtml(empresa);
  const cargoTxt = escaparHtml(cargo);
  const tamanoTxt = escaparHtml(tamanoLabel);
  const problemaTxt = escaparHtml(problema);

  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"></head>
<body style="font-family: system-ui, sans-serif; background: ${C.bg}; margin: 0; padding: 40px 20px;">
  <div style="max-width: 520px; margin: 0 auto; background: ${C.surface}; border-radius: 8px; border: 1px solid ${C.border}; overflow: hidden;">
    <div style="background: ${C.primary}; padding: 20px 28px;">
      <p style="color: ${C.accent}; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 4px;">Nuevo lead — ${fuente}</p>
      <h1 style="color: ${C.surface}; font-size: 20px; font-weight: 700; margin: 0;">${nombre}</h1>
    </div>
    <div style="padding: 28px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px; width: 35%;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; font-weight: 500;">
            <a href="mailto:${email}" style="color: ${C.primary};">${email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Empresa</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; font-weight: 500;">${empresaTxt}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Cargo</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px;">${cargoTxt}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px;">Tamaño</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px;">${tamanoTxt}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textMid}; font-size: 13px; vertical-align: top;">Mensaje</td>
          <td style="padding: 10px 0; border-bottom: 1px solid ${C.border}; color: ${C.textDark}; font-size: 13px; line-height: 1.5;">${problemaTxt}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: ${C.textMid}; font-size: 13px;">Fuente</td>
          <td style="padding: 10px 0; color: ${C.textDark}; font-size: 13px;">${fuente}</td>
        </tr>
      </table>
    </div>
    <div style="background: ${C.bg}; padding: 16px 28px; border-top: 1px solid ${C.border};">
      <p style="font-size: 11px; color: ${C.textMid}; margin: 0;">Enviado desde ${fuente} · ${timestamp}</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
