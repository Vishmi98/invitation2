import { CalendarRing } from "@/templates/template_7/components/ornaments/Illustrations";

const WEEKDAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"] as const;

function buildMonthGrid(year: number, monthIndex: number): (number | null)[] {
  // JS getDay(): 0 = Sunday ... 6 = Saturday; convert to Monday-first offset
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: (number | null)[] = Array.from({ length: offset }, () => null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarCard({
  monthLabel,
  year,
  monthIndex,
  dayOfMonth,
}: {
  monthLabel: string;
  year: number;
  monthIndex: number;
  dayOfMonth: number;
}) {
  const cells = buildMonthGrid(year, monthIndex);

  return (
    <div className="crimson-calendar" aria-label={`${monthLabel} ${year}, wedding on the ${dayOfMonth}rd`}>
      <span className="crimson-calendar__corner crimson-calendar__corner--tl" aria-hidden="true" />
      <span className="crimson-calendar__corner crimson-calendar__corner--tr" aria-hidden="true" />
      <span className="crimson-calendar__corner crimson-calendar__corner--bl" aria-hidden="true" />
      <span className="crimson-calendar__corner crimson-calendar__corner--br" aria-hidden="true" />

      <h3 className="crimson-calendar__month">{monthLabel}</h3>

      <div className="crimson-calendar__weekdays" aria-hidden="true">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="crimson-calendar__days">
        {cells.map((day, index) => {
          if (day === null) return <span key={`empty-${index}`} className="crimson-calendar__empty" />;
          const isWeddingDay = day === dayOfMonth;
          return (
            <span
              key={day}
              className={
                isWeddingDay
                  ? "crimson-calendar__day crimson-calendar__day--target"
                  : "crimson-calendar__day"
              }
              aria-current={isWeddingDay ? "date" : undefined}
            >
              {isWeddingDay && <CalendarRing className="crimson-calendar__ring" />}
              <span>{day}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
