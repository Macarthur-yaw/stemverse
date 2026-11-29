import { Check } from "lucide-react";

/** Ticked list. `columns` splits it into two columns from small screens. */
export function Checklist({ items, columns = 1, tone = "light" }: { items: string[]; columns?: 1 | 2; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={`grid gap-3.5 ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-10" : ""}`}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-[0.95rem] leading-relaxed ${dark ? "text-white/80" : "text-body"}`}>
          <Check className={`mt-1 size-4 shrink-0 ${dark ? "text-sun" : "text-brand"}`} strokeWidth={2.5} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
