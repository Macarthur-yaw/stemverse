import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { TikTokIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { contact, ctaBanner, footer } from "@/content/site";
import { mailtoUrl, whatsappUrl } from "@/lib/links";

const socials = [
  { label: "WhatsApp", href: whatsappUrl(), icon: <WhatsAppIcon className="size-4" />, external: true },
  { label: "TikTok", href: contact.tiktokUrl, icon: <TikTokIcon className="size-4" />, external: true },
  { label: "Phone", href: contact.phoneHref, icon: <Phone className="size-4" aria-hidden /> },
  { label: "Email", href: mailtoUrl, icon: <Mail className="size-4" aria-hidden /> },
];

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <Container className="grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            {footer.headlineStart}
            <br />
            <span className="text-sun">{footer.headlineHighlight}</span>
          </p>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/60">{footer.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/what-we-teach" className={buttonClasses("light", "md")}>
              See what we teach
            </Link>
            <Link href={ctaBanner.secondary.href} className={buttonClasses("outline-light", "md")}>
              Contact us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sun">{col.title}</h2>
              <ul className="mt-4">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-9 items-center text-sm text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <Container>
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="group rounded-none" aria-label="StemVerse home">
            <Logo tone="dark" />
          </Link>
          <ul className="flex gap-2" aria-label="Contact and social">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex size-9 items-center justify-center rounded-none border border-white/10 text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>{footer.copyright}</span>
        </div>
      </Container>
    </footer>
  );
}
