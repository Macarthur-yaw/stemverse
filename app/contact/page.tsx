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
  { label: "WhatsApp", value: contact.phoneDisplay, href: whatsappUrl(), external: true, icon: <WhatsAppIcon className="size-5" />, iconClass: "bg-[#25D366] text-white" },
  { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref, icon: <Phone className="size-5" aria-hidden />, iconClass: "bg-sun text-navy" },
  { label: "Email", value: contact.email, href: mailtoUrl, icon: <Mail className="size-5" aria-hidden />, iconClass: "bg-white text-brand" },
  { label: "TikTok", value: contact.tiktokHandle, href: contact.tiktokUrl, external: true, icon: <TikTokIcon className="size-5" />, iconClass: "bg-navy text-white" },
];

export default function ContactPage() {
  const { hero } = contactPage;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <Reveal className="relative overflow-hidden rounded-[var(--radius-card)] bg-brand p-6 text-white sm:p-10">
            <svg viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-24 -right-24 w-60 opacity-20" aria-hidden>
              <ellipse cx="100" cy="100" rx="96" ry="26" transform="rotate(-18 100 100)" fill="none" stroke="#FFC928" strokeWidth="5" />
              <circle cx="100" cy="100" r="56" fill="none" stroke="#fff" strokeWidth="5" />
            </svg>
            <h2 className="text-2xl sm:text-3xl">Talk to us directly</h2>
            <span aria-hidden className="mt-4 block h-1.5 w-12 rounded-full bg-sun" />
            <ul className="relative mt-8 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-h-14 items-center gap-4 rounded-xl bg-white/10 p-3 transition duration-300 ease-out-soft hover:translate-x-1 hover:bg-white/15"
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${c.iconClass}`}>{c.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-white/70">{c.label}</span>
                      <span className="block truncate font-semibold">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="relative mt-8 flex items-center gap-2 text-sm text-white/85">
              <MapPin className="size-4 shrink-0 text-sun" aria-hidden />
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
