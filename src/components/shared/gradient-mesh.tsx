import { cn } from "@/lib/utils";

/**
 * Fondo decorativo azul del hero y del CTA. Construido solo con CSS
 * (radial-gradients desenfocados sobre una base sólida), sin imágenes.
 */
export function GradientMesh({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden bg-brand-950",
        className,
      )}
    >
      <div className="absolute -right-1/4 top-[-30%] size-[70rem] rounded-full bg-[radial-gradient(circle,#3B82F6_0%,transparent_65%)] opacity-80 blur-3xl" />
      <div className="absolute -left-[15%] bottom-[-40%] size-[45rem] rounded-full bg-[radial-gradient(circle,#1D4ED8_0%,transparent_70%)] opacity-70 blur-3xl" />
      <div className="absolute right-[10%] top-[20%] size-[30rem] rounded-full bg-[radial-gradient(circle,#60A5FA_0%,transparent_70%)] opacity-50 blur-3xl" />
      <div className="hero-lines absolute inset-0 opacity-[0.07]" />
    </div>
  );
}
