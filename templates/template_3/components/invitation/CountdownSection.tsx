import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { Rule } from "@/templates/template_3/components/ornaments/Rule";
import { rv } from "@/templates/template_3/lib/reveal";
import { Countdown } from "./Countdown";

/** "until we say I Do" and the live countdown. */
export function CountdownSection() {
  const t = copy.countdown;
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="mt-20 text-center">
      <div {...rv()}>
        <h2 id="countdown-title">
          <span className="block font-script text-[38px] leading-none text-silver-deep">{t.lead}</span>
          <span className="mt-1 block font-display text-[40px] uppercase leading-tight tracking-[0.2em] text-navy">
            {t.title}
          </span>
        </h2>
        <Rule className="mt-3" />
        <Countdown />
        <p className="mt-7 font-label text-[11px] uppercase tracking-[0.3em] text-dove">{invitation.event.dateLabel}</p>
      </div>
    </section>
  );
}
