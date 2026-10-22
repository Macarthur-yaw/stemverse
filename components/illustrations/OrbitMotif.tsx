import { useId } from "react";

/**
 * Large decorative orbit (planet + yellow ring) from the logo, used as a background
 * motif in the hero and Demo Day sections. A small moon travels along the ring,
 * passing behind the planet at the top and in front of it at the bottom.
 */
export function OrbitMotif({
  className = "",
  planet = "#1747E6",
  ring = "#FFC928",
}: {
  className?: string;
  planet?: string;
  ring?: string;
}) {
  const clipId = useId();
  const ringPath = "M40 300a260 70 0 1 0 520 0a260 70 0 1 0 -520 0";
  const ringAndMoon = (
    <>
      <path d={ringPath} fill="none" stroke={ring} strokeWidth="14" />
      <circle r="16" fill={ring}>
        <animateMotion dur="18s" repeatCount="indefinite" path={ringPath} />
      </circle>
    </>
  );

  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="300" width="600" height="300" />
        </clipPath>
      </defs>
      <g transform="rotate(-18 300 300)">{ringAndMoon}</g>
      <circle cx="300" cy="300" r="170" fill={planet} />
      <g transform="rotate(-18 300 300)">
        <g clipPath={`url(#${clipId})`}>{ringAndMoon}</g>
      </g>
    </svg>
  );
}
