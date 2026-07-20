import { BrandIcon, BrandWordmark } from "@/components/shared/brand-icon";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { site } from "@/content/site";

export function TechStack() {
  const { eyebrow, title, description, metrics, logos } = site.techStack;

  return (
    <SectionWrapper className="bg-surface">
      <Reveal className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-2xl bg-surface-card p-6 shadow-card"
            >
              <p className="text-metric font-semibold text-brand-500">
                {metric.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal
        stagger
        className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/5 bg-ink/5 sm:grid-cols-4"
      >
        {logos.map((logo) => (
          <RevealItem
            key={logo.name}
            className="group flex flex-col items-center justify-center gap-3 bg-surface-card px-4 py-8 text-ink-muted/60 transition-colors duration-200 hover:text-ink"
          >
            {logo.icon ? (
              <BrandIcon icon={logo.icon} />
            ) : (
              <BrandWordmark label={logo.name} className="h-7 leading-7" />
            )}
            <span className="text-center text-xs font-medium text-ink-muted">
              {logo.name}
            </span>
          </RevealItem>
        ))}
      </Reveal>
    </SectionWrapper>
  );
}
