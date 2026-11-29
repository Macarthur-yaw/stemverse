import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

type PageHeroProps = {
  /** Small label above the heading. Leave out to show no label. */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Buttons or anything else under the intro. */
  children?: ReactNode;
  /** Optional image shown on the right on large screens. */
  aside?: ReactNode;
  /** Optional strip of facts under the hero. */
  facts?: { label: string; value: string }[];
};

/** Hero for inner pages: warm off-white, large display heading, optional facts strip. */
export function PageHero({ eyebrow, title, intro, children, aside, facts }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="border-b border-line bg-paper pt-32 sm:pt-40">
      <Container className={`grid items-end gap-12 pb-16 sm:pb-20 ${aside ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}>
        <div className="max-w-3xl animate-[hero-in_0.8s_var(--ease-out-soft)_both]">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 id="page-title" className={`${eyebrow ? "mt-5" : ""} text-[2.4rem] leading-[1.03] sm:text-6xl lg:text-[4rem]`}>
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">{intro}</p>}
          {children && <div className="mt-9">{children}</div>}
        </div>
        {aside && <div className="hidden animate-[hero-in_0.8s_0.1s_var(--ease-out-soft)_both] lg:block">{aside}</div>}
      </Container>
      {facts && (
        <Container className="pb-16 sm:pb-20">
          <FactStrip facts={facts} />
        </Container>
      )}
    </section>
  );
}

/** Bordered row of short label/value facts. */
export function FactStrip({ facts, className = "" }: { facts: { label: string; value: string }[]; className?: string }) {
  return (
    <dl
      className={`grid grid-cols-2 divide-card-line overflow-hidden rounded-none border border-card-line bg-card sm:divide-x ${
        facts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
      } ${className}`}
    >
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col-reverse gap-1.5 border-card-line p-5 max-sm:odd:border-r max-sm:[&:nth-child(n+3)]:border-t sm:p-6">
          <dt className="text-xs text-muted">{f.label}</dt>
          <dd className="font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
