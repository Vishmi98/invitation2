import { Rule } from "@/templates/template_3/components/ornaments/Rule";
import { rv } from "@/templates/template_3/lib/reveal";

type Props = {
  /** A small word in script, tucked above the title ("our", "the"). */
  script: string;
  title: string;
  intro?: string;
};

export function SectionTitle({ script, title, intro }: Props) {
  return (
    <div className="text-center" {...rv()}>
      <h2>
        <span className="block -translate-x-[3.25rem] font-script text-[44px] leading-none text-silver-deep">{script}</span>
        <span className="-mt-3 block font-display text-[32px] uppercase leading-tight tracking-[0.16em] text-navy">
          {title}
        </span>
      </h2>
      <Rule className="mt-4" />
      {intro && <p className="mx-auto mt-5 max-w-[20rem] text-[17px] leading-relaxed text-dove">{intro}</p>}
    </div>
  );
}
