import { iconFor } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

type Feature = { icon: string; title: string; text: string };

/**
 * Grid of icon features.
 * - "cards": white bordered cards
 * - "plain": no card, divided by thin top rules (for quieter sections)
 */
export function FeatureGrid({
  items,
  variant = "cards",
  columns = 3,
  tone = "light",
}: {
  items: Feature[];
  variant?: "cards" | "plain";
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark";
}) {
  const cols = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[columns];
  const dark = tone === "dark";

  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${cols} ${variant === "plain" ? "gap-y-10" : ""}`}>
      {items.map((item, i) => {
        const Icon = iconFor(item.icon);
        return (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % columns) * 70}
            className={
              variant === "cards"
                ? `rounded-none border p-7 ${dark ? "border-white/10 bg-white/[0.03]" : "border-card-line bg-card"}`
                : `border-t pt-6 ${dark ? "border-white/15" : "border-line"}`
            }
          >
            <span
              className={`flex size-10 items-center justify-center rounded-none ${
                dark ? "bg-brand text-white" : "bg-brand text-white"
              }`}
            >
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className={`mt-6 text-xl ${dark ? "text-white" : "text-navy"}`}>{item.title}</h3>
            <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? "text-white/65" : "text-body"}`}>{item.text}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
