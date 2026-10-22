import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        aside={
          <PhotoSlot
            src="/images/kits.webp"
            alt="Illustration of an open kit box with a microcontroller board, wires, a motor and a wheel"
            priority
            className="rounded-[var(--radius-card)] border-[5px] border-white shadow-[0_24px_50px_-28px_rgb(14_26_58/0.5)]"
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#enquire" className={buttonClasses("primary", "lg")}>
            Ask about kits
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
          <a href={whatsappUrl(enquiry.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "lg")}>
            <WhatsAppIcon className="size-5 text-[#25D366]" />
            WhatsApp us
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label={audience.eyebrow}>
          {audience.items.map((a) => {
            const Icon = iconFor(a.icon);
            return (
              <li key={a.title} className="flex items-center gap-2 text-sm text-navy">
                <Icon className="size-4 text-brand" aria-hidden />
                <span>
                  <strong>{a.title}</strong> <span className="text-muted">{a.text.toLowerCase()}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </PageHero>

      <Section labelledBy="catalogue-title">
        <SectionHeading id="catalogue-title" eyebrow={catalogue.eyebrow} title={catalogue.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kitList.map((kit, i) => {
            const Icon = iconFor(kit.icon);
            return (
              <Reveal
                as="li"
                key={kit.id}
                delay={(i % 3) * 80}
                className="group flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_40px_-24px_rgb(14_26_58/0.4)]"
              >
                <span className={`flex size-12 items-center justify-center rounded-xl ${i % 2 ? "bg-sun text-navy" : "bg-brand text-white"}`}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg text-navy">{kit.name}</h3>
                <p className="mt-1.5 text-sm text-muted">{kit.description}</p>
                {kit.contents && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {kit.contents.map((c) => (
                      <li key={c} className="rounded-full bg-soft px-2.5 py-1 text-xs font-medium text-navy">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="text-xs font-medium text-muted">{catalogue.priceNote}</span>
                  <Link
                    href={`/kits?kit=${kit.id}#enquire`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-brand-tint px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    {catalogue.enquire}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section tone="soft" id="enquire" labelledBy="enquire-title" className="scroll-mt-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <SectionHeading id="enquire-title" eyebrow={enquiry.eyebrow} title={enquiry.title} intro={enquiry.text} />
            <Reveal className="mt-8 rounded-[var(--radius-card)] border border-line bg-white p-6">
              <h3 className="flex items-center gap-2 text-lg text-navy">
                <Check className="size-5 text-brand" aria-hidden />
                {included.title}
              </h3>
              <div className="mt-4">
                <Checklist items={included.items} />
              </div>
            </Reveal>
            <a
              href={whatsappUrl(enquiry.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#25D366] px-5 font-semibold text-navy transition duration-300 ease-out-soft hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-5" />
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
