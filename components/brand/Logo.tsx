import { OrbitMark } from "./OrbitMark";

type LogoProps = {
  /** "light" for light backgrounds (navy "Stem"), "dark" for navy backgrounds (white "Stem"). */
  tone?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
};

/** Horizontal lockup: orbit icon + "StemVerse" wordmark + "ROBOTICS · CODING · AI". */
export function Logo({ tone = "light", showTagline = true, className = "" }: LogoProps) {
  const dark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <OrbitMark className="h-10 w-auto shrink-0 transition-transform duration-500 ease-out-soft group-hover:rotate-[-8deg]" />
      <span className="flex flex-col leading-none">
        <span
          className="text-[1.45rem] font-black tracking-[-0.04em]"
          style={{ fontVariationSettings: '"opsz" 32' }}
        >
          <span className={dark ? "text-white" : "text-navy"}>Stem</span>
          <span className={dark ? "text-[#7C9BFF]" : "text-brand"}>Verse</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[0.5rem] font-semibold tracking-[0.28em] ${dark ? "text-white/60" : "text-muted"}`}
          >
            ROBOTICS · CODING · AI
          </span>
        )}
      </span>
    </span>
  );
}
