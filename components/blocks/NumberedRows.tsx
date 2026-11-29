import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";

type Row = {
  kicker: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  secondary?: { label: string; href: string };
  image: string;
  imageAlt: string;
};

/**
 * Alternating image/text rows, each under a numbered rule ("01  ONLINE").
 * Used for the three programmes on the home page.
 */
export function NumberedRows({ rows }: { rows: Row[] }) {
  return (
    <div className="grid gap-16 sm:gap-20">
      {rows.map((row, i) => {
        const flip = i % 2 === 1;
        return (
          <div key={row.title}>
            <Reveal className="flex items-center gap-3 border-b border-line pb-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
              <span className="font-display text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {row.kicker}
            </Reveal>
            <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-14">
              <Reveal className={flip ? "md:order-2" : ""}>
                <h3 className="text-3xl leading-[1.08] sm:text-[2.5rem]">{row.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-body">{row.text}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link href={row.href} className={buttonClasses("outline", "md")}>
                    {row.cta}
                  </Link>
                  {row.secondary && (
                    <Link href={row.secondary.href} className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-brand">
                      {row.secondary.label}
                      <ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  )}
                </div>
              </Reveal>
              <Reveal delay={100} className={flip ? "md:order-1" : ""}>
                <PhotoSlot src={row.image} alt={row.imageAlt} aspect="4 / 3" className="rounded-none" />
              </Reveal>
            </div>
          </div>
        );
      })}
    </div>
  );
}
