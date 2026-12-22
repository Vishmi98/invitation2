"use client";

import { useState } from "react";
import { invitation } from "@/templates/template_8/content/invitation";

type Phase = "closed" | "opening" | "open";

export function Cover() {
  const [phase, setPhase] = useState<Phase>("closed");
  if (phase === "open") return null;

  function openInvitation() {
    if (phase !== "closed") return;
    setPhase("opening");
    window.scrollTo(0, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.documentElement.dataset.opened = "";
    }, reducedMotion ? 0 : 700);
    window.setTimeout(() => setPhase("open"), reducedMotion ? 60 : 1100);
  }

  return (
    <div className="editorial-cover" data-phase={phase} role="dialog" aria-modal="true" aria-label="Wedding invitation">
      <div className="editorial-cover__card">
        <span className="editorial-cover__top">The wedding invitation of</span>
        <h1>
          {invitation.couple.bride}
          <i>&amp;</i>
          {invitation.couple.groom}
        </h1>
        <div className="editorial-cover__rule" aria-hidden="true"><span /></div>
        <p>{invitation.event.shortDate}</p>
        <button type="button" onClick={openInvitation} disabled={phase !== "closed"}>
          {phase === "opening" ? "Opening…" : "Open invitation"}
        </button>
      </div>
    </div>
  );
}
