import { useId } from "react";

/**
 * The StemVerse "A · Orbit" icon, redrawn as SVG from the supplied logo PNG:
 * a blue planet with a white circuit-trace "S", and a yellow orbit that passes
 * behind the planet at the top and in front of it at the bottom.
 */
export function OrbitMark({ className = "", title }: { className?: string; title?: string }) {
  const clipId = useId();
  return (
    <svg
      viewBox="36 80 456 324"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={clipId}>
          {/* Lower half of the orbit, in the orbit's rotated frame. */}
          <rect x="0" y="298" width="600" height="200" transform="rotate(-15.3 262 298)" />
        </clipPath>
      </defs>
      <OrbitShapes clipId={clipId} />
    </svg>
  );
}

/** Shared drawing so the favicon and OG image can reuse the same geometry. */
export function OrbitShapes({ clipId }: { clipId: string }) {
  const orbit = (
    <ellipse
      cx="262"
      cy="298"
      rx="221"
      ry="50"
      transform="rotate(-15.3 262 298)"
      fill="none"
      stroke="#FFC928"
      strokeWidth="19"
    />
  );
  return (
    <>
      {orbit}
      <circle cx="262" cy="244" r="153" fill="#1747E6" />
      <path
        d="M290 172H236L210 198V214L238 242H290L316 268V284L290 310H234"
        fill="none"
        stroke="#fff"
        strokeWidth="22"
        strokeLinejoin="round"
      />
      <circle cx="309" cy="172" r="19" fill="none" stroke="#fff" strokeWidth="14" />
      <circle cx="215" cy="310" r="19" fill="none" stroke="#fff" strokeWidth="14" />
      <g clipPath={`url(#${clipId})`}>{orbit}</g>
      <circle cx="425" cy="288" r="21" fill="#FFC928" />
    </>
  );
}
