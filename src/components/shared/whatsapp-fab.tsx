"use client";

import { MessageCircle } from "lucide-react";

import { site } from "@/content/site";
import { useAnalytics } from "@/hooks/use-analytics";

/**
 * Botón flotante de WhatsApp. Se monta en el layout, no en la página, para que
 * quede fijo sobre todas las secciones.
 */
export function WhatsappFab() {
  const { trackEvent } = useAnalytics();

  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={site.whatsapp.label}
      onClick={() => trackEvent("whatsapp_click", "engagement", "fab")}
      className="group fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-whatsapp opacity-0 group-hover:animate-ping group-hover:opacity-75 motion-reduce:animate-none motion-reduce:group-hover:opacity-0"
      />
      <MessageCircle className="relative size-7 text-white" strokeWidth={2} />
    </a>
  );
}
