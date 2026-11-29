import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { impact } from "@/content/site";

/** Impact stats. Stats without a real value (null) are hidden until the owner fills them in. */
const realStats = () => impact.stats.filter((s): s is typeof s & { value: number } => s.value !== null);

/** True once at least one real figure has been added. */
export const hasImpact = () => realStats().length > 0;

export function Impact() {
  const stats = realStats();
  if (stats.length === 0) return null;

  return (
    <Reveal>
      <dl className="grid divide-y divide-white/10 overflow-hidden rounded-none border border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-2 p-7">
            <dt className="text-sm text-white/60">{s.label}</dt>
            <dd className="font-display text-5xl font-semibold tracking-tight text-white">
              <CountUp to={s.value} />
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
