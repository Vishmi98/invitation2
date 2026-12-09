/**
 * Fixed geometry for the Timeless Romance artwork. Everything is computed from constants (no
 * randomness), so the SVG is identical on the server and in the browser.
 */

const round = (n: number) => Math.round(n * 100) / 100;

/** Outline of a wax seal: a circle whose edge wobbles like poured wax. */
export function waxEdgePath(cx: number, cy: number, r: number): string {
  const points: [number, number][] = [];
  const steps = 96;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const wobble = 3.1 * Math.sin(7 * a) + 1.7 * Math.sin(13 * a + 1.1) + 1.3 * Math.sin(3 * a + 2.3);
    points.push([cx + (r + wobble) * Math.cos(a), cy + (r + wobble) * Math.sin(a)]);
  }
  // Smooth closed curve through the points (each segment's control point is the vertex,
  // the curve passes through the midpoints).
  const mid = (p: [number, number], q: [number, number]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const start = mid(points[steps - 1], points[0]);
  let d = `M${round(start[0])} ${round(start[1])}`;
  for (let i = 0; i < steps; i++) {
    const p = points[i];
    const m = mid(p, points[(i + 1) % steps]);
    d += `Q${round(p[0])} ${round(p[1])} ${round(m[0])} ${round(m[1])}`;
  }
  return `${d}Z`;
}

/** Small leaves around a circle, as two laurel branches meeting at the bottom. */
export function laurelLeaves(cx: number, cy: number, r: number) {
  const leaves: { x: number; y: number; rotate: number }[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      // From the bottom (90°) up each side, stopping short of the top.
      const deg = 90 + side * (14 + i * 15.5);
      const a = (deg * Math.PI) / 180;
      leaves.push({
        x: round(cx + r * Math.cos(a)),
        y: round(cy + r * Math.sin(a)),
        rotate: round(deg + 90 + side * 28),
      });
    }
  }
  return leaves;
}

type Point = readonly [number, number];

export type Leaf = { x: number; y: number; rx: number; ry: number; rotate: number; base: Point };

/**
 * Round eucalyptus leaves along a cubic Bézier stem, alternating sides and getting smaller
 * toward the tip. `base` is where each leaf joins the stem (for its little stalk).
 */
export function garlandLeaves(p0: Point, p1: Point, p2: Point, p3: Point, count: number, size: number): Leaf[] {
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
  for (let i = 0; i < count; i++) {
    const t = 0.05 + (i / (count - 1)) * 0.92;
    const [x, y] = at(t);
    const [dx, dy] = slope(t);
    const angle = Math.atan2(dy, dx);
    const side = i % 2 === 0 ? 1 : -1;
    const r = size * (1 - t * 0.5);
    // Lean each leaf forward along the stem, out to its side.
    const lean = angle + side * (Math.PI / 3);
    leaves.push({
      x: round(x + Math.cos(lean) * r * 1.25),
      y: round(y + Math.sin(lean) * r * 1.25),
      rx: round(r),
      ry: round(r * 0.8),
      rotate: round((lean * 180) / Math.PI),
      base: [round(x), round(y)],
    });
  }
  return leaves;
}

/** The SVG path for the same stem. */
export function stemPath(p0: Point, p1: Point, p2: Point, p3: Point): string {
  return `M${p0.join(" ")}C${p1.join(" ")} ${p2.join(" ")} ${p3.join(" ")}`;
}
