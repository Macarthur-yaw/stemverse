import { Section } from "@/components/blocks/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/site";

/** Testimonial cards. Renders nothing until real quotes are added in content/site.ts. */
export function Testimonials() {
  const items = testimonials.items;
  if (items.length === 0) return null;

  return (
    <Section labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="li" key={t.name} delay={(i % 3) * 70}>
            <figure className="flex h-full flex-col rounded-none border border-card-line bg-card p-7">
              <span aria-hidden className="font-display text-3xl leading-none text-brand">“</span>
              <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-navy">{t.quote}</blockquote>
              <figcaption className="mt-auto border-t border-line pt-5 text-sm">
                <span className="block font-medium text-navy">{t.name}</span>
                <span className="block text-muted">{t.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
