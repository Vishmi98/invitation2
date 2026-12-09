import { garlandLeaves, stemPath } from "./geometry";

// A long stem hugging the corner, and a short sprig off it. Coordinates are in a 260×260 box.
const MAIN = [[6, 254], [14, 120], [92, 22], [252, 8]] as const;
const SPRIG = [[40, 112], [66, 84], [104, 68], [146, 72]] as const;
const LEAVES = [...garlandLeaves(...MAIN, 15, 11), ...garlandLeaves(...SPRIG, 6, 7)];
// Little seed clusters tucked in beside a few of the leaves.
const BERRIES = [3, 7, 11].flatMap((i) => {
  const [x, y] = LEAVES[i].base;
  return [
    [x + 5, y + 6],
    [x + 10, y + 3],
    [x + 8, y + 10],
  ] as const;
});

/**
 * Silver line-art eucalyptus for the page corners. Strokes use currentColor; the leaves are
 * filled with paper so the stems behind them don't show through.
 */
export function Garland({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
    >
      <path d={stemPath(...MAIN)} />
      <path d={stemPath(...SPRIG)} />
      {LEAVES.map((leaf, i) => (
        <g key={i}>
          <ellipse
            cx={leaf.x}
            cy={leaf.y}
            rx={leaf.rx}
            ry={leaf.ry}
            transform={`rotate(${leaf.rotate} ${leaf.x} ${leaf.y})`}
            fill="var(--color-paper)"
            fillOpacity={0.8}
          />
          <path d={`M${leaf.base[0]} ${leaf.base[1]}L${leaf.x} ${leaf.y}`} />
        </g>
      ))}
      {BERRIES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
