import { Divider } from "@/templates/template_4/components/ornaments/Divider";
import { cn, rv } from "@/templates/template_4/lib/reveal";

type Props = {
  /** Small capitals above the title ("Our Story"). */
  eyebrow: string;
  /** The title, in script ("Two hearts, one faith"). */
  title: string;
  intro?: string;
  /** For dark panels. */
  light?: boolean;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, light = false, id }: Props) {
  return (
    <div className="text-center" {...rv()}>
      <h2 id={id}>
        <span
          className={cn(
            "block font-display text-[11px] font-semibold uppercase tracking-[0.4em]",
            light ? "text-gold-light/85" : "text-gold-deep",
          )}
        >
          {eyebrow}
        </span>
        <span
          className={cn("mt-1 block font-script text-[48px] leading-[1.15]", light ? "text-ivory" : "text-evergreen")}
        >
          {title}
        </span>
      </h2>
      <Divider className={cn("mx-auto mt-2", light ? "text-gold-light/80" : "text-gold")} />
      {intro && (
        <p className={cn("mx-auto mt-5 max-w-[20rem] text-[17.5px] leading-relaxed", light ? "text-ivory/80" : "text-muted")}>
          {intro}
        </p>
      )}
    </div>
  );
}
