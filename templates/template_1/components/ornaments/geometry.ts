/**
 * Ornament geometry, built from fixed numbers only. Nothing here uses Math.random or the clock:
 * Cache Components forbids both while prerendering, and fixed numbers make every render identical.
 * Shared by the page SVGs and the link-preview image (app/opengraph-image.tsx).
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/** A fixed 0–1 value for index `i` (a hash, not a random number). */
export function hash01(i: number, salt = 0): number {
  const x = Math.sin(i * 127.1 + salt * 311.7 + 0.5) * 43758.5453;
  return x - Math.floor(x);
}

/** Dusty-blue hydrangea tints, darkest first. */
export const TINTS = ["#5a7a94", "#7a96b0", "#a9c0d4", "#dbe7f1"] as const;
const PERIWINKLE = "#a9add2";
export const LEAF = "#9fb2a6";
export const LEAF_VEIN = "#7d9185";
export const LACE = "#fffdf8";

/** One rounded, slightly pointed hydrangea petal pointing up, in a 24×24 box centred on (12, 12). */
export const PETAL_PATH = "M12 11.4C8 10.6 6.6 5.4 12 2.6C17.4 5.4 16 10.6 12 11.4Z";
export const PETAL_VEIN = "M12 10.6V5";
export const FLORET_TURNS = [0, 90, 180, 270] as const;

/** A leaf pointing right from (0, 0), about 64 units long. */
export const LEAF_PATH = "M0 0C12 -13 40 -15 64 0C40 15 12 13 0 0Z";
export const LEAF_RIB = "M3 0Q32 -2 60 0";

export type FloretSpot = { x: number; y: number; size: number; rotate: number; tint: string };

/** Florets of one hydrangea head, packed on a golden-angle spiral inside a 200×200 box. */
function buildCluster(count: number): FloretSpot[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const spots: FloretSpot[] = [];
  for (let i = 0; i < count; i++) {
    const t = Math.sqrt((i + 0.5) / count);
    const angle = i * golden;
    const x = 100 + Math.cos(angle) * 64 * t;
    const y = 98 + Math.sin(angle) * 56 * t;
    // Light comes from the upper left, so florets towards the lower right are darker.
    const shade = (x - 100) / 130 + (y - 98) / 110 + (hash01(i) - 0.5) * 0.8;
    let tint: string = shade > 0.5 ? TINTS[0] : shade > 0 ? TINTS[1] : shade > -0.45 ? TINTS[2] : TINTS[3];
    if (hash01(i, 3) > 0.88) tint = PERIWINKLE;
    spots.push({
      x: r2(x),
      y: r2(y),
      size: r2(21 + hash01(i, 1) * 8 - t * 4),
      rotate: r2(hash01(i, 2) * 90),
      tint,
    });
  }
  // Paint the rim first so the centre sits on top: that gives the head its dome.
  return spots.reverse();
}

export const CLUSTER: readonly FloretSpot[] = buildCluster(46);

export const CLUSTER_LEAVES = [
  { x: 146, y: 132, rotate: 38, scale: 1 },
  { x: 58, y: 140, rotate: 142, scale: 0.95 },
  { x: 150, y: 66, rotate: -28, scale: 0.85 },
  { x: 50, y: 72, rotate: 205, scale: 0.7 },
] as const;

/** The hydrangea head as a standalone SVG string (for the preview image and data URIs). */
export function clusterSvg(): string {
  const leaves = CLUSTER_LEAVES.map(
    (l) =>
      `<g transform="translate(${l.x} ${l.y}) rotate(${l.rotate}) scale(${l.scale})"><path d="${LEAF_PATH}" fill="${LEAF}"/><path d="${LEAF_RIB}" fill="none" stroke="${LEAF_VEIN}" stroke-width="1.2"/></g>`,
  ).join("");
  const florets = CLUSTER.map((f) => {
    const petals = FLORET_TURNS.map(
      (turn) =>
        `<g transform="rotate(${turn} 12 12)"><path d="${PETAL_PATH}" fill="${f.tint}" stroke="#ffffff" stroke-opacity=".55" stroke-width=".5"/><path d="${PETAL_VEIN}" stroke="#ffffff" stroke-opacity=".45" stroke-width=".45"/></g>`,
    ).join("");
    return `<g transform="translate(${r2(f.x - f.size / 2)} ${r2(f.y - f.size / 2)}) scale(${r2(f.size / 24)}) rotate(${f.rotate} 12 12)">${petals}<circle cx="12" cy="12" r="1.5" fill="${LACE}"/><circle cx="12" cy="12" r=".6" fill="${TINTS[0]}"/></g>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${leaves}${florets}</svg>`;
}

/** Rotation angles (degrees) for `count` items evenly around a circle. */
export function around(count: number, offset = 0): number[] {
  return Array.from({ length: count }, (_, k) => r2((360 / count) * k + offset));
}
