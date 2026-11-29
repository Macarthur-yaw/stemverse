import { Checklist } from "@/components/blocks/Checklist";
import { ChildSafety } from "@/components/blocks/ChildSafety";
import { CtaRow } from "@/components/blocks/CtaRow";
import { FaqSection } from "@/components/blocks/FaqList";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { PageHero } from "@/components/blocks/PageHero";
import { ProcessSteps } from "@/components/blocks/ProcessSteps";
import { Section } from "@/components/blocks/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { schoolsFaq } from "@/content/faq";
import { schools } from "@/content/schools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...schools.seo, path: "/schools" });

export default function SchoolsPage() {
  const { hero, levels, ways, process, gets } = schools;
  return (
    <>
      <PageHero title={hero.title} intro={hero.intro}>
        <CtaRow ctas={hero.ctas} />
      </PageHero>

      <section aria-label="School levels" className="border-b border-line bg-paper">
        <ul className="mx-auto grid w-full max-w-[1120px] px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-line">
          {levels.map((l) => (
            <li key={l.label} className="border-line py-8 max-md:border-b max-md:last:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="font-display text-2xl font-semibold text-navy">{l.label}</p>
              <p className="mt-2 text-[0.95rem] text-body">{l.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section id="ways" tone="white" labelledBy="ways-title" className="scroll-mt-16">
        <SectionHeading id="ways-title" eyebrow={ways.eyebrow} title={ways.title} intro={ways.intro} />
        <div className="mt-14">
          <FeatureGrid items={ways.items} columns={4} />
        </div>
      </Section>

      <Section id="how-we-work" tone="night" labelledBy="process-title" className="scroll-mt-16">
        <SectionHeading id="process-title" tone="dark" eyebrow={process.eyebrow} title={process.title} intro={process.intro} />
        <div className="mt-14">
          <ProcessSteps steps={process.steps} tone="dark" />
        </div>
      </Section>

      <Section labelledBy="gets-title">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading id="gets-title" eyebrow={gets.eyebrow} title={gets.title} />
            <Reveal className="mt-8">
              <Checklist items={gets.items} />
            </Reveal>
            <CtaRow className="mt-9" ctas={[hero.ctas[0]]} />
          </div>
          <Reveal delay={100}>
            <PhotoSlot
              src="/images/photo-schools.webp"
              alt="A teacher helping pupils with their work in a Ghanaian classroom"
              className="rounded-none"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="white" bordered>
        <ChildSafety />
      </Section>

      <FaqSection group={schoolsFaq} title="Questions from schools" />
    </>
  );
}
