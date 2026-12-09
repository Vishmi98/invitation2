"use client";

import { useSyncExternalStore } from "react";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";

const TARGET = Date.parse(invitation.event.start);

// A shared one-second clock. The time is only read in the browser after mount,
// never while prerendering (Cache Components forbids reading the clock there).
let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    const tick = () => {
      now = Date.now();
      listeners.forEach((l) => l());
    };
    tick();
    timer = setInterval(tick, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

// Each unit is a ring that fills as its number grows: days out of a year, hours out of a day...
const RADIUS = 31;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Days, hours, minutes and seconds as four silver ring gauges. */
export function Countdown() {
  const current = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
  const diff = current ? Math.max(0, TARGET - current) : null;

  if (diff === 0) {
    return <p className="mt-8 font-script text-5xl text-navy">{copy.countdown.done}</p>;
  }

  const { units } = copy.countdown;
  const parts = [
    { label: units.days, max: 365, value: diff === null ? null : Math.floor(diff / 86_400_000) },
    { label: units.hours, max: 24, value: diff === null ? null : Math.floor(diff / 3_600_000) % 24 },
    { label: units.minutes, max: 60, value: diff === null ? null : Math.floor(diff / 60_000) % 60 },
    { label: units.seconds, max: 60, value: diff === null ? null : Math.floor(diff / 1000) % 60 },
  ];

  return (
    <div role="timer" aria-live="off" className="mt-9 grid grid-cols-4 gap-2">
      {parts.map(({ label, max, value }) => {
        const filled = value === null ? 0 : Math.min(1, value / max);
        return (
          <div key={label} className="flex flex-col items-center">
            <div className="relative size-[4.6rem]">
              <svg viewBox="0 0 72 72" className="size-full -rotate-90" aria-hidden="true">
                <circle cx="36" cy="36" r={RADIUS} fill="var(--color-paper)" stroke="var(--color-silver-light)" strokeWidth="2" />
                <circle
                  cx="36"
                  cy="36"
                  r={RADIUS}
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE * (1 - filled)}
                  className="transition-[stroke-dashoffset] duration-700"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-[25px] text-navy tabular-nums">
                {value === null ? "··" : pad(value)}
              </span>
            </div>
            <span className="mt-2.5 font-label text-[9.5px] uppercase tracking-[0.18em] text-dove">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
