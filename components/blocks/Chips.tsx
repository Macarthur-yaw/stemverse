import { Check } from "lucide-react";

/** A row of short fact chips (hero facts, pilot facts). */
export function Chips({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold sm:text-sm ${
            tone === "dark" ? "bg-white/10 text-white" : "border border-line bg-white text-navy"
          }`}
        >
          <Check className="size-3.5 text-brand" strokeWidth={3} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
