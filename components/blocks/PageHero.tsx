import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { OrbitMotif } from "@/components/illustrations/OrbitMotif";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Buttons, chips or anything else under the intro. */
  children?: ReactNode;
  /** Optional illustration shown on the right on large screens. */
  aside?: ReactNode;
};

/** Hero for inner pages: soft background, orbit motif, eyebrow + accent bar. */
export function PageHero({ eyebrow, title, intro, children, aside }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-soft">
      <OrbitMotif className="pointer-events-none absolute -right-48 -top-40 w-[560px] opacity-[0.12] sm:-right-32" />
      <Container
        className={`relative grid items-center gap-10 py-14 sm:py-20 ${aside ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}
      >
        <div className="max-w-3xl animate-[hero-in_0.8s_var(--ease-out-soft)_both]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">{eyebrow}</p>
          <h1
            id="page-title"
            className="mt-3 text-[2.2rem] leading-[1.06] text-navy sm:text-5xl"
            style={{ fontVariationSettings: '"opsz" 32' }}
          >
            {title}
          </h1>
          <span aria-hidden className="mt-5 block h-1.5 w-12 rounded-full bg-sun" />
          {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside && (
          <div className="hidden animate-[hero-in_0.8s_0.15s_var(--ease-out-soft)_both] lg:block">{aside}</div>
        )}
      </Container>
    </section>
  );
}
