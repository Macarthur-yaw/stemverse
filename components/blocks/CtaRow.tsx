import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

type Cta = { label: string; href: string; variant?: "primary" | "outline" | "blue" | "navy" | "outline-light" };

/** Row of internal link buttons. The first one gets an arrow. */
export function CtaRow({ ctas, className = "" }: { ctas: Cta[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      {ctas.map((cta, i) => (
        <Link key={cta.label} href={cta.href} className={buttonClasses(cta.variant ?? "primary", "lg")}>
          {cta.label}
          {i === 0 && (
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          )}
        </Link>
      ))}
    </div>
  );
}
