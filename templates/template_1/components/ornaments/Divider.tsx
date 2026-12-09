import { cn } from "@/templates/template_1/lib/reveal";
import { Floret } from "./Floret";

/** Thin gold lines with small diamonds around a floret. */
export function Divider({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2.5", className)} aria-hidden="true">
      <span className="h-px w-10 bg-linear-to-r from-transparent to-gold sm:w-16" />
      <span className="size-1 rotate-45 bg-gold" />
      <Floret className={cn("size-4", light ? "text-petal-mist" : "text-petal")} />
      <span className="size-1 rotate-45 bg-gold" />
      <span className="h-px w-10 bg-linear-to-l from-transparent to-gold sm:w-16" />
    </div>
  );
}
