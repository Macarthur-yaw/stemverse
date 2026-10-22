import { CircleCheck } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { iconFor } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/blocks/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pilot } from "@/content/pilot";

/** "At a glance" facts and numbers, plus the pilot outcomes. */
export function PilotGlance() {
  const { glance, outcomes } = pilot;
  return (
    <Section labelledBy="glance-title">
      <SectionHeading id="glance-title" eyebrow={glance.eyebrow} title={glance.title} />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <Reveal as="ul" className="grid gap-6 sm:grid-cols-2">
          {glance.facts.map((fact, i) => {
            const Icon = iconFor(fact.icon);
            return (
              <li key={fact.title} className="flex gap-4">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${i % 2 ? "bg-sun text-navy" : "bg-brand text-white"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-base text-navy">{fact.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{fact.text}</p>
                </div>
              </li>
            );
          })}
        </Reveal>

        <Reveal delay={120}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
            {glance.numbers.map((n) => (
              <div key={n.label} className="flex flex-col-reverse justify-end bg-white p-5 sm:p-6">
                <dt className="mt-1.5 text-sm leading-snug text-muted">{n.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
                  {n.text ?? (
                    <>
                      {n.prefix}
                      <CountUp to={n.value ?? 0} />
                      {n.suffix && <span className="text-xl sm:text-2xl">{n.suffix}</span>}
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mt-16 grid gap-8 rounded-[var(--radius-card)] border border-line bg-brand-tint/50 p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">{outcomes.eyebrow}</p>
          <h2 className="mt-3 text-2xl leading-tight text-navy sm:text-3xl">{outcomes.title}</h2>
          <span aria-hidden className="mt-4 block h-1.5 w-12 rounded-full bg-sun" />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {outcomes.items.map((outcome) => (
            <li key={outcome} className="flex gap-3 text-base leading-snug text-navy">
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              {outcome}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
