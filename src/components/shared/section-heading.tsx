import { Eyebrow } from "@/components/shared/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
  /** Invierte los colores para las bandas sobre el gradiente azul. */
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Eyebrow className={isLight ? "text-brand-400" : undefined}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          "max-w-2xl text-heading-lg font-semibold",
          isLight ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-xl text-base leading-relaxed",
            isLight ? "text-white/70" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
