import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/templates/template_4/lib/reveal";
import { archPath, archPolygon, capPath, type ArchShape } from "./geometry";

type WindowProps = {
  shape: ArchShape;
  children?: ReactNode;
  className?: string;
  /** Classes for the glass: the clipped area that holds the photo or map. */
  glassClassName?: string;
  /** Colour of the frame lines (a text-* class); they are drawn in currentColor. */
  frameClassName?: string;
};

/**
 * A pointed chapel window: the content is clipped to the arch, with two fine frame lines around
 * it. Its height follows the shape's ratio, so give it a width.
 */
export function ArchWindow({ shape, children, className, glassClassName, frameClassName = "text-gold" }: WindowProps) {
  const height = shape.ratio * 100;
  return (
    <div className={cn("relative", className)} style={{ aspectRatio: `1 / ${shape.ratio}` }}>
      <div
        className={cn("absolute inset-0 overflow-hidden", glassClassName)}
        style={{ clipPath: archPolygon(shape, 4.5) } as CSSProperties}
      >
        {children}
      </div>
      <svg
        viewBox={`0 0 100 ${height}`}
        className={cn("pointer-events-none absolute inset-0 size-full overflow-visible", frameClassName)}
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="currentColor">
          <path d={`${archPath(shape)}Z`} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <path d={`${archPath(shape, 2.4)}Z`} strokeWidth="0.8" opacity="0.6" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  );
}

const CARD_TONES = {
  paper: { fill: "var(--color-paper)", line: "var(--color-gold)", text: "" },
  evergreen: { fill: "var(--color-evergreen)", line: "var(--color-gold-light)", text: "text-ivory" },
} as const;

type CardProps = {
  children: ReactNode;
  /** How tall the arched top is, in hundredths of the card's width. */
  rise?: number;
  tone?: keyof typeof CARD_TONES;
  className?: string;
  innerClassName?: string;
};

/**
 * A card with a low Tudor arch for its top edge and a double gold line all round. The arch is a
 * fixed share of the width; the straight part grows with the content.
 */
export function ArchCard({ children, rise = 26, tone = "paper", className, innerClassName }: CardProps) {
  const { fill, line, text } = CARD_TONES[tone];
  const inner = 2.2;
  return (
    <div className={cn("@container relative", text, className)}>
      <div aria-hidden="true" className="absolute inset-0 flex flex-col">
        <svg viewBox={`0 0 100 ${rise}`} className="block w-full shrink-0 overflow-visible" focusable="false">
          <path d={`${capPath(rise)}Z`} fill={fill} />
          <path d={capPath(rise)} fill="none" stroke={line} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <path
            d={capPath(rise, inner)}
            fill="none"
            stroke={line}
            strokeWidth="0.8"
            opacity="0.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative -mt-px flex-1 border-x-[1.3px] border-b-[1.3px]" style={{ background: fill, borderColor: line }}>
          <div
            className="absolute inset-x-[2.2%] top-0 bottom-[2.2cqw] border-x-[0.8px] border-b-[0.8px] opacity-60"
            style={{ borderColor: line }}
          />
        </div>
      </div>
      <div className={cn("relative", innerClassName)}>{children}</div>
    </div>
  );
}
