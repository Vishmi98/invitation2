import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { ArchCard } from "@/templates/template_4/components/ornaments/Arch";
import { rv } from "@/templates/template_4/lib/reveal";
import { Countdown } from "./Countdown";
import { SectionHeading } from "./SectionHeading";

/** The live countdown on a dark vaulted panel. */
export function CountdownSection() {
  const t = copy.countdown;
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="mt-24" {...rv()}>
      <ArchCard tone="evergreen" rise={30} innerClassName="vault-light px-6 pb-6 pt-[17%] text-center">
        <SectionHeading id="countdown-title" eyebrow={t.eyebrow} title={t.title} light />
        <Countdown />
        <p className="mt-7 font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light/85">
          {invitation.event.dateLabel}
        </p>
      </ArchCard>
    </section>
  );
}
