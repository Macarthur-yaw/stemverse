import { AgeCards } from "@/components/blocks/AgeCards";
import { Checklist } from "@/components/blocks/Checklist";
import { CtaRow } from "@/components/blocks/CtaRow";
import { FaqSection } from "@/components/blocks/FaqList";
import { PageHero } from "@/components/blocks/PageHero";
import { ProcessSteps } from "@/components/blocks/ProcessSteps";
import { Section } from "@/components/blocks/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { weekendFaq } from "@/content/faq";
import { weekend } from "@/content/weekend";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...weekend.seo, path: "/weekend-classes" });

export default function WeekendClassesPage() {
  const { hero, facts, ages, how, oneOnOne } = weekend;
  return (
    <>
      <PageHero title={hero.title} intro={hero.intro} facts={facts}>
        <CtaRow ctas={hero.ctas} />
      </PageHero>

      <Section id="ages" labelledBy="ages-title" tone="white" className="scroll-mt-16">
        <SectionHeading id="ages-title" eyebrow={ages.eyebrow} title={ages.title} intro={ages.intro} />
        <div className="mt-14">
          <AgeCards detailed />
        </div>
      </Section>

      <Section labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow={how.eyebrow} title={how.title} />
        <div className="mt-14">
          <ProcessSteps steps={how.steps} />
        </div>
      </Section>

      <Section id="one-on-one" tone="white" labelledBy="one-title" className="scroll-mt-16">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading id="one-title" eyebrow={oneOnOne.eyebrow} title={oneOnOne.title} intro={oneOnOne.text} />
            <Reveal className="mt-8">
              <Checklist items={oneOnOne.points} columns={2} />
            </Reveal>
            <CtaRow className="mt-9" ctas={[oneOnOne.cta]} />
          </div>
          <Reveal delay={100}>
            <PhotoSlot
              src="/images/photo-one-on-one.webp"
              alt="Two boys working on a laptop in a classroom"
              className="rounded-none"
            />
          </Reveal>
        </div>
      </Section>

      <FaqSection group={weekendFaq} />
    </>
  );
}
