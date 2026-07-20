import type { MetadataRoute } from "next";

import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Automatiza tu negocio en 30 días`,
    short_name: site.name,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8FA",
    theme_color: "#0A1F44",
    lang: "es-PE",
    // TODO: añadir `icons` cuando Andari entregue el logo en 192x192 y 512x512.
  };
}
