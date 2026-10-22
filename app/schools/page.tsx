import Link from "next/link";
import { ArrowRight, School } from "lucide-react";
import { Checklist } from "@/components/blocks/Checklist";
import { CtaRow } from "@/components/blocks/CtaRow";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { iconFor } from "@/components/ui/icons";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { schoolNeeds, schools } from "@/content/schools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...schools.seo, path: "/schools" });

export default function SchoolsPage() {
  const { hero, gets, ways, ctas } = schools;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/about-circuits.webp"
            alt="Illustration of a simple circuit with a battery, a switch and a glowing bulb"
            priority
            className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_24px_50px_-28px_rgb(14_26_58/0.5)]"
          />
        }
      >
        <CtaRow ctas={ctas} />
      </PageHero>

      <Section labelledBy="gets-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading id="gets-title" eyebrow={gets.eyebrow} title={gets.title} />
          <Reveal delay={100}>
            <Checklist items={gets.items} />
          </Reveal>
        </div>
      </Section>

      <Section tone="soft" labelledBy="ways-title">
        <SectionHeading id="ways-title" eyebrow={ways.eyebrow} title={ways.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ways.items.map((item, i) => {
            const Icon = iconFor(item.icon);
            const featured = "featured" in item && item.featured;
            return (
              <Reveal as="li" key={item.title} delay={(i % 3) * 80}>
                <Link
                  href={item.href}
                  className={`group flex h-full flex-col rounded-[var(--radius-card)] border p-6 transition duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgb(14_26_58/0.4)] ${
                    featured ? "border-sun bg-sun" : "border-line bg-white hover:border-brand/40"
                  }`}
                >
                  <span
                    className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-500 ease-out-soft group-hover:rotate-[-6deg] ${
                      featured ? "bg-navy text-sun" : "bg-brand text-white"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg text-navy">{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-navy" : "text-muted"}`}>{item.text}</p>
                  <span className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold ${featured ? "text-navy" : "text-brand"}`}>
                    Learn more
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="needs-title">
        <Reveal className="grid gap-8 rounded-[var(--radius-card)] border border-line bg-sun-tint p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white">
              <School className="size-6" aria-hidden />
            </span>
            <h2 id="needs-title" className="mt-5 text-2xl leading-tight text-navy sm:text-3xl">
              {schoolNeeds.title}
            </h2>
            <span aria-hidden className="mt-4 block h-1.5 w-12 rounded-full bg-sun" />
          </div>
          <div>
            <Checklist items={schoolNeeds.items} />
            <CtaRow ctas={ctas} className="mt-8" />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
