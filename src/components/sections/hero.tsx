"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { GradientMesh } from "@/components/shared/gradient-mesh";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { useAnalytics } from "@/hooks/use-analytics";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { trackEvent } = useAnalytics();

  const container = shouldReduceMotion ? undefined : staggerContainer;
  const item = shouldReduceMotion ? undefined : fadeUp;

  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] items-end overflow-hidden"
    >
      <GradientMesh />

      <div className="relative mx-auto w-full max-w-content px-6 pb-20 pt-40 lg:px-8 lg:pb-28">
        <motion.div
          variants={container}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "visible"}
          className="flex flex-col gap-8"
        >
          <motion.h1
            variants={item}
            className="max-w-4xl text-display font-semibold text-white"
          >
            {site.hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          >
            {site.hero.subtitle}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-white text-ink hover:bg-white/90"
            >
              <a
                href={site.hero.primaryCta.href}
                onClick={() =>
                  trackEvent("cta_hero_click", "cta", site.hero.primaryCta.label)
                }
              >
                {site.hero.primaryCta.label}
                <ArrowUpRight className="ml-2 size-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="rounded-full border border-white/25 text-white hover:bg-white/10 hover:text-white"
            >
              <a href={site.hero.secondaryCta.href}>
                {site.hero.secondaryCta.label}
                <ArrowUpRight className="ml-2 size-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
