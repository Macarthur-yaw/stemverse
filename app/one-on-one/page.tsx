import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NumberedSteps } from "@/components/blocks/NumberedSteps";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { buttonClasses } from "@/components/ui/Button";
import { iconFor } from "@/components/ui/icons";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { oneOnOne } from "@/content/one-on-one";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...oneOnOne.seo, path: "/one-on-one" });

export default function OneOnOnePage() {
  const { hero, help, how, cta } = oneOnOne;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/one-on-one.webp"
            alt="Illustration of a coach and a learner working together at a laptop"
            priority
            className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_24px_50px_-28px_rgb(14_26_58/0.5)]"
          />
        }
      >
        <Link href={cta.button.href} className={buttonClasses("primary", "lg")}>
          {cta.button.label}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      </PageHero>

      <Section labelledBy="help-title">
        <SectionHeading id="help-title" eyebrow={help.eyebrow} title={help.title} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {help.items.map((item, i) => {
            const Icon = iconFor(item.icon);
            return (
              <Reveal as="li" key={item.text} delay={(i % 3) * 80} className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${i % 2 ? "bg-sun text-navy" : "bg-brand text-white"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="self-center text-sm font-medium leading-relaxed text-navy sm:text-base">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section tone="soft" labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow={how.eyebrow} title={how.title} />
        <div className="mt-12">
          <NumberedSteps steps={how.steps} />
        </div>
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-brand p-6 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl sm:text-3xl">{cta.title}</h2>
            <p className="mt-2 text-white/85">{cta.text}</p>
          </div>
          <Link href={cta.button.href} className={buttonClasses("primary", "lg", "shrink-0")}>
            {cta.button.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </Section>
    </>
  );
}
