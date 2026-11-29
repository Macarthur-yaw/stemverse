import { Reveal } from "@/components/ui/Reveal";

type Step = { title: string; text: string; optional?: boolean };

/**
 * Numbered process. Horizontal on large screens, a vertical list on small ones.
 * Steps marked `optional` get a dashed outline and an "Optional" tag.
 */
export function ProcessSteps({ steps, tone = "light" }: { steps: Step[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const cols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[steps.length] ?? "lg:grid-cols-4";

  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {steps.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          delay={i * 70}
          className={`relative flex flex-col rounded-none p-6 ${
            step.optional
              ? dark
                ? "border border-dashed border-white/25"
                : "border border-dashed border-line-strong"
              : dark
                ? "border border-white/10 bg-white/[0.04]"
                : "border border-card-line bg-card"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className={`font-display text-sm font-semibold tabular-nums ${dark ? "text-sun" : "text-brand"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {step.optional && (
              <span
                className={`rounded-none px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ${
                  dark ? "bg-white/10 text-white/80" : "bg-soft text-muted"
                }`}
              >
                Optional
              </span>
            )}
          </div>
          <h3 className={`mt-8 text-xl ${dark ? "text-white" : "text-navy"}`}>{step.title}</h3>
          <p className={`mt-2 text-[0.92rem] leading-relaxed ${dark ? "text-white/65" : "text-body"}`}>{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
