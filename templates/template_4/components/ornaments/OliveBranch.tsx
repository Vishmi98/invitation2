import { oliveBranch } from "./geometry";

const BRANCH = oliveBranch([6, 190], [40, 150], [70, 92], [150, 30], 15, 15);

/** A line-art olive branch, growing from the bottom left to the top right. Drawn in currentColor. */
export function OliveBranch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 200" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d={BRANCH.stem} strokeWidth="1.3" />
        {BRANCH.leaves.map((leaf) => (
          <ellipse
            key={`${leaf.x}-${leaf.y}`}
            cx={leaf.x}
            cy={leaf.y}
            rx={leaf.rx}
            ry={leaf.ry}
            transform={`rotate(${leaf.rotate} ${leaf.x} ${leaf.y})`}
          />
        ))}
        {BRANCH.olives.map((olive) => (
          <ellipse
            key={`${olive.x}-${olive.y}`}
            cx={olive.x}
            cy={olive.y}
            rx={olive.r * 1.25}
            ry={olive.r}
            transform={`rotate(-30 ${olive.x} ${olive.y})`}
          />
        ))}
      </g>
    </svg>
  );
}
