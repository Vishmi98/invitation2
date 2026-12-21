/**
 * Hand-crafted burgundy line-art and vintage filigree SVG ornaments
 * echoing the engraved editorial aesthetic of the Crimson Lace invitation.
 */

export function RingsIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 72"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Left diamond ring */}
      <circle cx="40" cy="40" r="19" strokeWidth="1.6" />
      <circle cx="40" cy="40" r="16.2" strokeWidth="0.9" strokeOpacity="0.65" />
      {/* Diamond setting */}
      <path d="M51 23l4-6h6l4 6-7 7-7-7Z" fill="#f5f1ea" strokeWidth="1.4" />
      <path d="M51 23h14M55 17l3 6-1 7M61 17l-3 6 1 7" strokeWidth="0.85" />
      {/* Sparkle rays */}
      <path d="M58 10v3M47 13l2 2M69 13l-2 2M71 21h-2.5" strokeWidth="0.9" strokeOpacity="0.7" />

      {/* Right interlocking band */}
      <circle cx="67" cy="44" r="18" strokeWidth="1.6" />
      <circle cx="67" cy="44" r="15.2" strokeWidth="0.9" strokeOpacity="0.65" />
      {/* Subtle overlap highlight to weave rings */}
      <path d="M54 30a18 18 0 0 1 9-3.5" stroke="#f5f1ea" strokeWidth="3.8" />
      <path d="M54 30a18 18 0 0 1 9-3.5" strokeWidth="1.6" />
      {/* Small gem on right band */}
      <path d="M81 29l2.5-3.5h4L90 29l-4.5 4.2L81 29Z" fill="#f5f1ea" strokeWidth="1.2" />
    </svg>
  );
}

export function CandelabraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 96"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Flames */}
      <path d="M44 8c-3.2 4.5-3.2 8.5 0 10.5 3.2-2 3.2-6 0-10.5Z" fill="#c8a86b" fillOpacity="0.45" strokeWidth="1.2" />
      <path d="M22 18c-2.6 3.8-2.6 7 0 8.5 2.6-1.5 2.6-4.7 0-8.5Z" fill="#c8a86b" fillOpacity="0.45" strokeWidth="1.15" />
      <path d="M66 18c-2.6 3.8-2.6 7 0 8.5 2.6-1.5 2.6-4.7 0-8.5Z" fill="#c8a86b" fillOpacity="0.45" strokeWidth="1.15" />
      {/* Candles */}
      <rect x="40.5" y="19" width="7" height="24" rx="1" strokeWidth="1.4" />
      <rect x="19" y="27" width="6" height="19" rx="1" strokeWidth="1.35" />
      <rect x="63" y="27" width="6" height="19" rx="1" strokeWidth="1.35" />
      {/* Wax drips */}
      <path d="M42 22v6M45.5 24v4M21 30v4M65 30v5" strokeWidth="0.9" strokeOpacity="0.65" />
      {/* Bobeche cups */}
      <path d="M35 43h18l-2 4H37l-2-4Z" fill="currentColor" fillOpacity="0.1" strokeWidth="1.4" />
      <path d="M14 46h16l-2 3.5H16L14 46Z" fill="currentColor" fillOpacity="0.1" strokeWidth="1.3" />
      <path d="M58 46h16l-2 3.5H60L58 46Z" fill="currentColor" fillOpacity="0.1" strokeWidth="1.3" />
      {/* Scrolling arms */}
      <path d="M22 49.5c0 12 12 16 22 10 10 6 22 2 22-10" strokeWidth="1.5" />
      <path d="M25 53c3 6 9 8 15 5M63 53c-3 6-9 8-15 5" strokeWidth="1" strokeOpacity="0.6" />
      {/* Central stem */}
      <path d="M44 47v31" strokeWidth="2.2" />
      <circle cx="44" cy="54" r="3.2" fill="#f5f1ea" strokeWidth="1.3" />
      <path d="M38 66h12l-2 4h-8l-2-4Z" strokeWidth="1.2" />
      {/* Ornamental base */}
      <path d="M28 84c4-6 10-8 16-8s12 2 16 8H28Z" fill="currentColor" fillOpacity="0.12" strokeWidth="1.5" />
      <path d="M24 88h40" strokeWidth="1.7" />
      <path d="M32 84h24" strokeWidth="0.9" strokeOpacity="0.65" />
    </svg>
  );
}

