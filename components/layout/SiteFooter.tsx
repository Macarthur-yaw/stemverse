import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { TikTokIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Container } from "@/components/ui/Container";
import { contact, footer } from "@/content/site";
import { mailtoUrl, whatsappUrl } from "@/lib/links";

export function SiteFooter() {
  const linkClass = "inline-flex min-h-11 items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-sun";
  const headingClass = "text-sm font-bold uppercase tracking-[0.14em] text-sun";

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" className="group inline-flex rounded-lg" aria-label="StemVerse home">
            <Logo tone="dark" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{footer.description}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <MapPin className="size-4 shrink-0 text-sun" aria-hidden />
            {footer.serving}
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className={headingClass}>Services</h2>
          <ul className="mt-3">
            {footer.services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className={headingClass}>Company</h2>
          <ul className="mt-3">
            {footer.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <WhatsAppIcon className="size-4" /> WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className={linkClass}>
                <Phone className="size-4" aria-hidden /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailtoUrl} className={linkClass}>
                <Mail className="size-4" aria-hidden /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.tiktokUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <TikTokIcon className="size-4" /> {contact.tiktokHandle}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-1 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <span>{footer.copyright}</span>
          <span>{footer.serving}</span>
        </Container>
      </div>
    </footer>
  );
}
