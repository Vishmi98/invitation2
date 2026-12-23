import { copy } from "@/templates/template_1/content/copy";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { rv } from "@/templates/template_1/lib/reveal";
import { Countdown } from "./Countdown";
import { SectionHeading } from "./SectionHeading";

export function CountdownSection({ invitation }: { invitation: Template1Invitation }) {
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="scroll-mt-4 px-4 py-16 sm:py-24">
      <SectionHeading id="countdown-title" title={copy.countdown.title} script={copy.countdown.script} />
      <div className="mx-auto mt-12 max-w-2xl" {...rv(120)}>
        <Countdown start={invitation.event.start} />
      </div>
      <p className="mt-7 text-center text-xl italic" {...rv(220)}>
        {copy.countdown.caption}
      </p>
    </section>
  );
}
