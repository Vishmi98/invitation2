"use client";

import { useState } from "react";
import { invitation } from "@/templates/template_6/content/invitation";
import { GuestName } from "./GuestName";

export function Cover() {
  const [opening, setOpening] = useState(false);
  const [open, setOpen] = useState(false);

  function openInvitation() {
    if (opening || open) return;
    setOpening(true);
    window.scrollTo(0, 0);
    window.setTimeout(() => {
      document.documentElement.dataset.opened = "";
    }, 500);
    window.setTimeout(() => setOpen(true), 1100);
  }

  if (open) return null;

  return (
    <div className="forest-cover" data-opening={opening ? "true" : "false"} role="dialog" aria-modal="true">
      <div className="forest-cover__wash" />
      <div className="forest-cover__frame">
        <p className="forest-cover__eyebrow">You are invited</p>
        <p className="forest-cover__script">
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
        <button type="button" onClick={openInvitation} disabled={opening} className="forest-cover__button">
          <span>{opening ? "Opening…" : "Open invitation"}</span>
        </button>
      </div>
    </div>
  );
}
