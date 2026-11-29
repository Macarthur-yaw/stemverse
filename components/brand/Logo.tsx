import { Mark } from "./Mark";

type LogoProps = {
  /** "light" for light backgrounds (dark "Verse"), "dark" for dark backgrounds and photos (white "Verse"). */
  tone?: "light" | "dark";
  className?: string;
};

/** Horizontal lockup: the mark and the "StemVerse" wordmark, with "Stem" in red. */
export function Logo({ tone = "light", className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="size-8 shrink-0" />
      <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[-0.035em]">
        <span className="text-brand">Stem</span>
        <span className={tone === "dark" ? "text-white" : "text-navy"}>Verse</span>
      </span>
    </span>
  );
}
