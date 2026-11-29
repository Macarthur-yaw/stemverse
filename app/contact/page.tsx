import { Mail, MapPin, Phone } from "lucide-react";
import { TikTokIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { PageHero } from "@/components/blocks/PageHero";
import { Section } from "@/components/blocks/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { contactPage } from "@/content/contact";
import { contact, site } from "@/content/site";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...contactPage.seo, path: "/contact" });

const channels = [
  { label: "WhatsApp", value: contact.phoneDisplay, href: whatsappUrl(), external: true, icon: <WhatsAppIcon className="size-4" /> },
  { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref, icon: <Phone className="size-4" aria-hidden /> },
  { label: "Email", value: contact.email, href: mailtoUrl, icon: <Mail className="size-4" aria-hidden /> },
  { label: "TikTok", value: contact.tiktokHandle, href: contact.tiktokUrl, external: true, icon: <TikTokIcon className="size-4" /> },
];

export default function ContactPage() {
  const { hero } = contactPage;
  return (
    <>
      <PageHero title={hero.title} intro={hero.intro} />

      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Talk to us directly</h2>
            <p className="mt-3 text-body">We usually reply fastest on WhatsApp.</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-16 items-center gap-4 py-4"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-none bg-brand text-white">{c.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">{c.label}</span>
                      <span className="block truncate font-medium text-navy transition-colors group-hover:text-brand">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-body">
              <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
              {site.area}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
