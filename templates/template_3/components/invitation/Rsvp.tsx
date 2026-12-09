import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { rv } from "@/templates/template_3/lib/reveal";
import { RsvpForm } from "./RsvpForm";
import { SectionTitle } from "./SectionTitle";

/** The reply card: a paper card with a scalloped top edge. */
export function Rsvp() {
  const t = copy.rsvp;
  return (
    <section id="rsvp" className="mt-24">
      <SectionTitle script={t.script} title={t.title} intro={t.intro} />
      <p className="mt-4 text-center font-label text-[11px] uppercase tracking-[0.26em] text-navy" {...rv(60)}>
        {t.by} {invitation.rsvp.deadline}
      </p>

      <div className="ticket-shadow mt-8" {...rv(120)}>
        <div aria-hidden="true" className="scallop" />
        <div className="bg-paper px-6 pb-9 pt-7">
          <RsvpForm />
        </div>
      </div>
    </section>
  );
}
