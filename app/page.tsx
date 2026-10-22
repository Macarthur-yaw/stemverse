import { ChildSafety } from "@/components/blocks/ChildSafety";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { Impact } from "@/components/blocks/Impact";
import { NumberedSteps } from "@/components/blocks/NumberedSteps";
import { Section } from "@/components/blocks/Section";
import { CtaRow } from "@/components/blocks/CtaRow";
import { Testimonials } from "@/components/blocks/Testimonials";
import { DemoDayBand } from "@/components/home/DemoDayBand";
import { HomeHero } from "@/components/home/HomeHero";
import { ServicesBand } from "@/components/home/ServicesBand";
import { SkillsStrip } from "@/components/home/SkillsStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...home.seo, path: "/" });

export default function HomePage() {
  const { howItWorks, why } = home;
  return (
    <>
      <HomeHero />
      <SkillsStrip />
      <ServicesBand />

      <Section labelledBy="how-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="how-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} />
          <CtaRow ctas={[howItWorks.cta]} className="lg:shrink-0" />
        </div>
        <div className="mt-12">
          <NumberedSteps steps={howItWorks.steps} />
        </div>
      </Section>

      <Section tone="sun" labelledBy="why-title">
        <SectionHeading id="why-title" eyebrow={why.eyebrow} title={why.title} align="center" />
        <div className="mt-14">
          <FeatureGrid items={why.items} />
        </div>
      </Section>

      <DemoDayBand />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ChildSafety />
          <Impact />
        </div>
      </Section>

      <Testimonials />
    </>
  );
}
