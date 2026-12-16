"use client";

import { useEffect, useState } from "react";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };
const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

function remainingUntil(target: number): Remaining {
  const total = Math.max(0, target - Date.now());
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

export function Countdown({ target, dateLabel }: { target: string; dateLabel: string }) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const timestamp = new Date(target).getTime();
    const update = () => setRemaining(remainingUntil(timestamp));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const values = remaining ? [remaining.days, remaining.hours, remaining.minutes, remaining.seconds] : ["—", "—", "—", "—"];

  return (
    <section className="countdown-panel" aria-label="Countdown to the wedding" data-reveal>
      <p className="section-kicker !text-autumn-clay">Until our day</p>
      <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">The countdown</h2>
      <div className="countdown-units" aria-live="off">
        {units.map((unit, index) => (
          <div className="countdown-unit py-2" key={unit}>
            <p className="font-display text-3xl leading-none sm:text-4xl">
              {typeof values[index] === "number" ? String(values[index]).padStart(2, "0") : values[index]}
            </p>
            <p className="mt-2 text-[0.55rem] uppercase tracking-[0.14em] text-white/75">{unit}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 font-label text-[0.6rem] uppercase tracking-[0.16em] text-white/70">{dateLabel}</p>
    </section>
  );
}
