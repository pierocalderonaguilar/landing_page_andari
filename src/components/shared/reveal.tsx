"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

import { VIEWPORT, fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Anima los hijos directos en cascada en lugar del bloque completo. */
  stagger?: boolean;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
};

/**
 * Envoltorio de entrada on-scroll. Con `prefers-reduced-motion` activo el
 * contenido se renderiza directamente en su estado final, sin transición.
 */
export function Reveal({
  children,
  className,
  stagger = false,
  delay = 0,
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  const variants: Variants = stagger ? staggerContainer : fadeUp;

  return (
    <Component
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Component>
  );
}

/** Hijo de un `<Reveal stagger>`. */
export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component className={cn(className)} variants={fadeUp}>
      {children}
    </Component>
  );
}
