import { copy } from "@/templates/template_1/content/copy";
import { invitation } from "@/templates/template_1/content/invitation";
import { rv } from "@/templates/template_1/lib/reveal";
import { LaceCard } from "./LaceCard";
import { RsvpForm } from "./RsvpForm";
import { SectionHeading } from "./SectionHeading";

export function Rsvp() {
  return (
    <section id="rsvp" aria-labelledby="rsvp-title" className="md:px-4 py-16 sm:py-24">
      <SectionHeading id="rsvp-title" title={copy.rsvp.title} script={copy.rsvp.script} />

      <div className="mx-auto mt-14 max-w-lg" {...rv(120)}>
        <LaceCard className="mx-auto w-full max-w-lg p-6 md:p-8">
          <p className="text-center text-xl italic md:leading-relaxed">{copy.rsvp.intro}</p>
          <p className="mt-3 text-balance text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-petal">
            {copy.rsvp.replyBy} {invitation.rsvp.deadline}
          </p>
          <RsvpForm />
        </LaceCard>
      </div>
    </section>
  );
}
