import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "blue" | "navy" | "outline" | "outline-light" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  // Yellow call to action: always navy text on yellow (contrast rule from the brief).
  primary: "bg-sun text-navy shadow-[0_6px_18px_-6px_rgb(255_201_40/0.7)] hover:bg-sun-dark",
  blue: "bg-brand text-white shadow-[0_6px_18px_-6px_rgb(23_71_230/0.6)] hover:bg-brand-dark",
  navy: "bg-navy text-white hover:bg-navy-soft",
  outline: "border border-line bg-white text-navy hover:border-brand hover:text-brand",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  ghost: "text-navy hover:bg-brand-tint hover:text-brand",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-300 ease-out-soft will-change-transform hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${sizes[size]} ${extra}`;
}

/** Every button on this one-page site is a link (to a section, WhatsApp, email or phone). */
export function ButtonLink({ variant = "primary", size = "md", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  );
}
