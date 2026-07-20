"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientMesh } from "@/components/shared/gradient-mesh";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";
import { useAnalytics } from "@/hooks/use-analytics";

type Status = "idle" | "loading" | "success" | "error";

const fieldClasses =
  "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-brand-400";

/** Milisegundos que se muestra la confirmación antes de restaurar el formulario. */
const SUCCESS_RESET_MS = 5000;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-300">{message}</p>;
}

function SuccessCard({ onReset }: { onReset: () => void }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-sm md:p-12"
    >
      <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/15">
        <CheckCircle2 className="size-9 text-emerald-400" />
      </div>

      <div>
        <p className="text-2xl font-semibold text-white">¡Recibido!</p>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Te contactamos en menos de 24 horas hábiles.
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Button
          asChild
          variant="ghost"
          className="rounded-full border border-white/25 text-white hover:bg-white/10 hover:text-white"
        >
          <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 size-4" />
            Escribir por WhatsApp
          </a>
        </Button>
        <Button
          variant="ghost"
          onClick={onReset}
          className="rounded-full text-white/70 hover:bg-white/10 hover:text-white"
        >
          Volver al formulario
        </Button>
      </div>
    </div>
  );
}

export function Cta() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { trackEvent } = useAnalytics();

  // Limpia el temporizador si el componente se desmonta antes de que dispare.
  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  function resetForm() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    formRef.current?.reset();
    setStatus("idle");
    setErrorMessage(null);
    setFieldErrors({});
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setErrorMessage(null);
    setFieldErrors({});
    trackEvent("contact_form_submit", "contact", "cta_section");

    const formData = new FormData(event.currentTarget);
    const payload = {
      nombre: String(formData.get("nombre") ?? ""),
      email: String(formData.get("email") ?? ""),
      empresa: String(formData.get("empresa") ?? ""),
      mensaje: String(formData.get("mensaje") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "No pudimos enviar tu mensaje.");
        setFieldErrors(data.fieldErrors ?? {});
        return;
      }

      setStatus("success");
      trackEvent("contact_form_success", "contact", "cta_section");

      resetTimer.current = setTimeout(resetForm, SUCCESS_RESET_MS);
    } catch {
      setStatus("error");
      setErrorMessage(
        "No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.",
      );
    }
  }

  const isLoading = status === "loading";

  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden">
      <GradientMesh />

      <div className="relative mx-auto w-full max-w-content px-6 py-20 md:py-28 lg:px-8">
        <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow={site.cta.eyebrow}
            title={site.cta.title}
            description={site.cta.description}
            tone="light"
          />

          {status === "success" ? (
            <SuccessCard onReset={resetForm} />
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="nombre" className="text-white/80">
                    {site.cta.form.fields.name.label}
                  </Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    autoComplete="name"
                    required
                    disabled={isLoading}
                    aria-invalid={Boolean(fieldErrors.nombre)}
                    placeholder={site.cta.form.fields.name.placeholder}
                    className={fieldClasses}
                  />
                  <FieldError message={fieldErrors.nombre} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="text-white/80">
                    {site.cta.form.fields.email.label}
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isLoading}
                    aria-invalid={Boolean(fieldErrors.email)}
                    placeholder={site.cta.form.fields.email.placeholder}
                    className={fieldClasses}
                  />
                  <FieldError message={fieldErrors.email} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="empresa" className="text-white/80">
                  {site.cta.form.fields.company.label}
                </Label>
                <Input
                  id="empresa"
                  name="empresa"
                  autoComplete="organization"
                  disabled={isLoading}
                  placeholder={site.cta.form.fields.company.placeholder}
                  className={fieldClasses}
                />
                <FieldError message={fieldErrors.empresa} />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="mensaje" className="text-white/80">
                  {site.cta.form.fields.message.label}
                </Label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  required
                  disabled={isLoading}
                  aria-invalid={Boolean(fieldErrors.mensaje)}
                  placeholder={site.cta.form.fields.message.placeholder}
                  className={fieldClasses}
                />
                <FieldError message={fieldErrors.mensaje} />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="mt-2 w-full rounded-full bg-white text-ink hover:bg-white/90 disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Enviando…
                  </>
                ) : (
                  <>
                    {site.cta.form.submitLabel}
                    <ArrowUpRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              {status === "error" && errorMessage ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <div className="flex flex-col items-start gap-1">
                    <span>{errorMessage}</span>
                    <button
                      type="submit"
                      className="text-xs font-semibold underline underline-offset-2 hover:text-white"
                    >
                      Reintentar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-center text-xs text-white/50">
                  {site.cta.form.note}
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
