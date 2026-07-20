import { cn } from "@/lib/utils";

/** Kicker de sección: punto + texto en mayúsculas, p. ej. "● NUESTRO STACK TECNOLÓGICO". */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-500",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}
