"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/site";

/** Testimonial carousel. Renders nothing until real quotes are added in content/site.ts. */
export function Testimonials() {
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;

  const current = items[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + items.length) % items.length);

  return (
    <section aria-labelledby="testimonials-title" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} align="center" />
        <figure
          key={index}
          className="mx-auto mt-12 max-w-3xl animate-[hero-in_0.5s_var(--ease-out-soft)_both] rounded-[var(--radius-card)] bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgb(14_26_58/0.35)] sm:p-12"
          aria-live="polite"
        >
          <Quote className="mx-auto size-8 fill-sun text-sun" aria-hidden />
          <blockquote className="mt-5 text-lg leading-relaxed text-navy sm:text-xl">“{current.quote}”</blockquote>
          <figcaption className="mt-6">
            <span className="block font-bold text-navy">{current.name}</span>
            <span className="block text-sm text-muted">{current.role}</span>
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-navy hover:border-brand hover:text-brand">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <span className="text-sm text-muted">
              {index + 1} / {items.length}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-navy hover:border-brand hover:text-brand">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
