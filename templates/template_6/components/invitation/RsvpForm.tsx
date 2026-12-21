"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_6/actions/rsvp";
import { invitation } from "@/templates/template_6/content/invitation";
import { initialRsvpState, type RsvpState } from "@/templates/template_6/lib/rsvp";

async function saveRsvp(previous: RsvpState, formData: FormData): Promise<RsvpState> {
  try {
    return await submitRsvp(previous, formData);
  } catch {
    return { status: "error", errors: { form: true } };
  }
}

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(saveRsvp, initialRsvpState);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"" | "yes" | "no">("");
  const [guests, setGuests] = useState(1);

  if (state.status === "success") {
    return (
      <div className="forest-rsvp__thanks" role="status">
        <strong>Thank you</strong>
        <span>{state.attending === "yes" ? "We look forward to celebrating with you." : "We will be thinking of you on the day."}</span>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};

  return (
    <form
      action={(formData) => {
        formData.set("invitedAs", new URLSearchParams(window.location.search).get("to") ?? "");
        formAction(formData);
      }}
      noValidate
      className="forest-rsvp__form"
    >
      <div className="forest-rsvp__honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="rsvp-name">Your name</label>
      <input
        id="rsvp-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="As it appears on your invitation"
        autoComplete="name"
        maxLength={80}
        required
      />
      {errors.name && <p className="forest-rsvp__error">Please enter your name.</p>}

      <fieldset>
        <legend>Will you be joining us?</legend>
        <div className="forest-rsvp__choices">
          {(["yes", "no"] as const).map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="attending"
                value={value}
                checked={attending === value}
                onChange={() => setAttending(value)}
              />
              <span>{value === "yes" ? "Happily accepts" : "Regretfully declines"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {errors.attending && <p className="forest-rsvp__error">Please choose whether you can join us.</p>}

      {attending === "yes" && (
        <fieldset className="forest-rsvp__guests">
          <legend>Places requested</legend>
          <button type="button" onClick={() => setGuests((count) => Math.max(1, count - 1))} disabled={guests <= 1}>−</button>
          <output>{guests}</output>
          <button
            type="button"
            onClick={() => setGuests((count) => Math.min(invitation.rsvp.maxGuests, count + 1))}
            disabled={guests >= invitation.rsvp.maxGuests}
          >
            +
          </button>
        </fieldset>
      )}
      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />
      {errors.form && <p className="forest-rsvp__error" role="alert">We could not send your reply. Please try again.</p>}
      <button type="submit" disabled={pending}>{pending ? "Sending…" : "Send my reply"}</button>
    </form>
  );
}
