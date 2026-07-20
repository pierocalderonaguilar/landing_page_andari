import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Analytics } from "@/components/shared/analytics";
import { WhatsappFab } from "@/components/shared/whatsapp-fab";
import { site } from "@/content/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://andaricore.com";

const description =
  "Software a medida, automatización de procesos y agentes de IA para PyMEs. Del diagnóstico a producción en 30 días, sin licencias que no necesitas.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Automatiza tu negocio en 30 días`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "automatización",
    "IA",
    "agentes de IA",
    "software a medida",
    "PyME",
    "transformación digital",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} — Automatiza tu negocio en 30 días`,
    description,
    url: siteUrl,
    siteName: site.name,
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Automatiza tu negocio en 30 días`,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans">
        {children}
        <WhatsappFab />
        <Analytics />
      </body>
    </html>
  );
}
