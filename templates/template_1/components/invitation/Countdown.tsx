"use client";

import { useSyncExternalStore } from "react";
import { copy } from "@/templates/template_1/content/copy";
import { invitation } from "@/templates/template_1/content/invitation";
import { Floret } from "@/templates/template_1/components/ornaments/Floret";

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

/** Days, hours, minutes and seconds in four lace arches. */
export function Countdown() {
  const current = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
  const diff = current ? Math.max(0, TARGET - current) : null;

  if (diff === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <Floret className="size-10 text-petal" />
        <p className="font-script text-5xl text-petal-deep">{copy.countdown.done}</p>
      </div>
    );
  }

  const { units } = copy.countdown;
  const parts = [
    { label: units.days, value: diff === null ? null : Math.floor(diff / 86_400_000) },
    { label: units.hours, value: diff === null ? null : Math.floor(diff / 3_600_000) % 24 },
    { label: units.minutes, value: diff === null ? null : Math.floor(diff / 60_000) % 60 },
    { label: units.seconds, value: diff === null ? null : Math.floor(diff / 1000) % 60 },
  ];

  return (
    <div role="timer" aria-live="off" className="flex items-stretch justify-center gap-2.5 sm:gap-5">
      {parts.map(({ label, value }) => (
        <div key={label} className="arch-tile flex aspect-3/4 max-w-[150px] flex-1 flex-col items-center justify-center px-1">
          <Floret className="absolute top-[13%] size-3.5 text-petal-soft sm:size-5" />
          <span className="mt-3 text-[34px] italic leading-none text-petal-deep tabular-nums sm:text-6xl">
            {value === null ? "··" : pad(value)}
          </span>
          <span className="mt-2 font-script text-[20px] leading-none text-petal sm:mt-3 sm:text-[32px]">{label}</span>
        </div>
      ))}
    </div>
  );
}
