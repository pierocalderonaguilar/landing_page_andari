import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Clases del contenedor interno, por si una sección necesita otro ancho. */
  containerClassName?: string;
};

/** `<section>` con el ancho, el padding y el anclaje consistentes de la página. */
export function SectionWrapper({
  id,
  children,
  className,
  containerClassName,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 md:py-28", className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-content px-6 lg:px-8",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
