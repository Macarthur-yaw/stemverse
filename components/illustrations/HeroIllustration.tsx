import type { CSSProperties } from "react";

// Spinning/pulsing SVG parts rotate around their own centre.
const selfCentre: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/**
 * Hero illustration: a classroom table with a laptop running block code, an Arduino,
 * a breadboard with a blinking LED, a distance sensor and a motor-driven wheel,
 * under hand-lettered "STEM". Flat shapes with navy outlines, in the brand colours.
 */
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 470" className={className} aria-hidden>
      {/* Soft backdrop */}
      <path
        d="M70 300C40 200 110 92 230 80c120-12 160 40 240 70 70 26 80 140 40 210-46 80-170 92-270 80C130 432 92 372 70 300Z"
        fill="#E9EFFE"
      />

      {/* Hand-lettered STEM */}
      <g fontWeight="900" fontSize="80" stroke="#0E1A3A" strokeWidth="3" paintOrder="stroke" strokeLinejoin="round">
        <text x="262" y="112" fill="#1747E6" transform="rotate(-8 290 85)">S</text>
        <text x="332" y="100" fill="#FFC928" transform="rotate(5 357 72)">T</text>
        <text x="398" y="110" fill="#0E1A3A" transform="rotate(-4 425 82)">E</text>
        <text x="458" y="100" fill="#1747E6" transform="rotate(7 495 72)">M</text>
      </g>
      <path
        d="M272 134c50 10 130 14 266-6"
        fill="none"
        stroke="#FFC928"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <text x="330" y="166" fontSize="22" fontWeight="700" fontStyle="italic" fill="#1747E6" transform="rotate(-3 400 170)">
        build it yourself!
      </text>

      {/* Little orbit planet */}
      <g className="animate-float" style={{ animationDelay: "-2s" }}>
        <ellipse cx="128" cy="128" rx="44" ry="11" transform="rotate(-15 128 128)" fill="none" stroke="#FFC928" strokeWidth="5" />
        <circle cx="128" cy="120" r="26" fill="#1747E6" />
        <path d="M128 128a26 11 0 0 0 42-12" transform="rotate(-15 128 128)" fill="none" stroke="#FFC928" strokeWidth="5" />
        <circle cx="168" cy="111" r="5" fill="#FFC928" />
      </g>

      {/* Gear */}
      <g transform="translate(54 292)">
        <g className="animate-spin-slow" style={selfCentre}>
          <path
            d="M-6-34h12l2 9 7 3 8-5 8 8-5 8 3 7 9 2v12l-9 2-3 7 5 8-8 8-8-5-7 3-2 9H-6l-2-9-7-3-8 5-8-8 5-8-3-7-9-2V-6l9-2 3-7-5-8 8-8 8 5 7-3Z"
            fill="#FFC928"
            stroke="#0E1A3A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle r="10" fill="#fff" stroke="#0E1A3A" strokeWidth="3" />
        </g>
      </g>

      {/* Table */}
      <rect x="40" y="356" width="490" height="22" rx="8" fill="#FFC928" stroke="#0E1A3A" strokeWidth="3" />
      <rect x="70" y="378" width="18" height="78" rx="4" fill="#0E1A3A" />
      <rect x="482" y="378" width="18" height="78" rx="4" fill="#0E1A3A" />

      {/* Laptop with block code */}
      <g>
        <path d="M86 352h170l14 6H72Z" fill="#0E1A3A" />
        <rect x="98" y="234" width="146" height="118" rx="10" fill="#0E1A3A" />
        <rect x="106" y="242" width="130" height="102" rx="5" fill="#fff" />
        <path d="M116 254h52a5 5 0 0 1 5 5v9h-57Z" fill="#FFC928" />
        <rect x="124" y="272" width="70" height="13" rx="3" fill="#1747E6" />
        <rect x="124" y="289" width="54" height="13" rx="3" fill="#7C9BFF" />
        <rect x="132" y="306" width="62" height="13" rx="3" fill="#1747E6" />
        <rect x="124" y="323" width="44" height="13" rx="3" fill="#FFC928" />
        <circle cx="216" cy="262" r="6" fill="#E9EFFE" />
      </g>

      {/* USB cable laptop → Arduino */}
      <path d="M244 330c30 0 26 16 50 16" fill="none" stroke="#0E1A3A" strokeWidth="5" strokeLinecap="round" />

      {/* Arduino board */}
      <g>
        <rect x="290" y="296" width="96" height="60" rx="6" fill="#1747E6" stroke="#0E1A3A" strokeWidth="3" />
        <rect x="284" y="334" width="14" height="14" rx="2" fill="#C9D3EA" stroke="#0E1A3A" strokeWidth="2" />
        <rect x="324" y="318" width="34" height="14" rx="2" fill="#0E1A3A" />
        <g fill="#fff">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={306 + i * 9} y="301" width="5" height="6" rx="1" />
          ))}
        </g>
        <circle cx="372" cy="342" r="3.5" fill="#FFC928" className="animate-blink" />
      </g>

      {/* Jumper wires */}
      <path d="M318 300c0-34 60-40 92-20" fill="none" stroke="#FFC928" strokeWidth="5" strokeLinecap="round" />
      <path d="M336 300c4-24 64-28 86-8" fill="none" stroke="#0E1A3A" strokeWidth="5" strokeLinecap="round" />
      <path d="M354 300c10-18 50-16 80 8" fill="none" stroke="#7C9BFF" strokeWidth="5" strokeLinecap="round" />

      {/* Breadboard + LED */}
      <g>
        <rect x="400" y="282" width="110" height="74" rx="6" fill="#fff" stroke="#0E1A3A" strokeWidth="3" />
        <g fill="#C9D3EA">
          {Array.from({ length: 4 }).flatMap((_, r) =>
            Array.from({ length: 9 }).map((__, c) => (
              <circle key={`${r}-${c}`} cx={412 + c * 11} cy={300 + r * 13} r="2" />
            )),
          )}
        </g>
        <circle cx="478" cy="262" r="22" fill="#FFC928" opacity="0.35" className="animate-ping-soft" style={selfCentre} />
        <path d="M466 270v-14a12 12 0 0 1 24 0v14Z" fill="#FFC928" stroke="#0E1A3A" strokeWidth="3" />
        <path d="M472 270v14M484 270v14" stroke="#0E1A3A" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Distance sensor with waves */}
      <g>
        <rect x="140" y="196" width="60" height="30" rx="5" fill="#1747E6" stroke="#0E1A3A" strokeWidth="3" />
        <circle cx="157" cy="211" r="9" fill="#E9EFFE" stroke="#0E1A3A" strokeWidth="2.5" />
        <circle cx="183" cy="211" r="9" fill="#E9EFFE" stroke="#0E1A3A" strokeWidth="2.5" />
        <g fill="none" stroke="#1747E6" strokeWidth="3" strokeLinecap="round">
          <path d="M210 196a20 20 0 0 1 0 30" className="animate-blink" />
          <path d="M222 188a32 32 0 0 1 0 46" className="animate-blink" style={{ animationDelay: "0.4s" }} />
          <path d="M234 180a44 44 0 0 1 0 62" className="animate-blink" style={{ animationDelay: "0.8s" }} />
        </g>
      </g>

      {/* Motor + wheel */}
      <g>
        <rect x="414" y="200" width="46" height="34" rx="6" fill="#FFC928" stroke="#0E1A3A" strokeWidth="3" />
        <rect x="460" y="212" width="10" height="10" fill="#0E1A3A" />
        <g transform="translate(494 217)">
          <g className="animate-spin-slow" style={{ ...selfCentre, animationDuration: "5s" }}>
            <circle r="26" fill="#0E1A3A" />
            <circle r="15" fill="#FFC928" />
            <path d="M0-15V15M-15 0H15M-10.6-10.6l21.2 21.2M10.6-10.6l-21.2 21.2" stroke="#0E1A3A" strokeWidth="3" />
            <circle r="4" fill="#0E1A3A" />
          </g>
        </g>
        <path d="M430 234c-6 24-20 34-24 56" fill="none" stroke="#1747E6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
