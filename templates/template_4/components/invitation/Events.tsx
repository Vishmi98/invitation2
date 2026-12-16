import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { CalendarIcon, ChurchIcon, GlassIcon, PenIcon } from "@/templates/template_4/components/ornaments/icons";
import { Rosette } from "@/templates/template_4/components/ornaments/Rosette";
import { googleCalendarUrl } from "@/templates/template_4/lib/calendar";
import { rv } from "@/templates/template_4/lib/reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = { church: ChurchIcon, pen: PenIcon, glass: GlassIcon };

/** The order of the day as a page from a service booklet, then the calendar buttons. */
export function Events() {
  const { events } = invitation;
  const t = copy.events;

  return (
    <section id="events" className="mt-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />

      <div className="relative mt-14 border border-gold/60 bg-paper p-1.5 shadow-[0_22px_40px_-30px_rgb(28_38_30/0.55)]" {...rv()}>
        <span className="absolute left-1/2 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory p-1">
          <Rosette className="size-12" />
        </span>
        <ol className="border border-gold/35 px-5 pb-4 pt-10">
          {events.map((item, i) => {
            const Icon = ICONS[item.icon];
            const [clock, meridiem] = item.time.split(" ");
            return (
              <li
                key={item.title}
                className="grid grid-cols-[4.5rem_1fr] gap-4 border-gold/30 py-5 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-dashed"
                {...rv(i * 90)}
              >
                <div className="text-center">
                  <p className="font-display text-[24px] leading-none text-evergreen">{clock}</p>
                  {meridiem && (
                    <p className="mt-1 font-display text-[10px] font-semibold tracking-[0.3em] text-gold-deep">{meridiem}</p>
                  )}
                  <Icon className="mx-auto mt-3 size-6 text-gold" />
                </div>
                <div className="border-l border-gold/40 pl-4">
                  <h3 className="font-display text-[16px] font-semibold uppercase leading-snug tracking-[0.08em] text-evergreen">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[16.5px] leading-snug text-ink">{item.place}</p>
                  <p className="mt-1 text-[15.5px] italic leading-snug text-muted">{item.note}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-9 text-center" {...rv()}>
        <p className="inline-flex items-center gap-2 font-display text-[10.5px] font-semibold uppercase tracking-[0.24em] text-muted">
          <CalendarIcon className="size-4 text-gold-deep" />
          {t.calendar}
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="btn-line">
            {t.google}
          </a>
          <a href="/templates/template_4/wedding.ics" download className="btn-line">
            {t.apple}
          </a>
        </div>
      </div>
    </section>
  );
}
