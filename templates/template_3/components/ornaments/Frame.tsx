import type { ReactNode } from "react";
import { cn } from "@/templates/template_3/lib/reveal";

const CORNERS = ["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"];

/** A stationery border: two fine rules with a small diamond on each corner. */
export function Frame({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={cn("relative border border-silver p-1.5", className)}>
      {CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          className={cn("absolute size-2.5 rotate-45 border border-silver-deep bg-pearl", corner)}
        />
      ))}
      <div className={cn("h-full border border-silver/60", innerClassName)}>{children}</div>
    </div>
  );
}
