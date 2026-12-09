import { cn } from "@/templates/template_1/lib/reveal";
import { around } from "./geometry";

const SCALLOPS = around(40);
const PETALS = around(20);
const DOTS = around(20, 9);

/** Ring from radius 91 down to 64, used when the centre must stay open (e.g. for a map). */
const RING =
  "M0 -91A91 91 0 1 1 0 91A91 91 0 1 1 0 -91ZM0 -64A64 64 0 1 0 0 64A64 64 0 1 0 0 -64Z";

/**
 * A round lace doily: scalloped rim with pierced holes, a ring of lace petals and dotted
 * stitching. Colours come from CSS (`.doily` in globals.css), so it works on paper or on the
 * blue band. The open centre is 64% of the width (`open` leaves it transparent).
 */
export function LaceDoily({ className, open = false }: { className?: string; open?: boolean }) {
  return (
    <svg viewBox="-100 -100 200 200" className={cn("doily", className)} aria-hidden="true" focusable="false">
      {/* Scalloped rim: stroke every bump, then fill the bumps and the body over the inner half. */}
      <g className="doily-stroke" strokeWidth={1.6}>
        {SCALLOPS.map((a) => (
          <circle key={a} cx="0" cy="-91" r="8" transform={`rotate(${a})`} />
        ))}
      </g>
      <g className="doily-fill">
        {SCALLOPS.map((a) => (
          <circle key={a} cx="0" cy="-91" r="8" transform={`rotate(${a})`} />
        ))}
        {open ? <path d={RING} fillRule="evenodd" /> : <circle r="91" />}
      </g>

      <g className="doily-hole">
        {SCALLOPS.map((a) => (
          <circle key={a} cx="0" cy="-92.5" r="2.3" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="84.5" fill="none" className="doily-line" strokeWidth={0.8} strokeDasharray="1.4 2.6" />

      <g className="doily-line" fill="none" strokeWidth={0.8}>
        {PETALS.map((a) => (
          <ellipse key={a} cx="0" cy="-75" rx="3.8" ry="7.4" transform={`rotate(${a})`} />
        ))}
      </g>
      <g className="doily-hole">
        {PETALS.map((a) => (
          <circle key={a} cx="0" cy="-76" r="1.5" transform={`rotate(${a})`} />
        ))}
      </g>
      <g className="doily-dot">
        {DOTS.map((a) => (
          <circle key={a} cx="0" cy="-73" r="0.9" transform={`rotate(${a})`} />
        ))}
      </g>

      <circle r="66.5" fill="none" className="doily-line" strokeWidth={1} />
      <circle r="64" fill="none" className="doily-line" strokeWidth={0.7} strokeDasharray="0.1 2.2" strokeLinecap="round" />
    </svg>
  );
}
