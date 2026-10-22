import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { impact } from "@/content/site";

/** Impact stats. Stats without a real value (null) are hidden until the owner fills them in. */
export function Impact() {
  const stats = impact.stats.filter((s): s is typeof s & { value: number } => s.value !== null);
  if (stats.length === 0) return null;

  return (
    <Reveal delay={100} className="flex h-full flex-col rounded-[var(--radius-card)] bg-sun p-6 text-navy sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em]">{impact.eyebrow}</p>
      <h2 className="mt-2 text-2xl leading-tight sm:text-3xl">{impact.title}</h2>
      <dl className={`mt-auto grid gap-6 pt-8 ${stats.length > 1 ? "grid-cols-2" : ""}`}>
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-sm font-medium">{s.label}</dt>
            <dd className="text-5xl font-black tracking-tight sm:text-6xl">
              <CountUp to={s.value} />
              <span className="text-2xl sm:text-3xl">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
