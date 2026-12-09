import type { CSSProperties } from "react";
import { cn } from "@/templates/template_3/lib/reveal";
import { SparkleIcon } from "./icons";

// Fixed positions (no randomness), mostly near the edges so they stay clear of the text.
const STARS = [
  { x: "7%", y: "13%", size: 10, time: 4.2, delay: 0 },
  { x: "89%", y: "9%", size: 8, time: 5.1, delay: 1.3 },
  { x: "93%", y: "37%", size: 12, time: 3.8, delay: 0.6 },
  { x: "4%", y: "51%", size: 9, time: 4.6, delay: 2.1 },
  { x: "86%", y: "65%", size: 10, time: 5.4, delay: 0.9 },
  { x: "11%", y: "81%", size: 12, time: 4, delay: 1.7 },
  { x: "56%", y: "95%", size: 8, time: 4.8, delay: 2.6 },
  { x: "44%", y: "3%", size: 7, time: 5.6, delay: 3 },
];

/** Small four-point stars that slowly twinkle. Fills its positioned parent; colour comes from `className`. */
export function Sparkles({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {STARS.map((star) => (
        <SparkleIcon
          key={`${star.x}-${star.y}`}
          className="twinkle"
          style={
            {
              "--x": star.x,
              "--y": star.y,
              "--s": `${star.size}px`,
              "--t": `${star.time}s`,
              "--delay": `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
