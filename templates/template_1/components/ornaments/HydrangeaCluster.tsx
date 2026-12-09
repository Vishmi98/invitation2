import { CLUSTER, CLUSTER_LEAVES, FLORET_TURNS, LACE, LEAF, LEAF_PATH, LEAF_RIB, LEAF_VEIN, PETAL_PATH, PETAL_VEIN, TINTS } from "./geometry";

/** A dome of dusty-blue florets with a few leaves: one hydrangea head. */
export function HydrangeaCluster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {CLUSTER_LEAVES.map((leaf) => (
        <g key={`${leaf.x}-${leaf.y}`} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})`}>
          <path d={LEAF_PATH} fill={LEAF} />
          <path d={LEAF_RIB} fill="none" stroke={LEAF_VEIN} strokeWidth={1.2} />
        </g>
      ))}
      {CLUSTER.map((f, i) => (
        <g
          key={i}
          transform={`translate(${Math.round((f.x - f.size / 2) * 100) / 100} ${Math.round((f.y - f.size / 2) * 100) / 100}) scale(${Math.round((f.size / 24) * 1000) / 1000}) rotate(${f.rotate} 12 12)`}
        >
          {FLORET_TURNS.map((turn) => (
            <g key={turn} transform={turn ? `rotate(${turn} 12 12)` : undefined}>
              <path d={PETAL_PATH} fill={f.tint} stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.5} />
              <path d={PETAL_VEIN} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={0.45} />
            </g>
          ))}
          <circle cx="12" cy="12" r="1.5" fill={LACE} />
          <circle cx="12" cy="12" r="0.6" fill={TINTS[0]} />
        </g>
      ))}
    </svg>
  );
}
