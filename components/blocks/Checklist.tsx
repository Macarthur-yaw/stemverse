import { Check } from "lucide-react";

/** Yellow-ticked list. `columns` splits it into two columns from small screens. */
export function Checklist({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3.5 ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-8" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy sm:text-base">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sun">
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
