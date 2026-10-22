import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { Reveal } from "@/components/ui/Reveal";
import { faq } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...faq.seo, path: "/faq" });

/** Turns "[text](/path)" in an answer into internal links. */
function Answer({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

export default function FaqPage() {
  const { hero, groups } = faq;
  // FAQPage structured data for search results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro}>
        <nav aria-label="FAQ sections" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section>
        <div className="grid gap-14">
          {groups.map((group) => (
            <div key={group.id} id={group.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">FAQ</p>
                <h2 className="mt-2 text-2xl text-navy sm:text-3xl">{group.title}</h2>
                <span aria-hidden className="mt-4 block h-1.5 w-12 rounded-full bg-sun" />
              </Reveal>
              <Reveal delay={100} className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
                {group.items.map((item) => (
                  <details key={item.q} name={`faq-${group.id}`} className="group px-5 sm:px-6">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-navy transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand transition duration-300 ease-out-soft group-open:rotate-45 group-open:bg-brand group-open:text-white">
                        <Plus className="size-4" aria-hidden />
                      </span>
                    </summary>
                    <p className="pb-5 pr-12 text-sm leading-relaxed text-muted sm:text-base">
                      <Answer text={item.a} />
                    </p>
                  </details>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
