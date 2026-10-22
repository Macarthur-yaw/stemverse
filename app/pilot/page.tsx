import Link from "next/link";
import { ArrowRight, ClipboardList, Download, NotebookPen } from "lucide-react";
import { Checklist } from "@/components/blocks/Checklist";
import { Chips } from "@/components/blocks/Chips";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { DemoDayFeature } from "@/components/pilot/DemoDayFeature";
import { PilotGlance } from "@/components/pilot/PilotGlance";
import { PilotTimeline } from "@/components/pilot/PilotTimeline";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pilot } from "@/content/pilot";
import { schoolNeeds } from "@/content/schools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pilot.seo, path: "/pilot" });

const progressIcons = [NotebookPen, ClipboardList];

export default function PilotPage() {
  const { hero, progress, cta } = pilot;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleStart} <span className="text-brand">{hero.titleHighlight}</span>
          </>
        }
        intro={hero.lede}
      >
        <Chips items={hero.chips} />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={cta.button.href} className={buttonClasses("primary", "lg")}>
            Book a free pilot
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
          <a href={hero.download.href} download className={buttonClasses("outline", "lg")}>
            <Download className="size-4" aria-hidden />
            {hero.download.label}
          </a>
        </div>
      </PageHero>

      <PilotGlance />
      <PilotTimeline />
      <DemoDayFeature />

      <Section labelledBy="school-title">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
            <h2 id="school-title" className="text-xl text-navy sm:text-2xl">
              {progress.title}
            </h2>
            <ul className="mt-6 space-y-5">
              {progress.items.map((item, i) => {
                const Icon = progressIcons[i % progressIcons.length];
                return (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base text-navy">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={100} className="rounded-[var(--radius-card)] border border-line bg-sun-tint p-6 sm:p-8">
            <h2 className="text-xl text-navy sm:text-2xl">{schoolNeeds.title}</h2>
            <div className="mt-6">
              <Checklist items={schoolNeeds.items} />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-brand p-6 text-white sm:flex-row sm:items-center sm:p-10">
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
