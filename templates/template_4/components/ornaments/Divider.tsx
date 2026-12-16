import { cn } from "@/templates/template_4/lib/reveal";
import { quatrefoilPath } from "./geometry";

const CENTRE = quatrefoilPath(80, 10, 11);
const SMALL = quatrefoilPath(0, 0, 5);
/** A small leaf, pointing right from its base at the origin. */
const LEAF = "M0 0C2.5 -3 7 -3.2 10 0C7 3.2 2.5 3 0 0Z";

/** Hairline, a sprig of leaves, a quatrefoil, leaves, hairline. Drawn in currentColor. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 20" className={cn("block h-5 w-40", className)} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M2 10H55M105 10H158" strokeWidth="0.8" />
        <path d={CENTRE} strokeWidth="1" />
      </g>
      <g fill="currentColor" opacity="0.85">
        <path d={LEAF} transform="translate(58 10) rotate(-24)" />
        <path d={LEAF} transform="translate(58 10) rotate(24)" />
        <path d={LEAF} transform="translate(102 10) rotate(204)" />
        <path d={LEAF} transform="translate(102 10) rotate(156)" />
        <path d={SMALL} transform="translate(4 10)" />
        <path d={SMALL} transform="translate(156 10)" />
      </g>
    </svg>
  );
}

/** Just the quatrefoil, for markers and eyebrows. */
export function Quatrefoil({ className, filled = false }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="-10 -10 20 20" className={className} aria-hidden="true" focusable="false">
      <path
        d={quatrefoilPath(0, 0, 10.5)}
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
