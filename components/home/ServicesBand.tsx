import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Highlight } from "@/components/ui/Highlight";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";

/** "What we do": the four service cards on the blue band (like the design's solutions band). */
export function ServicesBand() {
  const { services } = home;
  return (
    <section id="what-we-do" aria-labelledby="services-title" className="relative scroll-mt-16 overflow-hidden bg-brand py-20 sm:py-24">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden>
        <defs>
          <pattern id="services-circuit" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M0 60h40l20-20h60M60 120V80l20-20" fill="none" stroke="#fff" strokeWidth="2" />
            <circle cx="40" cy="60" r="4" fill="#fff" />
            <circle cx="80" cy="60" r="4" fill="none" stroke="#fff" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#services-circuit)" />
      </svg>

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sun">{services.eyebrow}</p>
          <h2 id="services-title" className="mt-3 text-3xl leading-[1.1] text-white sm:text-4xl">
            {services.title}
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-1.5 w-12 rounded-full bg-sun" />
        </Reveal>

        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 90}>
              <Link href={card.href} className="group block rounded-[var(--radius-card)] focus-visible:outline-sun">
                <PhotoSlot
                  src={card.image}
                  alt={card.imageAlt}
                  className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_18px_40px_-20px_rgb(14_26_58/0.6)] transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5 group-hover:rotate-[-0.6deg]"
                />
                <h3 className="mt-5 flex items-center gap-2 text-lg text-white">
                  {card.title}
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 text-sun transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  <Highlight text={card.text} tone={i % 2} />
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
