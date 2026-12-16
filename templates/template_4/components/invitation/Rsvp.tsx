import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { ArchCard } from "@/templates/template_4/components/ornaments/Arch";
import { Rosette } from "@/templates/template_4/components/ornaments/Rosette";
import { rv } from "@/templates/template_4/lib/reveal";
import { RsvpForm } from "./RsvpForm";
import { SectionHeading } from "./SectionHeading";

/** The reply card: paper with a pointed Tudor arch for its top. */
export function Rsvp() {
  const t = copy.rsvp;
  return (
    <section id="rsvp" className="mt-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <div className="mt-10 drop-shadow-[0_22px_26px_rgb(28_38_30/0.12)]" {...rv(100)}>
        <ArchCard rise={24} innerClassName="px-6 pb-9 pt-[7%] sm:px-8">
          <Rosette className="mx-auto size-14" />
          <p className="mt-3 text-center font-display text-[10.5px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
            {t.by} {invitation.rsvp.deadline}
          </p>
          <div className="mt-7">
            <RsvpForm />
          </div>
        </ArchCard>
      </div>
    </section>
  );
}
