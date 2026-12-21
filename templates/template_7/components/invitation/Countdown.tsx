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

export function Countdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const timestamp = new Date(target).getTime();
    const update = () => setRemaining(remainingUntil(timestamp));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const values = remaining
    ? [remaining.days, remaining.hours, remaining.minutes, remaining.seconds]
    : ["—", "—", "—", "—"];

  return (
    <section className="crimson-countdown" aria-label="Countdown to the wedding" data-reveal>
      <h2 className="crimson-countdown__title">Until our &ldquo;I do&rdquo;</h2>
      <div className="crimson-countdown__grid" aria-live="off">
        {units.map((unit, index) => (
          <div className="crimson-countdown__unit" key={unit}>
            <span className="crimson-countdown__number">
              {typeof values[index] === "number"
                ? String(values[index]).padStart(2, "0")
                : values[index]}
            </span>
            <span className="crimson-countdown__label">{unit}</span>
          </div>
        ))}
      </div>
      <p className="crimson-countdown__note">And everything was decided by time.</p>
    </section>
  );
}
