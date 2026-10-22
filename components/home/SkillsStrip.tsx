import { iconFor } from "@/components/ui/icons";
import { home } from "@/content/home";

/** Looping navy strip of the skills learners build. Pauses on hover; static with reduced motion. */
export function SkillsStrip() {
  const { skills } = home;
  // Rendered several times so the loop is seamless; copies are hidden from screen readers.
  const row = (hidden: boolean, key: number) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {skills.items.map((skill) => {
        const Icon = iconFor(skill.icon);
        return (
          <li key={skill.label} className="flex items-center gap-2.5 pr-10 text-sm font-semibold text-white sm:text-base">
            <span className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-sun">
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="whitespace-nowrap">{skill.label}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="group relative overflow-hidden bg-navy py-4" aria-label={skills.label}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((i) => row(i > 0, i))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-navy" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-navy" />
    </section>
  );
}
