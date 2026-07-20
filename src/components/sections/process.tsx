import { Reveal, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { site } from "@/content/site";

export function Process() {
  const { eyebrow, title, description, steps } = site.process;

  return (
    <SectionWrapper id="proceso" className="bg-surface">
      <Reveal>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </Reveal>

      <Reveal stagger className="relative mt-14">
        {/* Línea conectora: horizontal en desktop, vertical en móvil */}
        <div
          aria-hidden
          className="absolute left-[1.375rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-ink/10 sm:block lg:left-0 lg:top-[1.375rem] lg:h-px lg:w-full"
        />

        <ol className="relative grid gap-8 sm:pl-16 lg:grid-cols-4 lg:gap-6 lg:pl-0">
          {steps.map((step, index) => (
            <RevealItem as="li" key={step.title} className="relative">
              <div className="absolute -left-16 top-0 hidden size-11 items-center justify-center rounded-full border border-ink/10 bg-surface-card text-sm font-semibold text-brand-500 shadow-card sm:flex lg:static lg:mb-6">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="mb-4 flex items-center gap-3 sm:hidden">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-surface-card text-sm font-semibold text-brand-500 shadow-card">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <step.icon className="size-5 text-brand-500" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-500">
                {step.duration}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </ol>
      </Reveal>
    </SectionWrapper>
  );
}
