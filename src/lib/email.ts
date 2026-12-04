import { Resend } from "resend";
import type { LeadInput, DiagnosticoInput, OnboardingInput } from "@/lib/validations";
import { CONTACT_EMAIL } from "@/lib/constants";
import { categoriaEnvioResend } from "@/lib/describir-error";
import { TIMELINE_LABELS } from "@/lib/email-templates/shared";
import { leadConfirmationHtml } from "@/lib/email-templates/lead-confirmation";
import { leadNotificationHtml } from "@/lib/email-templates/lead-notification";
import { diagnosticoConfirmationHtml } from "@/lib/email-templates/diagnostico-confirmation";
import { diagnosticoNotificationHtml } from "@/lib/email-templates/diagnostico-notification";
import { onboardingConfirmationHtml } from "@/lib/email-templates/onboarding-confirmation";
import { onboardingNotificationHtml } from "@/lib/email-templates/onboarding-notification";

class ResendNotConfiguredError extends Error {
  constructor() {
    super("RESEND_API_KEY no está definido — email omitido");
    this.name = "ResendNotConfiguredError";
  }
}

class ResendSendError extends Error {
  // Categoría fija (lista cerrada) para distinguir, por ejemplo, un límite de
  // envíos de un dominio sin verificar sin registrar el mensaje de Resend.
  categoriaEnvio: string;
  constructor(message: string, categoriaEnvio: string) {
    super(message);
    this.name = "ResendSendError";
    this.categoriaEnvio = categoriaEnvio;
  }
}

function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new ResendNotConfiguredError();
  return new Resend(key);
}

const FROM = () => process.env.RESEND_FROM_EMAIL ?? CONTACT_EMAIL;
const NOTIFICATION_TO = () => process.env.NOTIFICATION_EMAIL ?? CONTACT_EMAIL;

export type EmailFlow = "lead" | "diagnostico" | "onboarding";
export type EmailKind = "confirmation" | "notification";

type FlowPayload = {
  lead: LeadInput;
  diagnostico: DiagnosticoInput;
  onboarding: OnboardingInput;
};

type Variant<F extends EmailFlow> = {
  fromLabel: string;
  to: (p: FlowPayload[F]) => string;
  subject: (p: FlowPayload[F]) => string;
  html: (p: FlowPayload[F]) => string;
};

type VariantMap = {
  [F in EmailFlow]: Record<EmailKind, Variant<F>>;
};

const VARIANTS: VariantMap = {
  lead: {
    confirmation: {
      fromLabel: "0kbot",
      to: (l) => l.email,
      subject: () => "Recibimos tus datos — 0kbot",
      html: (l) => leadConfirmationHtml(l),
    },
    notification: {
      fromLabel: "0kbot Leads",
      to: () => NOTIFICATION_TO(),
      subject: (l) => {
        const empresa = l.empresa?.trim();
        return empresa ? `Nuevo lead: ${l.nombre} de ${empresa}` : `Nuevo lead: ${l.nombre}`;
      },
      html: (l) => leadNotificationHtml(l),
    },
  },
  diagnostico: {
    confirmation: {
      fromLabel: "0kbot",
      to: (d) => d.email,
      subject: () => "Recibimos tu diagnóstico — 0kbot",
      html: (d) => diagnosticoConfirmationHtml(d),
    },
    notification: {
      fromLabel: "0kbot Leads",
      to: () => NOTIFICATION_TO(),
      subject: (d) => {
        const label = TIMELINE_LABELS[d.timeline] ?? d.timeline;
        return `[Diagnóstico] ${d.nombre} · ${label}`;
      },
      html: (d) => diagnosticoNotificationHtml(d),
    },
  },
  onboarding: {
    confirmation: {
      fromLabel: "0kbot",
      to: (d) => d.email,
      subject: () => "Todo listo para nuestra reunión — 0kbot",
      html: (d) => onboardingConfirmationHtml(d),
    },
    notification: {
      fromLabel: "0kbot Leads",
      to: () => NOTIFICATION_TO(),
      subject: (d) => `[Onboarding] ${d.nombre} · ${d.empresa} · ${d.rubro}`,
      html: (d) => onboardingNotificationHtml(d),
    },
  },
};

export async function sendTransactionalEmail<F extends EmailFlow>(
  flow: F,
  kind: EmailKind,
  payload: FlowPayload[F]
): Promise<void> {
  const variant = VARIANTS[flow][kind] as Variant<F>;
  const resend = getResend();
  // Resend no lanza en errores de API: devuelve { error }. Lo convertimos en
  // excepción para que los llamadores (Promise.allSettled o try/catch) sepan
  // que el correo no salió.
  const result = await resend.emails.send({
    from: `${variant.fromLabel} <${FROM()}>`,
    to: variant.to(payload),
    subject: variant.subject(payload),
    html: variant.html(payload),
  });
  if (result?.error) {
    throw new ResendSendError(
      `Resend: ${result.error.message ?? String(result.error)}`,
      categoriaEnvioResend(result.error)
    );
  }
}
