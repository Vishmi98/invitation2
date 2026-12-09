import { invitation } from "@/templates/template_3/content/invitation";
import { laurelLeaves, waxEdgePath } from "./geometry";

const EDGE = waxEdgePath(60, 60, 50);
const LEAVES = laurelLeaves(60, 60, 31.5);

/**
 * A silver wax seal pressed with the couple's monogram inside a laurel ring.
 * `id` keeps the gradient ids unique when more than one seal is on the page.
 */
export function SilverSeal({ id = "seal", className }: { id?: string; className?: string }) {
  const [first, second] = invitation.couple.monogram;
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-wax`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbfcfd" />
          <stop offset=".3" stopColor="#d7dce1" />
          <stop offset=".56" stopColor="#a4acb6" />
          <stop offset=".78" stopColor="#e2e6ea" />
          <stop offset="1" stopColor="#808994" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#78818c" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={`${id}-rim-in`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#78818c" />
        </linearGradient>
        <radialGradient id={`${id}-disc`} cx=".38" cy=".34" r=".78">
          <stop offset="0" stopColor="#f4f6f8" />
          <stop offset=".55" stopColor="#c8ced5" />
          <stop offset="1" stopColor="#929ba6" />
        </radialGradient>
        <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f6872" />
          <stop offset="1" stopColor="#363c43" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Poured wax */}
      <path d={EDGE} fill={ref("wax")} />
      <path d={EDGE} fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth=".9" />

      {/* Pressed disc: dark-to-light rim reads as a recess */}
      <circle cx="60" cy="60" r="40.5" fill="none" stroke={ref("rim")} strokeWidth="3.5" />
      <circle cx="60" cy="60" r="38.5" fill={ref("disc")} />
      <circle cx="60" cy="60" r="38.5" fill="none" stroke={ref("rim-in")} strokeWidth=".8" />

      <g fill="#87909b" fillOpacity=".85">
        {LEAVES.map((leaf, i) => (
          <ellipse
            key={i}
            cx={leaf.x}
            cy={leaf.y}
            rx="3.2"
            ry="1.25"
            transform={`rotate(${leaf.rotate} ${leaf.x} ${leaf.y})`}
          />
        ))}
      </g>

      {/* Monogram; the white copy below it is the embossed highlight */}
      {[
        { dx: 0.7, dy: 0.8, fill: "#ffffff", opacity: 0.75 },
        { dx: 0, dy: 0, fill: ref("ink"), opacity: 1 },
      ].map((layer, i) => (
        <text
          key={i}
          x={60 + layer.dx}
          y={67 + layer.dy}
          textAnchor="middle"
          fill={layer.fill}
          fillOpacity={layer.opacity}
        >
          <tspan className="font-display" fontSize="23">
            {first}
          </tspan>
          <tspan className="font-script" fontSize="26" dx="0.5">
            &amp;
          </tspan>
          <tspan className="font-display" fontSize="23" dx="0.5">
            {second}
          </tspan>
        </text>
      ))}

      <ellipse cx="43" cy="35" rx="18" ry="8" transform="rotate(-35 43 35)" fill={ref("shine")} />
    </svg>
  );
}
