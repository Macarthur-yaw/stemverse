import Link from "next/link";
import { buttonClasses, type ButtonVariant } from "@/components/ui/Button";

type Cta = { label: string; href: string; variant?: ButtonVariant };

/** Row of link buttons. */
export function CtaRow({ ctas, className = "" }: { ctas: Cta[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      {ctas.map((cta) => (
        <Link key={cta.label} href={cta.href} className={buttonClasses(cta.variant ?? "primary", "lg")}>
          {cta.label}
        </Link>
      ))}
    </div>
  );
}
