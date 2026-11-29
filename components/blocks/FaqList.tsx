import Link from "next/link";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { FaqGroup } from "@/content/faq";

/** Turns "[text](/path)" in an answer into internal links. */
function Answer({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

/** Plain-text version of an answer, for structured data. */
export const answerText = (a: string) => a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Accordion of questions. Only one answer in a group is open at a time. */
export function FaqList({ group }: { group: FaqGroup }) {
  return (
    <Reveal className="divide-y divide-line border-y border-line">
      {group.items.map((item) => (
        <details key={item.q} name={`faq-${group.id}`} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-navy transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-none border border-line-strong text-navy transition duration-300 ease-out-soft group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pr-12 text-base leading-relaxed text-body">
            <Answer text={item.a} />
          </p>
        </details>
      ))}
    </Reveal>
  );
}

/** Two-column "Questions" section used at the bottom of programme pages. */
export function FaqSection({ group, title = "Common questions" }: { group: FaqGroup; title?: string }) {
  return (
    <section aria-labelledby={`faq-${group.id}-title`} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand">FAQ</p>
          <h2 id={`faq-${group.id}-title`} className="mt-4 text-[1.85rem] leading-[1.08] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-body">
            More answers on our{" "}
            <Link href="/faq" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
              FAQ page
            </Link>
            .
          </p>
        </Reveal>
        <FaqList group={group} />
      </div>
    </section>
  );
}
