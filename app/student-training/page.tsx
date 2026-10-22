import { ChevronRight } from "lucide-react";
import { CtaRow } from "@/components/blocks/CtaRow";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { training } from "@/content/training";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...training.seo, path: "/student-training" });

const stageStyles = ["bg-brand-tint text-navy", "bg-brand text-white", "bg-sun text-navy"];

export default function StudentTrainingPage() {
  const { hero, formats, topics, path, ctas } = training;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/about-sensors.webp"
            alt="Illustration of a distance sensor detecting a hand and a motor turning a wheel"
            priority
            className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_24px_50px_-28px_rgb(14_26_58/0.5)]"
          />
        }
      >
        <CtaRow ctas={ctas} />
      </PageHero>

      <Section labelledBy="formats-title">
        <SectionHeading id="formats-title" eyebrow={formats.eyebrow} title={formats.title} />
        <div className="mt-12">
          <FeatureGrid items={formats.items} variant="cards" columns={3} />
        </div>
      </Section>

      <Section tone="sun" labelledBy="topics-title">
        <SectionHeading id="topics-title" eyebrow={topics.eyebrow} title={topics.title} align="center" />
        <div className="mt-14">
          <FeatureGrid items={topics.items} />
        </div>
      </Section>

      <Section labelledBy="path-title">
        <SectionHeading id="path-title" eyebrow={path.eyebrow} title={path.title} intro={path.intro} />
        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-0">
          {path.stages.map((stage, i) => (
            <Reveal as="li" key={stage.title} delay={i * 120} className="relative flex">
              <div
                className={`flex w-full flex-col rounded-[var(--radius-card)] p-6 sm:p-8 md:rounded-none ${stageStyles[i]} ${
                  i === 0 ? "md:rounded-l-[var(--radius-card)]" : ""
                } ${i === path.stages.length - 1 ? "md:rounded-r-[var(--radius-card)]" : ""}`}
              >
                <span className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">Stage {i + 1}</span>
                <h3 className="mt-2 text-2xl">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-90 sm:text-base">{stage.text}</p>
              </div>
              {i < path.stages.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-navy text-white md:flex"
                >
                  <ChevronRight className="size-4" />
                </span>
              )}
            </Reveal>
          ))}
        </ol>
        <CtaRow ctas={ctas} className="mt-12" />
      </Section>
    </>
  );
}
