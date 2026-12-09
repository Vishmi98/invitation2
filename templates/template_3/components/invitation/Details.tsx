import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { CalendarIcon, GlassIcon, RingsIcon } from "@/templates/template_3/components/ornaments/icons";
import { googleCalendarUrl } from "@/templates/template_3/lib/calendar";
import { rv } from "@/templates/template_3/lib/reveal";
import { DressCode } from "./DressCode";
import { SectionTitle } from "./SectionTitle";

const ICONS = { rings: RingsIcon, glass: GlassIcon };

/** Ceremony and reception as tickets, calendar buttons, then the dress code. */
export function Details() {
  const { events } = invitation;
  const t = copy.details;

  return (
    <section id="details" className="mt-24">
      <SectionTitle script={t.script} title={t.title} />

      <div className="mt-10 space-y-5">
        {events.map((item, i) => {
          const Icon = ICONS[item.icon];
          const [clock, meridiem] = item.time.split(" ");
          return (
            <div key={item.title} className="ticket-shadow" {...rv(i * 100)}>
              <article className="ticket grid grid-cols-[var(--stub)_1fr] bg-paper">
                <div className="navy-panel flex flex-col items-center justify-center px-2 py-6 text-paper">
                  <Icon className="size-6 text-silver" />
                  <p className="mt-3 font-display text-[30px] leading-none">{clock}</p>
                  {meridiem && <p className="mt-1.5 font-label text-[10px] tracking-[0.35em] text-silver">{meridiem}</p>}
                </div>
                <div className="border-l-2 border-dashed border-silver px-5 py-6">
                  <h3 className="font-display text-[21px] uppercase leading-tight tracking-[0.08em] text-navy">{item.title}</h3>
                  <p className="mt-2 font-label text-[10.5px] uppercase tracking-[0.2em] text-ink">{item.place}</p>
                  <p className="mt-1.5 text-[16px] italic leading-snug text-dove">{item.note}</p>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mt-9 text-center" {...rv()}>
        <p className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.26em] text-dove">
          <CalendarIcon className="size-4 text-navy" />
          {t.calendar}
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline">
            {t.google}
          </a>
          <a href="/templates/template_3/wedding.ics" download className="btn-outline">
            {t.apple}
          </a>
        </div>
      </div>

      <DressCode />
    </section>
  );
}
