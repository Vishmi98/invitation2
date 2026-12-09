import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/templates/template_1/lib/reveal";

/** Card framed with the supplied lace artwork. */
export function LaceCard({
  className,
  contentClassName,
  children,
}: {
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("lace-card", className)}>
      <Image
        src="/images/placeholders/lasecard1.png"
        alt=""
        fill
        sizes="(max-width: 576px) 100vw, 576px"
        className="pointer-events-none object-fill"
      />
      <div className={cn("lace-card-content", contentClassName)}>{children}</div>
    </div>
  );
}