export function WineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 96"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Bottle */}
      <path
        d="M27 12h10v19c0 5 7 9 7 17v36a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V48c0-8 7-12 7-17V12Z"
        fill="currentColor"
        fillOpacity="0.9"
        strokeWidth="1.4"
      />
      {/* Bottle foil & highlight */}
      <path d="M26.5 19h11" stroke="#f5f1ea" strokeWidth="1" strokeOpacity="0.7" />
      <rect x="24" y="54" width="16" height="19" rx="1" fill="#f5f1ea" stroke="currentColor" strokeWidth="1" />
      <path d="M27 60h10M28 64h8M27 68h10" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.7" />
      <path d="M24 44c0-3 2-6 5-8" stroke="#f5f1ea" strokeWidth="1.1" strokeOpacity="0.45" />

      {/* Wine glass */}
      <path
        d="M55 34h17c1 10-1 22-8.5 22S54 44 55 34Z"
        strokeWidth="1.5"
      />
      {/* Liquid fill inside glass */}
      <path
        d="M55.6 44h15.8c-.4 6.5-2.6 11-7.9 11s-7.5-4.5-7.9-11Z"
        fill="currentColor"
        fillOpacity="0.86"
        strokeWidth="0.8"
      />
      <path d="M58 47.5c1 2.2 2.4 3.5 3.6 3.8" stroke="#f5f1ea" strokeWidth="0.9" strokeOpacity="0.55" />
      {/* Stem & base */}
      <path d="M63.5 56v27M54 86c3-2.5 16-2.5 19 0H54Z" strokeWidth="1.5" />
      <path d="M59 83.5h9" strokeWidth="0.9" strokeOpacity="0.6" />
    </svg>
  );
}

export function CakeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Top floral topper */}
      <circle cx="48" cy="14" r="3.2" fill="currentColor" fillOpacity="0.2" strokeWidth="1.2" />
      <circle cx="42" cy="17" r="2.4" fill="currentColor" fillOpacity="0.16" strokeWidth="1.1" />
      <circle cx="54" cy="17" r="2.4" fill="currentColor" fillOpacity="0.16" strokeWidth="1.1" />
      <path d="M38 19l-3-2M58 19l3-2" strokeWidth="1" />

      {/* Top tier */}
      <rect x="37" y="21" width="22" height="15" rx="1.5" strokeWidth="1.4" />
      <path d="M37 25c3.5 4 7 4 11 0 4 4 7.5 4 11 0" strokeWidth="1" strokeOpacity="0.75" />
      <path d="M40 31.5h16" strokeWidth="0.85" strokeDasharray="1.5 2" />

      {/* Middle tier */}
      <rect x="29" y="36" width="38" height="19" rx="1.5" strokeWidth="1.5" />
      <path d="M29 41c4.5 5 9 5 13 0 4 5 8 5 12 0 4 5 8.5 5 13 0" strokeWidth="1.05" strokeOpacity="0.78" />
      <circle cx="36" cy="49" r="1.4" fill="currentColor" />
      <circle cx="48" cy="49" r="1.4" fill="currentColor" />
      <circle cx="60" cy="49" r="1.4" fill="currentColor" />
      {/* Tiny floral garland on corner */}
      <circle cx="31" cy="36" r="2.6" fill="#f5f1ea" strokeWidth="1.1" />
      <circle cx="65" cy="55" r="2.8" fill="#f5f1ea" strokeWidth="1.1" />

      {/* Bottom tier */}
      <rect x="20" y="55" width="56" height="23" rx="1.5" strokeWidth="1.5" />
      <path d="M20 61c5 5 9 5 14 0s9 5 14 0 9 5 14 0 9 5 14 0" strokeWidth="1.1" />
      <path d="M20 71c5 3 9 3 14 0s9 3 14 0 9 3 14 0 9 3 14 0" strokeWidth="0.9" strokeOpacity="0.65" />

      {/* Pedestal cake stand */}
      <path d="M14 78h68c-2 4-5 5-10 5H24c-5 0-8-1-10-5Z" fill="currentColor" fillOpacity="0.1" strokeWidth="1.5" />
      <path d="M40 83l-4 7h24l-4-7" strokeWidth="1.4" />
      <path d="M31 90h34" strokeWidth="1.7" />
    </svg>
  );
}

