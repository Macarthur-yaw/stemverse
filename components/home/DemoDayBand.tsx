import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";

/** Yellow Demo Day highlight band on the home page. */
export function DemoDayBand() {
  const { demoDay } = home;
  return (
    <section aria-labelledby="demo-band-title" className="relative overflow-hidden bg-sun py-20 sm:py-24">
      <svg viewBox="0 0 600 600" className="pointer-events-none absolute -left-40 -top-40 w-[520px] opacity-15" aria-hidden>
        <ellipse cx="300" cy="300" rx="260" ry="70" transform="rotate(-18 300 300)" fill="none" stroke="#0E1A3A" strokeWidth="10" />
        <circle cx="300" cy="300" r="150" fill="#fff" />
      </svg>
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy/70">{demoDay.eyebrow}</p>
          <h2 id="demo-band-title" className="mt-3 text-4xl leading-[1.05] text-navy sm:text-5xl">
            {demoDay.title}
          </h2>
          <span aria-hidden className="mt-5 block h-1.5 w-12 rounded-full bg-navy" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy/80 sm:text-lg">{demoDay.text}</p>
          <Link href={demoDay.cta.href} className={buttonClasses("navy", "lg", "mt-8")}>
            {demoDay.cta.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={150} className="relative">
          <div className="absolute -inset-3 -rotate-2 rounded-[22px] bg-navy" aria-hidden />
          <PhotoSlot
            src="/images/demo-day.webp"
            alt="Illustration of a Demo Day station with a project on a table under bunting"
            className="relative rounded-[var(--radius-card)] border-[5px] border-white"
          />
        </Reveal>
      </Container>
    </section>
  );
}
