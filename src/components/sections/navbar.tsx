"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/content/site";
import { useAnalytics } from "@/hooks/use-analytics";
import { cn } from "@/lib/utils";

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("text-xl font-semibold tracking-tight", className)}>
      {site.name}
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { trackEvent } = useAnalytics();

  const trackNavbarCta = () =>
    trackEvent("cta_navbar_click", "cta", site.nav.cta.label);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled
          ? "border-b border-ink/5 bg-white/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-20 w-full max-w-content items-center justify-between px-6 lg:px-8">
        <a
          href="#inicio"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
        >
          <span className="sr-only">{site.name} — ir al inicio</span>
          <Logo className={scrolled ? "text-ink" : "text-white"} />
        </a>

        {/* Pill de navegación — solo desktop */}
        <div
          className={cn(
            "hidden items-center gap-1 rounded-full p-1.5 transition-colors md:flex",
            scrolled ? "bg-ink/5" : "bg-white/10 backdrop-blur-sm",
          )}
        >
          {site.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
                scrolled
                  ? "text-ink-muted hover:bg-white hover:text-ink"
                  : "text-white/80 hover:bg-white/15 hover:text-white",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className={cn(
              "hidden rounded-full md:inline-flex",
              scrolled
                ? "bg-brand-500 text-white hover:bg-brand-600"
                : "bg-white text-ink hover:bg-white/90",
            )}
          >
            <a href={site.nav.cta.href} onClick={trackNavbarCta}>
              {site.nav.cta.label}
            </a>
          </Button>

          {/* Menú móvil */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "md:hidden",
                  scrolled
                    ? "text-ink hover:bg-ink/5"
                    : "text-white hover:bg-white/15 hover:text-white",
                )}
              >
                <Menu className="size-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="text-left text-ink">
                <Logo />
              </SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {site.nav.links.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-lg px-3 py-3 text-base font-medium text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button
                    asChild
                    className="mt-4 w-full rounded-full bg-brand-500 text-white hover:bg-brand-600"
                  >
                    <a href={site.nav.cta.href} onClick={trackNavbarCta}>
                      {site.nav.cta.label}
                    </a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
