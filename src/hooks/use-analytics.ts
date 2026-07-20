"use client";

import { useCallback } from "react";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrAction: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export type TrackEventArgs = {
  action: string;
  category?: string;
  label?: string;
};

/**
 * Envía eventos a GA4. Si el script no se cargó (sin `NEXT_PUBLIC_GA_ID`,
 * o bloqueado por el navegador) la llamada es un no-op silencioso.
 */
export function useAnalytics() {
  const trackEvent = useCallback(
    (action: string, category?: string, label?: string) => {
      if (typeof window === "undefined" || !window.gtag) {
        return;
      }

      window.gtag("event", action, {
        event_category: category,
        event_label: label,
      });
    },
    [],
  );

  return { trackEvent };
}
