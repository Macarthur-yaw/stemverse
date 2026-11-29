import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { TikTokIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { AgeCards } from "@/components/blocks/AgeCards";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { Impact } from "@/components/blocks/Impact";
import { NumberedRows } from "@/components/blocks/NumberedRows";
import { Metrics } from "@/components/blocks/Metrics";
import { Section } from "@/components/blocks/Section";
import { SubjectCards } from "@/components/blocks/SubjectCards";
import { Testimonials } from "@/components/blocks/Testimonials";
import { HomeHero } from "@/components/home/HomeHero";
import { buttonClasses } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/content/home";
import { schools } from "@/content/schools";
import { contact } from "@/content/site";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...home.seo, path: "/" });

const channels = [
  {
    label: "WhatsApp",
    text: "The quickest way to reach us.",
    value: contact.phoneDisplay,
    href: whatsappUrl(),
    external: true,
    icon: <WhatsAppIcon className="size-4" />,
  },
  { label: "Phone", text: "Speak to someone on our team.", value: contact.phoneDisplay, href: contact.phoneHref, icon: <Phone className="size-4" aria-hidden /> },
  { label: "Email", text: "Send us your questions.", value: contact.email, href: mailtoUrl, icon: <Mail className="size-4" aria-hidden /> },
  {
    label: "TikTok",
    text: "See learners building.",
    value: contact.tiktokHandle,
    href: contact.tiktokUrl,
    external: true,
    icon: <TikTokIcon className="size-4" />,
  },
];

/** Heading on the left, button on the right (stacks on small screens). */
function HeadingRow({ children, action }: { children: React.ReactNode; action: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      {children}
      <Reveal className="md:shrink-0">{action}</Reveal>
    </div>
  );
}

export default function HomePage() {
  const { subjects, programmes, ages, schools: schoolsTeaser, kits, why, contact: contactBlock } = home;

  return (
    <>
      <HomeHero />

      <Metrics />

      <Section labelledBy="subjects-title" className="!pt-14 sm:!pt-20">
        <HeadingRow
          action={
            <Link href={subjects.cta.href} className={buttonClasses("outline", "md")}>
              {subjects.cta.label}
            </Link>
          }
        >
          <SectionHeading id="subjects-title" eyebrow={subjects.eyebrow} title={subjects.title} intro={subjects.intro} />
        </HeadingRow>
        <div className="mt-14">
          <SubjectCards />
        </div>
      </Section>

      <Section id="programmes" tone="white" labelledBy="programmes-title" className="scroll-mt-16">
        <SectionHeading id="programmes-title" eyebrow={programmes.eyebrow} title={programmes.title} intro={programmes.intro} />
        <div className="mt-16">
          <NumberedRows rows={programmes.items} />
        </div>
      </Section>

      <Section labelledBy="ages-title">
        <HeadingRow
          action={
            <Link href={ages.cta.href} className={buttonClasses("outline", "md")}>
              {ages.cta.label}
            </Link>
          }
        >
          <SectionHeading id="ages-title" eyebrow={ages.eyebrow} title={ages.title} intro={ages.intro} />
        </HeadingRow>
        <div className="mt-14">
          <AgeCards />
        </div>
      </Section>

      <Section tone="night" labelledBy="schools-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="schools-title" tone="dark" eyebrow={schoolsTeaser.eyebrow} title={schoolsTeaser.title} intro={schoolsTeaser.intro} />
            <Reveal className="mt-9 flex flex-wrap gap-3">
              <Link href={schoolsTeaser.cta.href} className={buttonClasses("light", "lg")}>
                {schoolsTeaser.cta.label}
              </Link>
              <Link href={schoolsTeaser.more.href} className={buttonClasses("outline-light", "lg")}>
                {schoolsTeaser.more.label}
              </Link>
            </Reveal>
          </div>
          <Reveal as="ol" delay={100} className="self-end divide-y divide-white/10 border-y border-white/10">
            {schools.process.steps.map((step, i) => (
              <li key={step.title} className="flex items-center gap-5 py-4">
                <span className="font-display text-sm font-semibold tabular-nums text-sun">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-xl font-semibold text-white">{step.title}</span>
                {step.optional && (
                  <span className="ml-auto rounded-none bg-white/10 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/70">
                    Optional
                  </span>
                )}
              </li>
            ))}
          </Reveal>
        </div>
        <div className="mt-14 empty:hidden">
          <Impact />
        </div>
      </Section>

      <Section labelledBy="kits-title">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <PhotoSlot src={kits.image} alt={kits.imageAlt} className="rounded-none" />
          </Reveal>
          <div>
            <SectionHeading id="kits-title" eyebrow={kits.eyebrow} title={kits.title} intro={kits.text} />
            <Reveal className="mt-8">
              <Link href={kits.cta.href} className={buttonClasses("primary", "lg")}>
                {kits.cta.label}
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="why-title">
        <SectionHeading id="why-title" eyebrow={why.eyebrow} title={why.title} />
        <div className="mt-14">
          <FeatureGrid items={why.items} variant="plain" columns={4} />
        </div>
      </Section>

      <Testimonials />

      <Section labelledBy="contact-title" className="!pb-0">
        <SectionHeading id="contact-title" eyebrow={contactBlock.eyebrow} title={contactBlock.title} intro={contactBlock.intro} />
        <ul className="mt-12 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {channels.map((c) => (
            <li key={c.label} className="border-line py-8 max-lg:border-b max-lg:last:border-b-0 sm:max-lg:odd:pr-6 sm:max-lg:even:pl-6 sm:max-lg:[&:nth-last-child(2)]:border-b-0 lg:px-7 lg:first:pl-0">
              <span className="flex size-8 items-center justify-center rounded-none bg-brand text-white">{c.icon}</span>
              <h3 className="mt-5 text-lg">{c.label}</h3>
              <p className="mt-1 text-sm text-body">{c.text}</p>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-3 inline-block break-all text-sm font-medium text-brand hover:underline"
              >
                {c.value}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
