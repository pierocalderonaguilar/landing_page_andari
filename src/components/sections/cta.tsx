"use client";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientMesh } from "@/components/shared/gradient-mesh";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";

const fieldClasses =
  "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-brand-400";

export function Cta() {
  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden">
      <GradientMesh />

      <div className="relative mx-auto w-full max-w-content px-6 py-20 md:py-28 lg:px-8">
        <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow={site.cta.eyebrow}
            title={site.cta.title}
            description={site.cta.description}
            tone="light"
          />

          <form
            // TODO: sin backend en esta entrega. Aquí irá la integración
            // (server action, API route o servicio de formularios).
            onSubmit={(event) => event.preventDefault()}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name" className="text-white/80">
                  {site.cta.form.fields.name.label}
                </Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder={site.cta.form.fields.name.placeholder}
                  className={fieldClasses}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-white/80">
                  {site.cta.form.fields.email.label}
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={site.cta.form.fields.email.placeholder}
                  className={fieldClasses}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="company" className="text-white/80">
                {site.cta.form.fields.company.label}
              </Label>
              <Input
                id="company"
                name="company"
                autoComplete="organization"
                placeholder={site.cta.form.fields.company.placeholder}
                className={fieldClasses}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="message" className="text-white/80">
                {site.cta.form.fields.message.label}
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                placeholder={site.cta.form.fields.message.placeholder}
                className={fieldClasses}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full rounded-full bg-white text-ink hover:bg-white/90"
            >
              {site.cta.form.submitLabel}
              <ArrowUpRight className="ml-2 size-4" />
            </Button>

            <p className="text-center text-xs text-white/50">
              {site.cta.form.note}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
