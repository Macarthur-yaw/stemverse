import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CtaRow } from "@/components/blocks/CtaRow";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { Container } from "@/components/ui/Container";
import { iconFor } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { subjects, teach } from "@/content/teach";
import { programmeLinks, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...teach.seo, path: "/what-we-teach" });

export default function WhatWeTeachPage() {
  const { hero, practiceLabel, approach } = teach;
  // Course structured data so search engines understand the six subjects.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: subjects.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: `${s.name} for young people`,
        description: s.text,
        url: `${site.url}/what-we-teach#${s.id}`,
        educationalLevel: s.ages,
        provider: { "@type": "EducationalOrganization", name: site.name, sameAs: site.url },
      },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title={hero.title} intro={hero.intro}>
        <nav aria-label="Subjects" className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-10 items-center rounded-none border border-line-strong bg-white px-4 text-sm text-navy transition-colors hover:border-navy"
            >
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <section aria-label="Subjects" className="bg-white">
        <Container>
          <ol className="divide-y divide-line">
            {subjects.map((s, i) => {
              const Icon = iconFor(s.icon);
              return (
                <li key={s.id} id={s.id} className="scroll-mt-24 py-16 sm:py-20">
                  <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
                    <Reveal>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-semibold text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <span className="flex size-9 items-center justify-center rounded-none bg-brand text-white">
                          <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                        </span>
                        <span className="text-xs font-medium text-muted">{s.ages}</span>
                      </div>
                      <h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">{s.name}</h2>
                      <p className="mt-5 max-w-md text-base leading-relaxed text-body sm:text-lg">{s.text}</p>
                    </Reveal>
                    <Reveal delay={100} className="self-end rounded-none border border-card-line bg-paper p-7 sm:p-8">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand">{practiceLabel}</p>
                      <ul className="mt-5 divide-y divide-line">
                        {s.practice.map((p) => (
                          <li key={p} className="flex items-start gap-3 py-3 text-[0.95rem] text-navy first:pt-0 last:pb-0">
                            <ChevronRight className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <Section labelledBy="approach-title" bordered>
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} />
        <div className="mt-14">
          <FeatureGrid items={approach.items} columns={4} />
        </div>
      </Section>

      <Section tone="white" labelledBy="where-title">
        <SectionHeading
          id="where-title"
          eyebrow="Where to learn"
          title="Learn these subjects online, in school or over the summer"
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {programmeLinks.map((p, i) => (
            <Reveal as="li" key={p.href} delay={i * 70}>
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-none border border-card-line bg-paper p-7 transition-colors hover:border-navy"
              >
                <h3 className="text-2xl">{p.label}</h3>
                <p className="mt-2 text-[0.95rem] text-body">{p.description}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                  View programme
                  <ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <CtaRow className="mt-10" ctas={[{ label: "Talk to us", href: "/contact" }]} />
      </Section>
    </>
  );
}
