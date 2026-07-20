import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { WhatsappFab } from "@/components/shared/whatsapp-fab";
import { site } from "@/content/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Software a medida, automatización y agentes de IA`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  openGraph: {
    title: `${site.name} — Software a medida, automatización y agentes de IA`,
    description: site.tagline,
    locale: "es_ES",
    type: "website",
    siteName: site.name,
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
      </body>
    </html>
  );
}
