import { CountUp } from "@/components/ui/CountUp";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";

/** Big-number metrics band. Items without a real value (null) are not shown. */
export function Metrics() {
  // Sample (placeholder) figures only show in local development, never on the live site.
  const showSamples = process.env.NODE_ENV !== "production";
  const items = home.metrics.filter(
    (m): m is typeof m & { value: number | string } => m.value !== null && (showSamples || !m.sample),
  );
  if (items.length === 0) return null;
  const cols = { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[Math.min(items.length, 4) as 1 | 2 | 3 | 4];

  return (
    <section aria-label="StemVerse in numbers" className="border-b border-line bg-white py-14 sm:py-16">
      <Container>
        <dl className={`grid gap-y-10 ${cols} ${items.length > 4 ? "lg:grid-cols-3 xl:grid-cols-6" : ""}`}>
          {items.map((m, i) => (
            <Reveal
              key={m.label}
              delay={i * 70}
              className="flex flex-col-reverse items-center gap-2 px-4 text-center lg:border-l lg:border-line lg:first:border-l-0"
            >
              <dt className="max-w-[14rem] text-sm leading-snug text-body">{m.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-[-0.03em] text-navy sm:text-6xl">
                {typeof m.value === "number" ? <CountUp to={m.value} /> : m.value}
                {m.suffix && <span className="text-brand">{m.suffix}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