export function DanceIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 96"
      className={className}
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Subtle vintage romantic couple dancing */}
      {/* Groom head */}
      <circle cx="38" cy="18" r="5.2" />
      {/* Bride head */}
      <circle cx="49" cy="21" r="4.8" fill="none" strokeWidth="1.5" />
      <path d="M46 18c2-2 6-1.5 7 1.5s-1 4-2 5c2.5 2 5 4 6 8" fill="none" strokeWidth="1.3" />
      {/* Groom torso & suit */}
      <path d="M33 24c4-1 9-1 11 2l2 22-4 3-1 33h-5l-1-24-4 24h-5l2-34-2-18c0-4 3-8 7-8Z" />
      {/* Groom raised arm holding bride */}
      <path d="M33 27l-9 7 4 5" fill="none" strokeWidth="2.8" />
      {/* Bride bodice & flowing gown */}
      <path
        d="M44 27c4 0 7 2 8 6l-1 13c7 9 13 21 15 36-7 3-19 4-27 1 2-15 4-26 5-37V27Z"
        fill="none"
        strokeWidth="1.5"
      />
      {/* Delicate hatching lines on skirt */}
      <path
        d="M46 48c4 10 8 21 10 33M43 52c1 10 2 20 1 30M50 51c4 9 9 20 12 31M40 77c8 2 18 2 25-1"
        fill="none"
        strokeWidth="0.95"
        strokeOpacity="0.6"
      />
      {/* Bride hand on groom shoulder / raised arm */}
      <path d="M44 30c-3-2-5-2-7 0M51 31c-2 4-5 6-8 6" fill="none" strokeWidth="1.4" />
      {/* Tiny sparkle notes around couple */}
      <path d="M22 22l1.2-2.5 1.2 2.5-2.5-1.2 2.5 1.2" fill="none" strokeWidth="0.8" strokeOpacity="0.55" />
      <circle cx="66" cy="30" r="1.2" fillOpacity="0.5" stroke="none" />
      <circle cx="24" cy="48" r="1.1" fillOpacity="0.5" stroke="none" />
    </svg>
  );
}

export function RibbonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 84"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Left bow loop */}
      <path
        d="M45 27C36 12 18 11 16 23c-2 11 14 14 29 7"
        fill="currentColor"
        fillOpacity="0.14"
        strokeWidth="1.5"
      />
      <path d="M22 22c5 0 11 2 19 6M21 26c6 2 13 2 21 2" strokeWidth="0.9" strokeOpacity="0.7" />
      {/* Right bow loop */}
      <path
        d="M47 27C56 12 74 11 76 23c2 11-14 14-29 7"
        fill="currentColor"
        fillOpacity="0.14"
        strokeWidth="1.5"
      />
      <path d="M70 22c-5 0-11 2-19 6M71 26c-6 2-13 2-21 2" strokeWidth="0.9" strokeOpacity="0.7" />
      {/* Flowing tails */}
      <path
        d="M42 32c-4 14-12 29-17 44l7-4 5 6c3-14 7-28 9-44"
        fill="currentColor"
        fillOpacity="0.12"
        strokeWidth="1.45"
      />
      <path d="M41 39c-3 12-7 22-11 31" strokeWidth="0.85" strokeOpacity="0.6" />
      <path
        d="M50 32c4 14 11 28 16 44l-6-4-5 6c-3-14-6-28-8-44"
        fill="currentColor"
        fillOpacity="0.12"
        strokeWidth="1.45"
      />
      <path d="M51 39c3 12 7 22 10 31" strokeWidth="0.85" strokeOpacity="0.6" />
      {/* Center knot */}
      <rect x="41.5" y="23" width="9" height="10" rx="3" fill="currentColor" fillOpacity="0.82" strokeWidth="1.3" />
      <path d="M43 26.5h6M43 29.5h6" stroke="#f5f1ea" strokeWidth="0.8" strokeOpacity="0.65" />
    </svg>
  );
}

export function CrestIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Central crown / fleur ornament */}
      <path
        d="M60 6c3 5 6 7 11 6-1 6-3 10-6 13H55c-3-3-5-7-6-13 5 1 8-1 11-6Z"
        fill="currentColor"
        fillOpacity="0.16"
        strokeWidth="1.35"
      />
      <circle cx="60" cy="4" r="1.8" fill="currentColor" />
      {/* Symmetrical baroque scrolls */}
      <path d="M49 25c-9 0-16-8-26-5-7 2-9 9-4 13 4 3 10 1 11-4" strokeWidth="1.3" />
      <path d="M71 25c9 0 16-8 26-5 7 2 9 9 4 13-4 3-10 1-11-4" strokeWidth="1.3" />
      <path d="M52 29c-10 6-24 10-40 6M68 29c10 6 24 10 40 6" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M36 40c14-3 34-3 48 0" strokeWidth="0.9" strokeOpacity="0.55" />
      <circle cx="60" cy="36" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function CalendarRing({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M25 4C12 3 4 11 4.5 21 5 31 14 37 25 36c10-1 16-9 15-19C39 8 31 3 19 6" />
    </svg>
  );
}

export function TimelineIcon({
  icon,
  className,
}: {
  icon: "candelabra" | "wine" | "cake" | "dance" | "ribbon";
  className?: string;
}) {
  switch (icon) {
    case "candelabra":
      return <CandelabraIcon className={className} />;
    case "wine":
      return <WineIcon className={className} />;
    case "cake":
      return <CakeIcon className={className} />;
    case "dance":
      return <DanceIcon className={className} />;
    case "ribbon":
      return <RibbonIcon className={className} />;
  }
}

export function ScallopedLaceDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 28"
      className={className}
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M0 0h420v6c-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0-12 16-24 16-35 0V0Z" />
    </svg>
  );
}
