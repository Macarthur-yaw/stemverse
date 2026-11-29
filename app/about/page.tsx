import { ChildSafety } from "@/components/blocks/ChildSafety";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { Impact, hasImpact } from "@/components/blocks/Impact";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...about.seo, path: "/about" });

export default function AboutPage() {
  const { hero, mission, vision, approach } = about;
  return (
    <>
      <PageHero
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/photo-about.webp"
            alt="Two teenagers assembling a robot arm at a robotics workshop in Accra"
            priority
            className="rounded-none"
          />
        }
      />

      <Section tone="white">
        <div className="grid gap-5 md:grid-cols-2">
          {[mission, vision].map(({ title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="rounded-none border border-card-line bg-card p-8 sm:p-10">
              <Eyebrow>{title}</Eyebrow>
              <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-[-0.01em] text-navy sm:text-[1.75rem]">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="approach-title">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} />
        <div className="mt-14">
          <FeatureGrid items={approach.items} columns={4} />
        </div>
      </Section>

      <Section tone="white" bordered>
        <ChildSafety id="safeguarding" />
      </Section>

      <ImpactBand />
    </>
  );
}

/** Dark impact band; hidden until real figures are added in content/site.ts. */
function ImpactBand() {
  if (!hasImpact()) return null;
  return (
    <div className="bg-night">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-16 sm:px-8">
        <Impact />
      </div>
    </div>
  );
}
