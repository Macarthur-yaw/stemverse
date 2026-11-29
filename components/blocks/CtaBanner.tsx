import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ctaBanner } from "@/content/site";

/** Crimson call-to-action panel shown above the footer on every page. */
export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="bg-paper py-16 sm:py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-none bg-brand-deep px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Fine grid texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div className="relative mx-auto max-w-xl">
            <h2 id="cta-title" className="text-3xl leading-[1.08] text-white sm:text-5xl">
              {ctaBanner.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">{ctaBanner.text}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={ctaBanner.primary.href} className={buttonClasses("light", "lg")}>
                {ctaBanner.primary.label}
              </Link>
              <Link href={ctaBanner.secondary.href} className={buttonClasses("outline-light", "lg")}>
                {ctaBanner.secondary.label}
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
