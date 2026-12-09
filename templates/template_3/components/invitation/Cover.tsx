"use client";

import { useState } from "react";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { SilverSeal } from "@/templates/template_3/components/ornaments/SilverSeal";
import { Sparkles } from "@/templates/template_3/components/ornaments/Sparkles";
import { startMusic } from "@/templates/template_3/lib/audio";
import { GuestName } from "./GuestName";
import { Monogram } from "./Monogram";

type Phase = "closed" | "opening" | "open";

/**
 * Full-screen opening: a sealed envelope on midnight blue. Tapping the seal starts the music,
 * lifts the seal, opens the flap, slides the letter out and fades the cover away.
 * Hidden entirely when JavaScript is off.
 */
export function Cover() {
  const [phase, setPhase] = useState<Phase>("closed");
  if (phase === "open") return null;

  const { couple, event } = invitation;

  function open() {
    if (phase !== "closed") return;
    setPhase("opening");
    if (invitation.audio.music) startMusic(invitation.audio.music);
    window.scrollTo(0, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => (document.documentElement.dataset.opened = ""), reduced ? 0 : 2000);
    setTimeout(() => setPhase("open"), reduced ? 50 : 2900);
  }

  return (
    <div
      className="cover navy-panel fixed inset-0 z-50 overflow-hidden"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      <Sparkles className="text-white/70" />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="cover-fade">
          <p className="font-label text-[10.5px] uppercase tracking-[0.34em] text-silver">{copy.cover.invited}</p>
          <h2 id="cover-title" className="mt-5 font-display text-[36px] uppercase leading-none tracking-[0.14em] text-paper">
            <span className="block">{couple.bride}</span>
            <span className="-my-1 block font-script text-[56px] normal-case leading-[0.9] tracking-normal text-silver">&amp;</span>
            <span className="block">{couple.groom}</span>
          </h2>
          <p className="mt-5 font-label text-[11px] tracking-[0.45em] text-silver-deep">{event.shortDate}</p>
        </div>

        <div className="envelope-shadow mt-12">
          <div className="envelope">
            <div className="envelope-back" aria-hidden="true" />
            <div className="envelope-letter flex flex-col items-center pt-[9%]" aria-hidden="true">
              <Monogram className="text-[30px] text-navy" />
              <p className="mt-2 font-script text-[22px] leading-none text-dove">{copy.cover.letter}</p>
            </div>
            <div className="envelope-pocket" aria-hidden="true" />
            <div className="envelope-flap" aria-hidden="true" />
            <button type="button" onClick={open} aria-label={copy.cover.open} className="envelope-seal">
              <SilverSeal id="cover-seal" className="block w-full drop-shadow-[0_6px_8px_rgb(0_0_0/0.35)]" />
            </button>
          </div>
        </div>

        <div className="cover-fade mt-12">
          <GuestName prefix={copy.cover.dear} className="mb-3 font-script text-[30px] leading-tight text-paper" />
          <p className="font-label text-[10.5px] uppercase tracking-[0.4em] text-silver">{copy.cover.tap}</p>
        </div>
      </div>
    </div>
  );
}
