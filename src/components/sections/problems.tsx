import { Reveal, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { site } from "@/content/site";

export function Problems() {
  const { eyebrow, title, description, items } = site.problems;

  return (
    <SectionWrapper className="bg-surface">
      <Reveal>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
          className="mx-auto items-center"
        />
      </Reveal>

      <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((problem) => (
          <RevealItem
            key={problem.title}
            className="rounded-2xl bg-surface-card p-6 shadow-card"
          >
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
              <problem.icon className="size-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-ink">
              {problem.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {problem.description}
            </p>
          </RevealItem>
        ))}
      </Reveal>
    </SectionWrapper>
  );
}
