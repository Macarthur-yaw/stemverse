import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { safety } from "@/content/site";

/** Child-safety commitments card (Home and About). */
export function ChildSafety({ id }: { id?: string }) {
  return (
    <Reveal className="h-full rounded-[var(--radius-card)] border border-line bg-brand-tint/60 p-6 sm:p-8">
      <div id={id} className="scroll-mt-28">
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white">
          <ShieldCheck className="size-6" aria-hidden />
        </span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand">{safety.eyebrow}</p>
        <h2 className="mt-2 text-2xl leading-tight text-navy sm:text-3xl">{safety.title}</h2>
        <ul className="mt-5 space-y-3">
          {safety.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-navy sm:text-base">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
