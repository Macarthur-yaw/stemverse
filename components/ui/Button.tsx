type Variant = "primary" | "navy" | "outline" | "light" | "outline-light";
type Size = "md" | "lg";

/** Every button has a 1px border (same colour as its fill when solid), so all buttons line up. */
const variants: Record<Variant, string> = {
  /** Crimson button for light backgrounds. */
  primary: "border border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark",
  /** Charcoal button (logo and footer colour) for light backgrounds. */
  navy: "border border-night bg-night text-white hover:border-night-soft hover:bg-night-soft",
  /** Bordered white button for light backgrounds. */
  outline: "border border-navy/25 bg-white text-navy hover:border-navy",
  /** White button with dark text for dark backgrounds and photos. */
  light: "border border-white bg-white text-navy hover:bg-paper",
  /** Bordered see-through button for dark backgrounds and photos. */
  "outline-light": "border border-white/50 bg-white/5 text-white backdrop-blur-sm hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-10 px-4 text-sm",
  lg: "min-h-12 px-5 text-[0.95rem]",
};

export type ButtonVariant = Variant;

/**
 * Classes for a button-style link. Main (solid) buttons get a trailing chevron ›
 * drawn in CSS (see `.btn-chevron` in globals.css); secondary (outline) buttons
 * have no icon. Pass `arrow: false` to drop the chevron, e.g. when the button
 * already starts with its own icon such as WhatsApp.
 */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "", { arrow = true } = {}) {
  const icon = arrow && variant !== "outline" && variant !== "outline-light" ? "btn-chevron" : "";
  return `group inline-flex items-center justify-center gap-2 rounded-none font-medium transition-colors duration-200 ${icon} ${
    variants[variant]
  } ${sizes[size]} ${extra}`;
}
