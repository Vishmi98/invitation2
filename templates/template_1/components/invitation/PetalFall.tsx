import type { CSSProperties } from "react";
import { FloretShape } from "@/templates/template_1/components/ornaments/Floret";

const COLORS = ["#7a96b0", "#a9c0d4", "#5a7a94", "#a9add2", "#c3d4e4"];

// Positions, sizes and timings come from the petal's index, not Math.random, so the page can be
// prerendered. Negative delays start each petal part-way down the screen.
const PETALS = Array.from({ length: 14 }, (_, i) => ({
  "--x": `${(i * 37 + 11) % 100}%`,
  "--s": `${9 + ((i * 5) % 8)}px`,
  "--t": `${14 + ((i * 7) % 9)}s`,
  "--delay": `${-Math.round(((i * 2.9) % 20) * 10) / 10}s`,
  "--r": `${(i * 41) % 360}deg`,
  "--drift": `${(i % 2 ? 1 : -1) * (24 + ((i * 13) % 50))}px`,
  "--c": COLORS[i % COLORS.length],
}));

/** Hydrangea florets drifting down the screen. Pure CSS; hidden when reduced motion is preferred. */
export function PetalFall() {
  return (
    <div className="petal-layer" aria-hidden="true">
      {PETALS.map((style, i) => (
        <span key={i} className="petal" style={style as CSSProperties}>
          <svg viewBox="0 0 24 24" focusable="false">
            <FloretShape />
          </svg>
        </span>
      ))}
    </div>
  );
}
