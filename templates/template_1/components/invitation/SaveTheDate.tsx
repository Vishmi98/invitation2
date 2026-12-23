import { copy } from "@/templates/template_1/content/copy";
import type { Template1Invitation } from "@/templates/template_1/content/types";
import { Floret } from "@/templates/template_1/components/ornaments/Floret";
import { CalendarIcon, ChevronIcon } from "@/templates/template_1/components/ornaments/icons";
import { daysInMonth, googleCalendarUrl, localDateParts, weekday } from "@/templates/template_1/lib/calendar";
import { rv } from "@/templates/template_1/lib/reveal";
import { LaceCard } from "./LaceCard";
import { SectionHeading } from "./SectionHeading";

/** Weeks of the wedding month, as rows of 7 day numbers (null = blank cell). */
function monthGrid(year: number, month: number): (number | null)[][] {
  const cells: (number | null)[] = Array.from({ length: weekday(year, month, 1) }, () => null);
  for (let d = 1; d <= daysInMonth(year, month); d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export function SaveTheDate({ invitation }: { invitation: Template1Invitation }) {
  const { year, month, day } = localDateParts(invitation.event.start);
  const monthName = copy.calendar.months[month - 1];
  const weeks = monthGrid(year, month);

  return (
    <section id="save-the-date" aria-labelledby="calendar-title" className="md:px-4 py-16 sm:py-24">
      <SectionHeading id="calendar-title" title={copy.calendar.title} script={copy.calendar.script} />

      <div className="mx-auto mt-14 max-w-lg" {...rv(120)}>
        <LaceCard className="w-full items-center mx-auto p-5">
          <table className="mx-auto w-full max-w-[17rem] table-fixed border-collapse text-center">
            <caption className="mb-4">
              <span className="block font-script text-5xl leading-none text-petal-deep">{monthName}</span>
              <span className="mt-1 block text-[12px] font-semibold uppercase tracking-[0.45em] text-petal">{year}</span>
            </caption>
            <thead>
              <tr>
                {copy.calendar.weekdays.map((d, i) => (
                  <th key={i} scope="col" className="pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-petal">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, w) => (
                <tr key={w}>
                  {week.map((d, i) => (
                    <td key={i} className="h-9 text-[17px] tabular-nums">
                      {d === day ? (
                        <span
                          aria-current="date"
                          className="relative inline-grid size-9 place-items-center font-bold text-lace"
                        >
                          <span className="absolute size-8 rounded-full bg-petal-deep top-1" />

                          <span className="relative [text-shadow:0_0_6px_rgb(61_85_110)]">
                            {d}
                          </span>
                        </span>
                      ) : (
                        d
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-5 text-lg italic text-center">{invitation.event.dateLabel}</p>

          <details className="calendar-menu group mt-6 flex justify-center items-center">
            <summary className="btn btn-primary mx-auto">
              <CalendarIcon className="size-4" />
              {copy.calendar.button}
              <ChevronIcon className="size-4 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="mx-auto mt-4 grid max-w-[17rem] gap-2.5">
              <a href={googleCalendarUrl(invitation)} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-4 tracking-[0.14em]">
                {copy.calendar.google}
              </a>
              <a href="/templates/template_1/wedding.ics" download className="btn btn-outline px-4 tracking-[0.14em]">
                {copy.calendar.ics}
              </a>
            </div>
          </details>
        </LaceCard>
      </div>
    </section>
  );
}
