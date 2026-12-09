import { FLORET_TURNS, LACE, PETAL_PATH, PETAL_VEIN } from "./geometry";

/** The petals of one four-petal hydrangea floret, drawn in a 24×24 box. */
export function FloretShape({ fill = "currentColor", center = LACE }: { fill?: string; center?: string }) {
  return (
    <>
      {FLORET_TURNS.map((turn) => (
        <g key={turn} transform={turn ? `rotate(${turn} 12 12)` : undefined}>
          <path d={PETAL_PATH} fill={fill} />
          <path d={PETAL_VEIN} stroke={center} strokeOpacity={0.5} strokeWidth={0.5} />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.5" fill={center} />
      <circle cx="12" cy="12" r="0.6" fill={fill} />
    </>
  );
}

/** A single floret; its colour comes from the text colour (e.g. `text-petal`). */
export function Floret({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <FloretShape />
    </svg>
  );
}
