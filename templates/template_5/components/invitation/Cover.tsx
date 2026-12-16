"use client";

import { useState } from "react";
import Image from "next/image";
import { copy } from "@/templates/template_5/content/copy";
import { invitation } from "@/templates/template_5/content/invitation";
import { startMusic } from "@/templates/template_5/lib/audio";
import { GuestName } from "./GuestName";

type Phase = "closed" | "opening" | "open";

export function Cover() {
  const [phase, setPhase] = useState<Phase>("closed");
  if (phase === "open") return null;
  const { event } = invitation;

  function openInvitation() {
    if (phase !== "closed") return;
    setPhase("opening");
    if (invitation.audio.music) startMusic(invitation.audio.music);
    window.scrollTo(0, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealDelay = reducedMotion ? 0 : 1600;
    const closeDelay = reducedMotion ? 50 : 2300;
    setTimeout(() => {
      document.documentElement.dataset.opened = "";
    }, revealDelay);
    setTimeout(() => setPhase("open"), closeDelay);
  }

  return (
    <div
      className="autumn-cover"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      <div className="cover-grain" aria-hidden="true" />

      <div className="cover-layout">

        <div className="cover-envelope-shadow mt-9">
          <div className="seal-envelope">
            <Image
              src="/images/template_5/close.png"
              alt=""
              fill
              priority
              sizes="(max-width: 525px) 82vw, 430px"
              className="envelope-art envelope-art--closed"
            />
            <Image
              src="/images/template_5/open.png"
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 525px) 82vw, 430px"
              className="envelope-art envelope-art--open"
            />
            <span className="envelope-date" aria-hidden="true">
              {`${event.day} ${event.month} ${event.year}`}
            </span>
            <button
              type="button"
              onClick={openInvitation}
              disabled={phase !== "closed"}
              aria-label={copy.cover.open}
              className="envelope-open-button"
            />
          </div>
        </div>

        <div className="mt-8 md:hidden block">
          <p className="font-label text-[0.58rem] uppercase tracking-[0.18em] text-autumn-muted">{copy.cover.dear}</p>
          <GuestName
            fallback={copy.cover.fallback}
            className="mt-1 block font-script text-[1.9rem] leading-tight text-autumn-ink"
          />
          <p className="mt-4 font-label text-[0.58rem] uppercase tracking-[0.24em] text-autumn-rust">{copy.cover.tap}</p>
        </div>
      </div>
    </div>
  );
}
