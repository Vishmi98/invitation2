import { Divider } from "@/templates/template_1/components/ornaments/Divider";
import { cn, rv } from "@/templates/template_1/lib/reveal";

type Props = { id?: string; title: string; script: string; light?: boolean; className?: string };

/** Serif small-caps title with an Allura line beneath it and a floret divider. */
export function SectionHeading({ id, title, script, light = false, className }: Props) {
  return (
    <div className={cn("text-center", className)} {...rv()}>
      <h2 id={id} className="flex flex-col items-center">
        <span
          className={cn(
            "text-[26px] font-normal uppercase leading-tight tracking-[0.16em] sm:text-5xl",
            light ? "text-paper" : "text-petal-deep",
          )}
        >
          {title}
        </span>
        <span
          className={cn(
            "mt-1 text-balance font-script text-[42px] leading-[1.05] sm:text-6xl",
            light ? "text-gold-soft" : "text-petal",
          )}
        >
          {script}
        </span>
      </h2>
      <Divider className="mt-5" light={light} />
    </div>
  );
}
