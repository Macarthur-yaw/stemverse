import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { OrbitMotif } from "@/components/illustrations/OrbitMotif";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { closingBanner, pilotCta } from "@/content/site";
import { whatsappUrl } from "@/lib/links";

/** Navy call-to-action banner shown above the footer on every page. */
export function ClosingBanner() {
  return (
    <section aria-labelledby="closing-title" className="bg-white pb-16 pt-4 sm:pb-20">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[22px] bg-navy px-6 py-12 sm:px-12 sm:py-14">
          <OrbitMotif className="pointer-events-none absolute -bottom-44 -right-28 w-[460px] opacity-60" planet="#1A2F7A" />
          <div className="relative max-w-xl">
            <h2 id="closing-title" className="text-3xl leading-[1.1] text-white sm:text-4xl">
              {closingBanner.title}
            </h2>
            <p className="mt-3 text-base text-white/75 sm:text-lg">{closingBanner.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={pilotCta.href} className={buttonClasses("primary", "lg")}>
                {pilotCta.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline-light", "lg")}>
                <WhatsAppIcon className="size-5 text-[#25D366]" />
                WhatsApp us
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
