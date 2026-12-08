import type { OnboardingInput } from "@/lib/validations";
import { EMAIL_COLORS as C, escaparHtml, pieConfirmacionHtml, saludoHtml, textoReflejable, urlWhatsappCorreo } from "./shared";

export function onboardingConfirmationHtml(d: OnboardingInput): string {
  const empresa = textoReflejable(d.empresa, 80);
  const lineaEmpresa = empresa ? `→ El proceso que nos contaste de ${empresa}<br>` : "→ El proceso que nos contaste<br>";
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
      <p style="color: ${C.textDark}; font-size: 16px; margin: 0 0 16px;">${saludoHtml(d.nombre)}</p>
      <p style="color: ${C.textMid}; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
        Recibimos tu formulario. Con esto llegamos a la reunión sabiendo lo esencial de tu operación.
      </p>
      <div style="background: ${C.bg}; border-radius: 6px; padding: 20px; margin: 24px 0; border-left: 4px solid ${C.accent};">
        <p style="color: ${C.textDark}; font-size: 13px; font-weight: 600; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Lo que revisamos antes de vernos</p>
        <p style="color: ${C.textMid}; font-size: 14px; line-height: 1.8; margin: 0;">
          ${lineaEmpresa}
          → Qué datos y herramientas suelen intervenir en ese proceso en el rubro ${textoReflejable(d.rubro, 80)}<br>
          → Una primera idea de por dónde partir
        </p>
      </div>
      <p style="color: ${C.textMid}; font-size: 14px; line-height: 1.6; margin: 0 0 8px;">
        Si necesitas cambiar el horario o tienes preguntas antes, responde este correo o <a href="${escaparHtml(urlWhatsappCorreo())}" style="color: ${C.primary};">escríbenos por WhatsApp</a>.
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
