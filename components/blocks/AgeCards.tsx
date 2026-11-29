import { Reveal } from "@/components/ui/Reveal";
import { ageGroups } from "@/content/weekend";

/** The three weekend-class age groups. `detailed` also lists the subjects covered. */
export function AgeCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {ageGroups.map((g, i) => (
        <Reveal
          as="li"
          key={g.id}
          delay={i * 80}
          className="flex flex-col rounded-none border border-card-line bg-card p-7 sm:p-8"
        >
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className="font-display font-semibold text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-semibold text-navy">{g.label}</span>
            <span aria-hidden>·</span>
            {g.ages}
          </p>
          <p className="mt-8 font-display text-5xl font-semibold tracking-[-0.03em] text-navy sm:text-6xl">
            {g.ages.replace("Ages ", "").replace(" to ", "–")}
          </p>
          <h3 className="mt-6 text-xl">{g.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{g.text}</p>
          {detailed && (
            <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-card-line pt-5" aria-label="Subjects">
              {g.subjects.map((s) => (
                <li key={s} className="rounded-none border border-card-line bg-white px-2.5 py-1 text-xs font-medium text-navy">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      ))}
    </ul>
  );
}
