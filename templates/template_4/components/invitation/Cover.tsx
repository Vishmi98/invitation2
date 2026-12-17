"use client";

import Image from "next/image";
import { useState } from "react";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { startMusic } from "@/templates/template_4/lib/audio";
import { Candle } from "./Candle";
import { GuestName } from "./GuestName";

type Phase = "unlit" | "lit" | "opening" | "open";

/** The chapel window around the candle: a gold arch with a rose window and white roses (transparent PNG). */
const WINDOW_ART = "/images/template_4/cover_bg.png";

/**
 * Full-screen opening: a candle inside a chapel window at dusk. Tapping the candle starts the
 * music and lights it, the gold window brightens, then warm light fills the screen and the
 * invitation appears. Hidden entirely when JavaScript is off.
 */
export function Cover() {
  const [phase, setPhase] = useState<Phase>("unlit");
  if (phase === "open") return null;

  const { couple, event } = invitation;

  function light() {
    if (phase !== "unlit") return;
    setPhase("lit");
    if (invitation.audio.music) startMusic(invitation.audio.music);
    window.scrollTo(0, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [bloom, reveal, done] = reduced ? [0, 0, 60] : [1300, 2300, 3150];
    setTimeout(() => setPhase((p) => (p === "lit" ? "opening" : p)), bloom);
    setTimeout(() => (document.documentElement.dataset.opened = ""), reveal);
    setTimeout(() => setPhase("open"), done);
  }

  return (
    <div
      className="cover fixed inset-0 z-50 overflow-hidden"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="cover-fade">
          <p className="font-display text-[10.5px] uppercase tracking-[0.42em] text-gold-light/80">{copy.cover.wedding}</p>
          <h2 id="cover-title" className="mt-4 font-display text-[28px] uppercase leading-tight tracking-[0.2em] text-ivory">
            <span className="block">{couple.bride}</span>
            <span className="-my-1 block font-script text-[46px] normal-case leading-[1.1] tracking-normal text-gold-light">
              &amp;
            </span>
            <span className="block">{couple.groom}</span>
          </h2>
          <p className="mt-3 font-display text-[11.5px] tracking-[0.38em] text-gold-light/80">{event.shortDate}</p>
        </div>

        <div className="relative mt-6 aspect-[1122/1402] w-[min(74vw,300px,40dvh)]">
          <span aria-hidden="true" className="cover-halo" />
          <Image
            src={WINDOW_ART}
            alt=""
            fill
            priority
            sizes="(max-width: 480px) 74vw, 300px"
            className="cover-window object-contain"
          />
          <button type="button" onClick={light} aria-label={copy.cover.open} className="candle-button">
            <Candle />
            <span aria-hidden="true" className="cover-bloom" />
          </button>
        </div>

        <div className="cover-fade mt-7">
          <GuestName prefix={copy.cover.dear} className="mb-2 font-script text-[30px] leading-tight text-ivory" />
          <p className="font-display text-[10px] uppercase tracking-[0.36em] text-gold-light/80">{copy.cover.tap}</p>
        </div>
      </div>
    </div>
  );
}
