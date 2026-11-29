import { Checklist } from "@/components/blocks/Checklist";
import { CtaRow } from "@/components/blocks/CtaRow";
import { FaqSection } from "@/components/blocks/FaqList";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { SubjectCards } from "@/components/blocks/SubjectCards";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { summerFaq } from "@/content/faq";
import { summer } from "@/content/summer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...summer.seo, path: "/summer-school" });

export default function SummerSchoolPage() {
  const { hero, facts, formats, build } = summer;
  return (
    <>
      <PageHero title={hero.title} intro={hero.intro} facts={facts}>
        <CtaRow ctas={hero.ctas} />
      </PageHero>

      <Section id="formats" tone="white" labelledBy="formats-title" className="scroll-mt-16">
        <SectionHeading id="formats-title" eyebrow={formats.eyebrow} title={formats.title} />
        <div className="mt-14">
          <FeatureGrid items={formats.items} columns={2} />
        </div>
      </Section>

      <Section labelledBy="build-title">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <PhotoSlot
              src="/images/photo-summer.webp"
              alt="Two students building robots at a workshop table in Accra"
              className="rounded-none"
            />
          </Reveal>
          <div>
            <SectionHeading id="build-title" eyebrow={build.eyebrow} title={build.title} />
            <Reveal className="mt-8">
              <Checklist items={build.items} />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="tracks-title">
        <SectionHeading id="tracks-title" eyebrow="Tracks" title="Subjects on offer" intro="Tracks are grouped by age. We confirm the tracks for each summer when registration opens." />
        <div className="mt-14">
          <SubjectCards />
        </div>
      </Section>

      <FaqSection group={summerFaq} />
    </>
  );
}
