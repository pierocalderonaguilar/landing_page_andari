import type { SimpleIcon } from "simple-icons";

import { cn } from "@/lib/utils";

/**
 * Renderiza un icono de `simple-icons` con `fill="currentColor"`, de modo que
 * el color se controle con clases de Tailwind desde el consumidor.
 */
export function BrandIcon({
  icon,
  className,
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-7", className)}
    >
      <path d={icon.path} />
    </svg>
  );
}

/**
 * Alternativa tipográfica para marcas que `simple-icons` no distribuye
 * (AWS y OpenAI fueron retiradas del paquete por sus políticas de marca).
 *
 * TODO: si Andari obtiene los SVG oficiales, colocarlos en `public/brands/`
 * y sustituir este wordmark por un <Image /> o un <svg> inline.
 */
export function BrandWordmark({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-lg font-bold tracking-tight text-current",
        className,
      )}
    >
      {label}
    </span>
  );
}
