import { Mail, MessageCircle } from "lucide-react";

import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-surface">
      <div className="mx-auto w-full max-w-content px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <p className="text-xl font-semibold tracking-tight text-ink">
              {site.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              {site.tagline}
            </p>
          </div>

          {site.footer.columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-ink">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="rounded text-sm text-ink-muted transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-sm font-semibold text-ink">Contacto</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${site.footer.contact.email}`}
                  className="flex items-center gap-2 rounded text-sm text-ink-muted transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <Mail className="size-4" />
                  {site.footer.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded text-sm text-ink-muted transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <MessageCircle className="size-4" />
                  {site.footer.contact.whatsappLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Espacio extra a la derecha para que el FAB no tape el contenido */}
        <p className="mt-12 border-t border-ink/5 pt-8 pr-20 text-xs text-ink-muted sm:pr-0">
          {site.footer.legal}
        </p>
      </div>
    </footer>
  );
}
