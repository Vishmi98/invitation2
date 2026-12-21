"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_7/actions/rsvp";
import { invitation } from "@/templates/template_7/content/invitation";
import { initialRsvpState, type RsvpState } from "@/templates/template_7/lib/rsvp";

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
      <div className="crimson-rsvp__thanks" role="status">
        <strong>Thank you</strong>
        <span>
          {state.attending === "yes"
            ? "We cannot wait to celebrate this unforgettable day with you."
            : "We will hold you warmly in our hearts on the day."}
        </span>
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
      className="crimson-rsvp__form"
    >
      <div className="crimson-rsvp__honeypot" aria-hidden="true">
        <label htmlFor="crimson-website">Website</label>
        <input id="crimson-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor="crimson-rsvp-name">Full name</label>
      <input
        id="crimson-rsvp-name"
        name="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="As it appears on your invitation"
        autoComplete="name"
        maxLength={80}
        required
      />
      {errors.name && <p className="crimson-rsvp__error">Please enter your name.</p>}

      <fieldset>
        <legend>Will you be joining us?</legend>
        <div className="crimson-rsvp__choices">
          {(["yes", "no"] as const).map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="attending"
                value={value}
                checked={attending === value}
                onChange={() => setAttending(value)}
              />
              <span>{value === "yes" ? "Joyfully accepts" : "Regretfully declines"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {errors.attending && (
        <p className="crimson-rsvp__error">Please let us know if you can attend.</p>
      )}

      {attending === "yes" && (
        <fieldset className="crimson-rsvp__guests">
          <legend>Number of guests</legend>
          <button
            type="button"
            onClick={() => setGuests((count) => Math.max(1, count - 1))}
            disabled={guests <= 1}
            aria-label="Decrease guests"
          >
            &minus;
          </button>
          <output aria-live="polite">{guests}</output>
          <button
            type="button"
            onClick={() => setGuests((count) => Math.min(invitation.rsvp.maxGuests, count + 1))}
            disabled={guests >= invitation.rsvp.maxGuests}
            aria-label="Increase guests"
          >
            +
          </button>
        </fieldset>
      )}

      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />

      {errors.form && (
        <p className="crimson-rsvp__error" role="alert">
          We could not send your reply right now. Please try again.
        </p>
      )}

      <button type="submit" disabled={pending} className="crimson-rsvp__submit">
        {pending ? "Sending…" : "Send confirmation"}
      </button>
    </form>
  );
}
