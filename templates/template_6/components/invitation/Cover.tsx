"use client";

import { useState } from "react";
import { invitation } from "@/templates/template_6/content/invitation";
import { startMusic } from "@/templates/template_6/lib/audio";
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
    const revealDelay = reducedMotion ? 0 : 1600;
    const closeDelay = reducedMotion ? 50 : 2300;
    window.setTimeout(() => {
      document.documentElement.dataset.opened = "";
    }, revealDelay);
    window.setTimeout(() => setPhase("open"), closeDelay);
  }

  return (
    <div
      className="forest-cover"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="forest-cover-title"
    >
      <div className="forest-cover__wash" />
      <div className="forest-cover__frame">
        <p className="forest-cover__eyebrow">You are invited</p>
        <p id="forest-cover-title" className="forest-cover__script">
          {invitation.couple.bride}
          <span>&amp;</span>
          {invitation.couple.groom}
        </p>
        <p className="forest-cover__message">
          Join us for a celebration of love,
          <br />
          laughter and happily ever after.
        </p>
        <div className="forest-cover__guest">
          <span>For</span>
          <strong><GuestName /></strong>
        </div>
        <button
          type="button"
          onClick={openInvitation}
          disabled={phase !== "closed"}
          className="forest-cover__button"
        >
          <span>{phase === "opening" ? "Opening…" : "Open invitation"}</span>
        </button>
      </div>
    </div>
  );
}
