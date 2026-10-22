import { PartyPopper } from "lucide-react";
import { iconFor } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pilot, type JourneyPhase } from "@/content/pilot";

// Skills weeks = light card, project weeks = blue-tint card, Demo Day = yellow card (from the brief).
const phaseStyles: Record<JourneyPhase, { card: string; dot: string; tag: string }> = {
  skills: { card: "bg-white border-line", dot: "bg-white border-brand", tag: "bg-brand-tint text-brand" },
  projects: { card: "bg-brand-tint border-[#C9D6FB]", dot: "bg-brand border-brand", tag: "bg-brand text-white" },
  demo: { card: "bg-sun border-sun", dot: "bg-sun border-navy", tag: "bg-navy text-sun" },
};

/** The 6-week journey timeline plus "How we make it achievable". */
export function PilotTimeline() {
  const { journey } = pilot;
  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-soft py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="journey-title" eyebrow={journey.eyebrow} title={journey.title} />
          <Reveal as="ul" delay={100} className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap" aria-label="Phases">
            {journey.phases.map((phase) => (
              <li key={phase.id} className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${phaseStyles[phase.id].tag}`}>
                {phase.label}
                <span className="opacity-75">· {phase.weeks}</span>
              </li>
            ))}
          </Reveal>
        </div>

        {/* Vertical line on phones, card grid on tablets, horizontal line on wide screens */}
        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:-mx-6 xl:grid-cols-7 xl:gap-3">
          <span
            aria-hidden
            className="absolute bottom-6 left-[11px] top-6 w-0.5 bg-gradient-to-b from-brand/30 via-brand to-sun sm:hidden xl:bottom-auto xl:left-6 xl:right-6 xl:top-[11px] xl:block xl:h-0.5 xl:w-auto xl:bg-gradient-to-r"
          />
          {journey.steps.map((step, i) => {
            const style = phaseStyles[step.phase];
            const isDemo = step.phase === "demo";
            return (
              <Reveal
                as="li"
                key={step.week}
                delay={i * 70}
                className={`relative pl-10 sm:pl-0 xl:pt-10 ${isDemo ? "sm:col-span-2 lg:col-span-3 xl:col-span-1" : ""}`}
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-5 size-6 rounded-full border-[3px] sm:hidden xl:left-1/2 xl:top-0 xl:block xl:-translate-x-1/2 ${style.dot}`}
                >
                  {isDemo && <span className="absolute inset-0 animate-ping-soft rounded-full bg-sun" />}
                </span>
                <article
                  className={`h-full rounded-[var(--radius-card)] border p-5 transition duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgb(14_26_58/0.35)] xl:p-4 ${style.card}`}
                >
                  <p className={`inline-flex rounded-full px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide ${style.tag}`}>
                    {step.week}
                  </p>
                  <h3 className="mt-3 flex items-center gap-2 text-base leading-snug text-navy">
                    {isDemo && <PartyPopper className="size-4 shrink-0" aria-hidden />}
                    {step.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDemo ? "text-navy" : "text-muted"}`}>{step.text}</p>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-16 rounded-[var(--radius-card)] bg-navy p-6 sm:p-10">
          <h3 className="text-xl text-white sm:text-2xl">{journey.achievableTitle}</h3>
          <span aria-hidden className="mt-3 block h-1.5 w-12 rounded-full bg-sun" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {journey.achievable.map((item) => {
              const Icon = iconFor(item.icon);
              return (
                <li key={item.text} className="flex gap-3 lg:flex-col">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sun">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm leading-relaxed text-white/85">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
