import { copy } from "@/templates/template_1/content/copy";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { ScheduleIcon } from "@/templates/template_1/components/ornaments/icons";
import { rv } from "@/templates/template_1/lib/reveal";
import { SectionHeading } from "./SectionHeading";

/** The day's programme as a vertical timeline joined by dotted stitching. */
export function Schedule({ invitation }: { invitation: Template1Invitation }) {
  const items = invitation.schedule;

  return (
    <section id="schedule" aria-labelledby="schedule-title" className="px-4 py-16 sm:py-24">
      <SectionHeading id="schedule-title" title={copy.schedule.title} script={copy.schedule.script} />

      <ol className="mx-auto mt-14 max-w-md">
        {items.map((item, i) => (
          <li key={`${item.time}-${item.label}`} className="text-center" {...rv(60)}>
            <span className="mx-auto grid size-14 place-items-center rounded-full border border-petal-soft bg-lace text-petal-deep shadow-[0_10px_20px_-14px_rgb(61_85_110/0.6)] ring-4 ring-paper sm:size-16">
              <ScheduleIcon name={item.icon} className="size-6 sm:size-7" />
            </span>
            <p className="mt-3 font-script text-[42px] leading-none text-petal-deep sm:text-5xl">{item.time}</p>
            <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.32em] text-ink/80 sm:text-sm">{item.label}</p>
            {i < items.length - 1 && (
              <span className="mx-auto my-4 block h-12 w-0 border-l border-dotted border-petal" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
