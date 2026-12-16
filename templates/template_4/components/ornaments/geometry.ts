/**
 * Fixed geometry for the Candlelit Grace artwork. Everything is computed from constants (no
 * randomness), so the markup is identical on the server and in the browser.
 *
 * Arches are drawn in a box 100 units wide and `100 × ratio` units tall.
 */

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * A pointed chapel window. `radius` is the radius of its two arcs as a share of the width:
 * 0.5 gives a round arch, 1 a tall equilateral Gothic arch.
 */
export type ArchShape = { readonly ratio: number; readonly radius: number };

/** How far below the top the arch's straight sides begin. */
function springline(R: number): number {
  return Math.sqrt(R * R - (R - 50) * (R - 50));
}

/** The window's outline as an SVG path, `inset` units inside its edge. Open at the bottom. */
export function archPath({ ratio, radius }: ArchShape, inset = 0): string {
  const R = radius * 100;
  const h = springline(R);
  const r = R - inset;
  const apex = h - Math.sqrt(r * r - (R - 50) * (R - 50));
  const bottom = ratio * 100 - inset;
  return (
    `M${round(inset)} ${round(bottom)}V${round(h)}` +
    `A${round(r)} ${round(r)} 0 0 1 50 ${round(apex)}` +
    `A${round(r)} ${round(r)} 0 0 1 ${round(100 - inset)} ${round(h)}V${round(bottom)}`
  );
}

/** The same window, `inset` units in, as a CSS clip-path polygon for an element of that ratio. */
export function archPolygon({ ratio, radius }: ArchShape, inset = 0, steps = 18): string {
  const R = radius * 100;
  const h = springline(R);
  const r = R - inset;
  const bottom = ratio * 100 - inset;
  // Left arc, centred on (R, h): from the left side (angle π) up to the apex (x = 50).
  const end = Math.acos((50 - R) / r);
  const left: [number, number][] = [
    [inset, bottom],
    [inset, h],
  ];
  for (let i = 1; i <= steps; i++) {
    const a = Math.PI + ((end - Math.PI) * i) / steps;
    left.push([R + r * Math.cos(a), h - r * Math.sin(a)]);
  }
  const right = left
    .slice(0, -1)
    .reverse()
    .map(([x, y]): [number, number] => [100 - x, y]);
  const points = [...left, ...right].map(([x, y]) => `${round(x)}% ${round(y / ratio)}%`);
  return `polygon(${points.join(",")})`;
}

/**
 * A low four-centred (Tudor) arch for the top of a card: `rise` units tall, `inset` units inside
 * the edge. Open at the bottom; the card's straight sides continue below it.
 */
export function capPath(rise: number, inset = 0): string {
  const l = inset;
  const r = 100 - inset;
  const top = inset * 1.35;
  const k = rise - top;
  return (
    `M${round(l)} ${round(rise)}` +
    `C${round(l)} ${round(top + k * 0.42)} ${round(l + 28)} ${round(top + k * 0.16)} 50 ${round(top)}` +
    `C${round(r - 28)} ${round(top + k * 0.16)} ${round(r)} ${round(top + k * 0.42)} ${round(r)} ${round(rise)}`
  );
}

/**
 * A quatrefoil (four overlapping lobes, the classic tracery motif) centred on (cx, cy),
 * `size` units across its lobe centres.
 */
export function quatrefoilPath(cx: number, cy: number, size: number): string {
  const d = size / 2;
  const r = d * 0.75;
  // Where neighbouring lobes meet, on the diagonals.
  const c = (d - Math.sqrt(2 * r * r - d * d)) / 2;
  const p = (x: number, y: number) => `${round(cx + x)} ${round(cy + y)}`;
  const arc = `A${round(r)} ${round(r)} 0 1 1`;
  return `M${p(c, -c)}${arc} ${p(c, c)}${arc} ${p(-c, c)}${arc} ${p(-c, -c)}${arc} ${p(c, -c)}Z`;
}

type Point = readonly [number, number];

export type Leaf = { x: number; y: number; rx: number; ry: number; rotate: number };

/**
 * Slender olive leaves along a cubic Bézier stem, alternating sides and getting smaller toward
 * the tip, plus a few olives tucked between them.
 */
export function oliveBranch(p0: Point, p1: Point, p2: Point, p3: Point, count: number, size: number) {
  const at = (t: number): Point => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  };
  const slope = (t: number): Point => {
    const u = 1 - t;
    return [
      3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
      3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]),
    ];
  };

  const leaves: Leaf[] = [];
  const olives: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = 0.06 + (i / (count - 1)) * 0.9;
    const [x, y] = at(t);
    const [dx, dy] = slope(t);
    const angle = Math.atan2(dy, dx);
    const side = i % 2 === 0 ? 1 : -1;
    const length = size * (1 - t * 0.45);
    // Leaves point forward along the stem, about 35° out to their side.
    const lean = angle + side * 0.62;
    leaves.push({
      x: round(x + Math.cos(lean) * length),
      y: round(y + Math.sin(lean) * length),
      rx: round(length),
      ry: round(length * 0.24),
      rotate: round((lean * 180) / Math.PI),
    });
    if (i % 3 === 1) {
      const out = angle - side * 1.2;
      olives.push({
        x: round(x + Math.cos(out) * size * 0.42),
        y: round(y + Math.sin(out) * size * 0.42),
        r: round(size * 0.2),
      });
    }
  }
  return { stem: `M${p0.join(" ")}C${p1.join(" ")} ${p2.join(" ")} ${p3.join(" ")}`, leaves, olives };
}
