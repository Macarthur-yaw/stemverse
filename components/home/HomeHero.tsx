import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { home } from "@/content/home";

/**
 * Full-height dark hero. Shows a darkened photo when `home.hero.image` is set,
 * otherwise a dark background with a fine grid.
 */
export function HomeHero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-night">
      {hero.image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.image} alt={hero.imageAlt} className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/75 via-night/60 to-night/85" />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-[38%] -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(174_21_45/0.35),transparent)] blur-2xl"
          />
        </>
      )}

      <div className="mx-auto w-full max-w-[1120px] px-5 pb-20 pt-36 text-center sm:px-8">
        <h1
          id="hero-title"
          className="mx-auto max-w-4xl animate-[hero-in_0.8s_0.05s_var(--ease-out-soft)_both] text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.25rem]"
        >
          {hero.titleBefore}
          <span className="text-brand-bright">{hero.titleAccent}</span>
          {hero.titleAfter}
        </h1>
        <p className="mx-auto mt-7 max-w-xl animate-[hero-in_0.8s_0.1s_var(--ease-out-soft)_both] text-base leading-relaxed text-white/75 sm:text-lg">
          {hero.lede}
        </p>
        <div className="mt-10 flex animate-[hero-in_0.8s_0.15s_var(--ease-out-soft)_both] flex-col justify-center gap-3 sm:flex-row">
          <Link href={hero.ctas[0].href} className={buttonClasses("primary", "lg")}>
            {hero.ctas[0].label}
          </Link>
          <Link href={hero.ctas[1].href} className={buttonClasses("outline-light", "lg")}>
            {hero.ctas[1].label}
          </Link>
        </div>
      </div>
    </section>
  );
}
