/**
 * A pillar candle on a gold dish, drawn in SVG. The flame, its glow and the "tap here" ring are
 * shown and animated by the cover's phase (see .candle-* in globals.css).
 */
export function Candle() {
  return (
    <svg viewBox="0 0 120 240" className="block w-full overflow-visible" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="candle-glow">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#f6c86f" stopOpacity="0.32" />
          <stop offset="1" stopColor="#f6c86f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="candle-wax" x1="0" x2="1">
          <stop offset="0" stopColor="#d6ccb4" />
          <stop offset="0.32" stopColor="#f5efe0" />
          <stop offset="0.52" stopColor="#fffcf3" />
          <stop offset="0.78" stopColor="#ebe2cf" />
          <stop offset="1" stopColor="#c4b99f" />
        </linearGradient>
        <linearGradient id="candle-dish" x1="0" x2="1">
          <stop offset="0" stopColor="#8f6f3c" />
          <stop offset="0.35" stopColor="#e2c58c" />
          <stop offset="0.6" stopColor="#b9945a" />
          <stop offset="1" stopColor="#7a5c30" />
        </linearGradient>
        <radialGradient id="candle-flame" cx="0.5" cy="0.78" r="0.7">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.35" stopColor="#ffe3a1" />
          <stop offset="0.72" stopColor="#f6a947" />
          <stop offset="1" stopColor="#e2742c" />
        </radialGradient>
      </defs>

      <circle className="candle-glow" cx="60" cy="66" r="62" fill="url(#candle-glow)" />

      {/* Dish */}
      <ellipse cx="60" cy="226" rx="54" ry="10" fill="url(#candle-dish)" />
      <ellipse cx="60" cy="221.5" rx="46" ry="6.5" fill="#d9bd85" />

      {/* Wax body, a soft top and a few drips */}
      <path d="M33 101V215.5Q60 225 87 215.5V101z" fill="url(#candle-wax)" />
      <ellipse cx="60" cy="101" rx="27" ry="6" fill="#fffaf0" stroke="#e4dac4" strokeWidth="0.8" />
      <path d="M38 103q-1.5 11 .5 17.5q2 3.5 3.2-.8q.8-7 1.3-15.7z" fill="#fbf5e8" />
      <path d="M71 105q-.8 7 .7 11q1.6 2.6 2.6-.4q.6-5 .9-10.4z" fill="#fbf5e8" />

      {/* Wick */}
      <path d="M60 100q1.6-5.5-.6-11.5" fill="none" stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" />

      <g className="candle-flame">
        <path d="M60 38C70 55 74 71 60 89C46 71 50 55 60 38z" fill="url(#candle-flame)" />
        <path d="M60 62C64 69 65 77 60 86C55 77 56 69 60 62z" fill="#fffdf7" opacity="0.9" />
        <ellipse cx="60" cy="87" rx="3.2" ry="2.2" fill="#7fa3c8" opacity="0.55" />
      </g>

      <circle className="candle-hint" cx="60" cy="82" r="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
