"use client";

import Image from "next/image";
import { useState } from "react";
import { invitation } from "@/templates/template_7/content/invitation";
import { startMusic } from "@/templates/template_7/lib/audio";
import { GuestName } from "./GuestName";

type Phase = "closed" | "opening" | "open";

export function Cover() {
  const [phase, setPhase] = useState<Phase>("closed");
  if (phase === "open") return null;

  function openInvitation() {
    if (phase !== "closed") return;
    setPhase("opening");
    if (invitation.audio.music) startMusic(invitation.audio.music);
    window.scrollTo(0, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealDelay = reducedMotion ? 0 : 950;
    const closeDelay = reducedMotion ? 60 : 1450;
    window.setTimeout(() => {
      document.documentElement.dataset.opened = "";
    }, revealDelay);
    window.setTimeout(() => setPhase("open"), closeDelay);
  }

  return (
    <div
      className="crimson-cover"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label={`${invitation.couple.bride} and ${invitation.couple.groom} wedding invitation envelope`}
    >
      <div className="crimson-cover__envelope">
        <Image
          src="/images/template_7/1.png"
          alt="Dusty rose envelope sealed with a crimson wax seal monogrammed P and C"
          fill
          priority
          sizes="(max-width: 540px) 100vw, 540px"
          className="crimson-cover__image"
        />
        <div className="crimson-cover__vignette" aria-hidden="true" />

        <div className="crimson-cover__guest">
          <span>For</span>
          <strong>
            <GuestName />
          </strong>
        </div>

        {/* Interactive hit area positioned directly over the wax seal */}
        <button
          type="button"
          onClick={openInvitation}
          disabled={phase !== "closed"}
          className="crimson-cover__seal-hit"
          aria-label="Break wax seal and open invitation"
        >
          <span className="crimson-cover__pulse" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={openInvitation}
          disabled={phase !== "closed"}
          className="crimson-cover__cta"
        >
          {phase === "opening" ? "Opening…" : "Tap the seal to open"}
        </button>
      </div>
    </div>
  );
}
