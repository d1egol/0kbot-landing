"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X } from "lucide-react";
import { trackLeadCapture, trackLeadSaveFailed } from "@/lib/analytics";
import { AGENDA_URL, LEAD_SOURCES, TAMANO_OPTIONS } from "@/lib/constants";

interface ContactModalProps {
  isOpen: boolean;
  resumenLocal?: string;
  onClose: () => void;
}

interface FieldErrors {
  nombre?: string;
  email?: string;
  consent?: string;
}

function validate(nombre: string, email: string, consent: boolean): FieldErrors {
  const errors: FieldErrors = {};
  if (!nombre || nombre.trim().length < 2)
    errors.nombre = "Ingresa tu nombre completo";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Ingresa un email válido";
  if (!consent) errors.consent = "Debes aceptar la política de privacidad";
  return errors;
}

function ModalContent({ isOpen, onClose, resumenLocal }: ContactModalProps) {
  const dialogo = useRef<HTMLDivElement>(null);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [tamano, setTamano] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset form al abrir modal (trigger externo: prop isOpen). Refactor a key= reset es opción futura.
      setNombre("");
      setEmail("");
      setEmpresa("");
      setTamano("");
      setConsent(false);
      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const elementos = dialogo.current?.querySelectorAll<HTMLElement>(
        "button:enabled, input:enabled, select:enabled, a[href]"
      );
      if (!elementos?.length) return;
      const primero = elementos[0], ultimo = elementos[elementos.length - 1];
      if (document.activeElement === (e.shiftKey ? primero : ultimo)) {
        e.preventDefault();
        (e.shiftKey ? ultimo : primero).focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogo.current?.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      if (anterior instanceof HTMLElement) anterior.focus({ preventScroll: true });
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clientErrors = validate(nombre, email, consent);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      requestAnimationFrame(() => dialogo.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    setSubmitting(true);
    let saved = false;

    // Intentar guardar el lead antes de redirigir (timeout 10s para no bloquear
    // al usuario). Con los emails movidos a after() en el server, la respuesta
    // llega apenas se guarda en Supabase; el margen extra cubre cold-starts y
    // reduce falsos lead_save_failed por timeout.
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const empresaTrim = empresa.trim();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email,
          ...(empresaTrim ? { empresa: empresaTrim } : {}),
          ...(tamano ? { tamano_empresa: tamano } : {}),
          fuente: LEAD_SOURCES.CTA_CALENDLY,
          consent,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      saved = res.ok;
      if (!res.ok) {
        console.warn("[ContactModal] /api/leads respondió", res.status);
        trackLeadSaveFailed("modal", "server_error");
      }
    } catch (err) {
      console.warn("[ContactModal] No se pudo guardar el lead en DB");
      const reason: "timeout" | "network" =
        err instanceof DOMException && err.name === "AbortError"
          ? "timeout"
          : "network";
      trackLeadSaveFailed("modal", reason);
    }

    // Solo cuenta como lead si quedó guardado (en la base o en el correo de
    // respaldo). La agenda se abre igual: reservar también deja los datos.
    if (saved) trackLeadCapture("modal");

    // Va a la agenda sin datos personales en la URL (nombre y correo ya quedaron
    // guardados arriba; en la agenda la persona los escribe de nuevo).
    window.location.href = AGENDA_URL;
  }

  const inputClass = (field: keyof FieldErrors) =>
    `w-full px-4 py-3 rounded-md border text-sm font-sans bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
      errors[field]
        ? "border-destructive focus:ring-destructive/30"
        : "border-input focus:border-primary"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      ref={dialogo}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-lg shadow-metric w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between p-6 pb-4 border-b border-muted">
          <div>
            <h2
              id="modal-title"
              className="font-display text-xl font-bold text-foreground"
            >
              Agenda 30 minutos
            </h2>
              {resumenLocal && (
                <p data-resumen-local className="mt-2 text-sm font-semibold text-primary">
                  {resumenLocal} Solo tú ves esta estimación. No se adjunta al formulario.
                </p>
              )}
            <p className="text-sm text-muted-foreground font-sans mt-1">
              Datos mínimos para reservar. Empresa y tamaño son opcionales — nos ayudan a preparar mejor la llamada.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors ml-2 -mt-1 -mr-2 p-2 rounded-md"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="cm-nombre" className="block text-sm font-medium text-foreground mb-1.5 font-sans">
                Nombre completo <span className="text-destructive">*</span>
              </label>
              <input
                id="cm-nombre"
                autoComplete="name"
                aria-invalid={Boolean(errors.nombre)}
                aria-describedby={errors.nombre ? "cm-nombre-error" : undefined}
                type="text"
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  if (errors.nombre) setErrors((p) => ({ ...p, nombre: undefined }));
                }}
                placeholder="Juan Pérez"
                className={inputClass("nombre")}
                disabled={submitting}
              />
              {errors.nombre && (
                <p id="cm-nombre-error" className="text-xs text-destructive mt-1 font-sans">
                  {errors.nombre}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cm-email" className="block text-sm font-medium text-foreground mb-1.5 font-sans">
                Email <span className="text-destructive">*</span>
              </label>
              <input
                id="cm-email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "cm-email-error" : undefined}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="juan@empresa.cl"
                className={inputClass("email")}
                disabled={submitting}
              />
              {errors.email && (
                <p id="cm-email-error" className="text-xs text-destructive mt-1 font-sans">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="modal-empresa" className="block text-sm font-medium text-foreground mb-1.5 font-sans">
                Empresa <span className="text-muted-foreground font-normal">(opcional)</span>
              </label>
              <input
                id="modal-empresa"
                type="text"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                placeholder="Nombre de tu empresa"
                className="w-full px-4 py-3 rounded-md border border-input bg-white text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                disabled={submitting}
              />
            </div>

            <div>
              <label htmlFor="modal-tamano" className="block text-sm font-medium text-foreground mb-1.5 font-sans">
                Tamaño de la empresa <span className="text-muted-foreground font-normal">(opcional)</span>
              </label>
              <select
                id="modal-tamano"
                value={tamano}
                onChange={(e) => setTamano(e.target.value)}
                disabled={submitting}
                className="w-full px-4 py-3 rounded-md border border-input bg-white text-sm font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
              >
                <option value="">Selecciona una opción</option>
                {TAMANO_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (errors.consent && e.target.checked) {
                      setErrors((p) => ({ ...p, consent: undefined }));
                    }
                  }}
                  disabled={submitting}
                  className="mt-0.5 w-4 h-4 accent-primary shrink-0 cursor-pointer"
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "modal-consent-help error-consent" : "modal-consent-help"}
                />
                <span className="text-xs text-muted-foreground font-sans leading-relaxed">
                  He leído y acepto la{" "}
                  <Link href="/privacidad" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">
                    política de privacidad
                  </Link>
                  .
                </span>
              </label>
              <p id="modal-consent-help" className="text-[11px] text-muted-foreground/80 font-sans mt-1.5 leading-relaxed">
                Usamos tu nombre y correo solo para coordinar la conversación de 30 minutos. Los guardan nuestros proveedores de base de datos y correo, según la política de privacidad; no los vendemos ni los usamos para otra cosa.
              </p>
              {errors.consent && (
                <p id="error-consent" className="text-xs text-destructive mt-1 font-sans">
                  {errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-md bg-primary text-primary-foreground font-medium font-sans text-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Abriendo agenda..." : "Ir a agendar ahora →"}
            </button>

            <p className="text-xs text-muted-foreground text-center font-sans">
              30 minutos · Sin costo · Sin compromiso
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ContactModal({ isOpen, onClose, resumenLocal }: ContactModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR hydration trick: portal solo renderiza post-mount. Refactor futuro a useSyncExternalStore o 'use client' guard al portal.
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <ModalContent resumenLocal={resumenLocal} isOpen={isOpen} onClose={onClose} />,
    document.body
  );
}
