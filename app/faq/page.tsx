import { answerText, FaqList } from "@/components/blocks/FaqList";
import { PageHero } from "@/components/blocks/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...faq.seo, path: "/faq" });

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
        acceptedAnswer: { "@type": "Answer", text: answerText(item.a) },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title={hero.title} intro={hero.intro}>
        <nav aria-label="FAQ sections" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex min-h-10 items-center rounded-none border border-line-strong bg-white px-4 text-sm text-navy transition-colors hover:border-navy"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-20">
          {groups.map((group, i) => (
            <div key={group.id} id={group.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <Eyebrow>{String(i + 1).padStart(2, "0")}</Eyebrow>
                <h2 className="mt-3 text-3xl sm:text-4xl">{group.title}</h2>
              </Reveal>
              <FaqList group={group} />
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
