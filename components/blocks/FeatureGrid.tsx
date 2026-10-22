import { iconFor } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

type Feature = { icon: string; title: string; text: string };

/**
 * Grid of icon features.
 * - "centered": big tilted icon tiles, centred text (the design's "why" grid)
 * - "cards": white bordered cards, icon top-left
 */
export function FeatureGrid({
  items,
  variant = "centered",
  columns = 3,
}: {
  items: Feature[];
  variant?: "centered" | "cards";
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[columns];

  if (variant === "cards") {
    return (
      <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
        {items.map((item, i) => {
          const Icon = iconFor(item.icon);
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % columns) * 80}
              className="group rounded-[var(--radius-card)] border border-line bg-white p-6 transition duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_40px_-24px_rgb(14_26_58/0.4)]"
            >
              <span
                className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-500 ease-out-soft group-hover:rotate-[-6deg] ${
                  i % 2 ? "bg-sun text-navy" : "bg-brand text-white"
                }`}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${cols}`}>
      {items.map((item, i) => {
        const Icon = iconFor(item.icon);
        const yellow = i % 2 === 1;
        return (
          <Reveal as="li" key={item.title} delay={(i % columns) * 90} className="group text-center">
            <span
              className={`relative mx-auto flex size-16 items-center justify-center rounded-2xl transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:rotate-[-6deg] ${
                yellow ? "bg-sun text-navy" : "bg-brand text-white"
              }`}
            >
              <Icon className="size-7" aria-hidden />
              <span
                aria-hidden
                className={`absolute -bottom-1.5 -right-1.5 size-5 rounded-full border-4 border-white ${
                  yellow ? "bg-brand" : "bg-sun"
                }`}
              />
            </span>
            <h3 className="mt-5 text-lg text-navy">{item.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
