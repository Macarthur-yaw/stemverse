import Link from "next/link";
import { ArrowRight, Bot, CalendarCheck, Code2 } from "lucide-react";
import { Chips } from "@/components/blocks/Chips";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { OrbitMotif } from "@/components/illustrations/OrbitMotif";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { home } from "@/content/home";
import { pilotCta } from "@/content/site";

export function HomeHero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <OrbitMotif
        className="pointer-events-none absolute -right-40 -top-24 hidden w-[520px] opacity-[0.07] lg:block"
        planet="#1747E6"
        ring="#1747E6"
      />

      <Container className="relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="animate-[hero-in_0.9s_var(--ease-out-soft)_both]">
          <h1
            id="hero-title"
            className="text-[2.35rem] leading-[1.05] text-navy sm:text-5xl lg:text-[3.5rem]"
            style={{ fontVariationSettings: '"opsz" 32' }}
          >
            {hero.headlineStart}{" "}
            <span className="relative inline-block whitespace-nowrap text-brand">
              {hero.headlineHighlight}
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-sun" aria-hidden>
                <path
                  d="M4 14C70 5 160 3 296 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  pathLength={1}
                  className="animate-[draw_1s_0.6s_var(--ease-out-soft)_both] [stroke-dasharray:1]"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.lede}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={pilotCta.href} className={buttonClasses("primary", "lg")}>
              {pilotCta.label}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <a href={hero.secondaryCta.href} className={buttonClasses("outline", "lg")}>
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8">
            <Chips items={hero.chips} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] animate-[hero-in_0.9s_0.15s_var(--ease-out-soft)_both]">
          <HeroIllustration className="w-full" />

          <FloatCard className="bottom-2 left-0 sm:-left-4" delay="0s" icon={<Code2 className="size-5" />} iconClass="bg-brand-tint text-brand" label="Coding" value="From blocks to text" />
          <FloatCard className="bottom-2 right-0 sm:-right-2" delay="-3s" icon={<Bot className="size-5" />} iconClass="bg-sun-tint text-navy" label="Robotics" value="Sensors and motors" />
          <FloatCard className="left-0 top-0 hidden sm:flex" delay="-1.5s" icon={<CalendarCheck className="size-5" />} iconClass="bg-brand text-white" label="Since 2024" value="Schools across Ghana" />
        </div>
      </Container>
    </section>
  );
}

function FloatCard({
  className,
  delay,
  icon,
  iconClass,
  label,
  value,
}: {
  className: string;
  delay: string;
  icon: React.ReactNode;
  iconClass: string;
  label: string;
  value: string;
}) {
  return (
    <div
      aria-hidden
      className={`absolute flex animate-float items-center gap-2.5 rounded-xl border border-line bg-white/95 py-2 pl-2 pr-4 text-navy shadow-[0_12px_30px_-12px_rgb(14_26_58/0.3)] backdrop-blur ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className={`flex size-9 items-center justify-center rounded-lg ${iconClass}`}>{icon}</span>
      <span>
        <span className="block text-[0.7rem] font-medium text-muted">{label}</span>
        <span className="block text-sm font-bold">{value}</span>
      </span>
    </div>
  );
}
