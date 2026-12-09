import { cn } from "@/templates/template_3/lib/reveal";

/** Hairline, a small open diamond, hairline. `light` is for the navy panels. */
export function Rule({ className, light = false }: { className?: string; light?: boolean }) {
  const line = cn("h-px w-14", light ? "bg-white/35" : "bg-silver");
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-2.5", className)}>
      <span className={line} />
      <span className={cn("size-1.5 rotate-45 border", light ? "border-silver" : "border-silver-deep")} />
      <span className={line} />
    </div>
  );
}
