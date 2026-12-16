"use client";

import { useSyncExternalStore } from "react";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { ArchWindow } from "@/templates/template_4/components/ornaments/Arch";

const TARGET = Date.parse(invitation.event.start);
const LANCET = { ratio: 1.42, radius: 0.8 };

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

/** Days, hours, minutes and seconds, each in a small lancet window. */
export function Countdown() {
  const current = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
  const diff = current ? Math.max(0, TARGET - current) : null;

  if (diff === 0) {
    return <p className="mt-8 font-script text-[46px] leading-tight text-gold-light">{copy.countdown.done}</p>;
  }

  const { units } = copy.countdown;
  const parts = [
    { label: units.days, value: diff === null ? null : Math.floor(diff / 86_400_000) },
    { label: units.hours, value: diff === null ? null : Math.floor(diff / 3_600_000) % 24 },
    { label: units.minutes, value: diff === null ? null : Math.floor(diff / 60_000) % 60 },
    { label: units.seconds, value: diff === null ? null : Math.floor(diff / 1000) % 60 },
  ];

  return (
    <div role="timer" aria-live="off" className="mx-auto mt-8 grid max-w-[22rem] grid-cols-4 gap-3">
      {parts.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center">
          <ArchWindow shape={LANCET} className="w-full" glassClassName="bg-white/[0.06]" frameClassName="text-gold-light/70">
            <span className="absolute inset-x-0 bottom-[25%] text-center font-display text-[24px] leading-none text-ivory tabular-nums">
              {value === null ? "··" : pad(value)}
            </span>
          </ArchWindow>
          <span className="mt-2.5 font-display text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-light/85">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
