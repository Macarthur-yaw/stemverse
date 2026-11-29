import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Checklist } from "@/components/blocks/Checklist";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { KitEnquiryForm } from "@/components/forms/KitEnquiryForm";
import { buttonClasses } from "@/components/ui/Button";
import { iconFor } from "@/components/ui/icons";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { kitList, kits } from "@/content/kits";
import { whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...kits.seo, path: "/kits" });

export default function KitsPage() {
  const { hero, audience, catalogue, included, enquiry } = kits;
  return (
    <>
      <PageHero
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/photo-kits.webp"
            alt="Robot wheels and small gear motors on a wooden block"
            priority
            className="rounded-none"
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#enquire" className={buttonClasses("primary", "lg")}>
            Ask about kits
          </a>
          <a href={whatsappUrl(enquiry.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg", "", { arrow: false })}>
            <WhatsAppIcon className="size-5 text-[#25D366]" />
            WhatsApp us
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label={audience.eyebrow}>
          {audience.items.map((a) => {
            const Icon = iconFor(a.icon);
            return (
              <li key={a.title} className="flex items-center gap-2 text-sm text-navy">
                <Icon className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                <span>
                  <strong className="font-medium text-navy">{a.title}</strong> <span className="text-muted">{a.text.toLowerCase()}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </PageHero>

      <Section tone="white" labelledBy="catalogue-title">
        <SectionHeading id="catalogue-title" eyebrow={catalogue.eyebrow} title={catalogue.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kitList.map((kit, i) => {
            const Icon = iconFor(kit.icon);
            return (
              <Reveal
                as="li"
                key={kit.id}
                delay={(i % 3) * 80}
                className="flex flex-col rounded-none border border-card-line bg-paper p-7"
              >
                <span className="flex size-10 items-center justify-center rounded-none bg-brand text-white">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-6 text-xl">{kit.name}</h3>
                <p className="mb-6 mt-1.5 text-[0.95rem] text-body">{kit.description}</p>
                {kit.contents && (
                  <ul className="-mt-2 mb-6 flex flex-wrap gap-1.5">
                    {kit.contents.map((c) => (
                      <li key={c} className="rounded-none border border-card-line bg-white px-2.5 py-1 text-xs text-navy">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
                  <span className="text-xs font-medium text-muted">{catalogue.priceNote}</span>
                  <Link
                    href={`/kits?kit=${kit.id}#enquire`}
                    className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-brand"
                  >
                    {catalogue.enquire}
                    <ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section id="enquire" labelledBy="enquire-title" className="scroll-mt-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <SectionHeading id="enquire-title" eyebrow={enquiry.eyebrow} title={enquiry.title} intro={enquiry.text} />
            <Reveal className="mt-8 rounded-none border border-card-line bg-card p-7">
              <h3 className="text-lg">{included.title}</h3>
              <div className="mt-4">
                <Checklist items={included.items} />
              </div>
            </Reveal>
            <a
              href={whatsappUrl(enquiry.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 ${buttonClasses("outline", "lg", "", { arrow: false })}`}
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              Ask about kits on WhatsApp
            </a>
          </div>
          <Reveal delay={120}>
            <KitEnquiryForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
