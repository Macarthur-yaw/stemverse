import { Eye, Target } from "lucide-react";
import { ChildSafety } from "@/components/blocks/ChildSafety";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { Impact } from "@/components/blocks/Impact";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...about.seo, path: "/about" });

export default function AboutPage() {
  const { hero, mission, vision, approach } = about;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/about-town.webp"
            alt="Illustration of a Ghanaian town with an idea lightbulb above the rooftops"
            priority
            className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_24px_50px_-28px_rgb(14_26_58/0.5)]"
          />
        }
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { ...mission, Icon: Target, cls: "bg-brand text-white", iconCls: "bg-white/15 text-sun", textCls: "text-white/85" },
            { ...vision, Icon: Eye, cls: "bg-sun text-navy", iconCls: "bg-navy text-sun", textCls: "text-navy/80" },
          ].map(({ title, text, Icon, cls, iconCls, textCls }, i) => (
            <Reveal key={title} delay={i * 100} className={`rounded-[var(--radius-card)] p-8 sm:p-10 ${cls}`}>
              <span className={`flex size-12 items-center justify-center rounded-xl ${iconCls}`}>
                <Icon className="size-6" aria-hidden />
              </span>
              <h2 className="mt-6 text-2xl sm:text-3xl">{title}</h2>
              <p className={`mt-3 text-lg leading-relaxed ${textCls}`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="sun" labelledBy="approach-title">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} align="center" />
        <div className="mt-14">
          <FeatureGrid items={approach.items} columns={4} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ChildSafety id="safeguarding" />
          <Impact />
        </div>
      </Section>
    </>
  );
}
