import { Check } from "lucide-react";

import { Reveal, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { site, type Service } from "@/content/site";
import { cn } from "@/lib/utils";

/** Pill flotante de las ilustraciones — puro CSS, sin imágenes. */
function FloatingPill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "absolute whitespace-nowrap rounded-full border border-ink/5 bg-white px-3 py-1.5 text-xs font-medium text-ink-muted shadow-card",
        className,
      )}
    >
      {children}
    </span>
  );
}

function ServiceIllustration({ service }: { service: Service }) {
  return (
    <div className="relative h-44 overflow-hidden rounded-xl bg-gradient-to-br from-surface to-brand-500/5">
      {/* Nodo central con el icono del servicio */}
      <div className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-500 text-white shadow-card-hover">
        <service.icon className="size-6" />
      </div>

      {service.id === "software" ? (
        <>
          <FloatingPill className="left-4 top-6">Portal de clientes</FloatingPill>
          <FloatingPill className="right-4 top-16">Tu ERP</FloatingPill>
          <FloatingPill className="bottom-6 left-10">Tableros</FloatingPill>
        </>
      ) : null}

      {service.id === "automatizacion" ? (
        <>
          <FloatingPill className="left-5 top-8">Factura emitida</FloatingPill>
          <FloatingPill className="right-5 top-20">Correo enviado</FloatingPill>
          <FloatingPill className="bottom-7 left-1/2 -translate-x-1/2">
            Sin intervención manual
          </FloatingPill>
        </>
      ) : null}

      {service.id === "agentes-ia" ? (
        <>
          <FloatingPill className="left-4 top-7">WhatsApp</FloatingPill>
          <FloatingPill className="right-4 top-14">Tus documentos</FloatingPill>
          <FloatingPill className="bottom-6 left-8">Respuesta en 3 s</FloatingPill>
        </>
      ) : null}
    </div>
  );
}

export function Services() {
  const { eyebrow, title, description, items } = site.services;

  return (
    <SectionWrapper id="servicios" className="bg-surface">
      <Reveal>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </Reveal>

      <Reveal stagger className="mt-14 grid gap-6 lg:grid-cols-3">
        {items.map((service) => (
          <RevealItem
            key={service.id}
            className="group flex flex-col rounded-2xl bg-surface-card p-6 shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <ServiceIllustration service={service} />

            <h3 className="mt-6 text-xl font-semibold text-ink">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {service.description}
            </p>

            <ul className="mt-5 flex flex-col gap-2.5 border-t border-ink/5 pt-5">
              {service.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-ink-muted"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-500" />
                  {bullet}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </Reveal>
    </SectionWrapper>
  );
}
