"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_5/actions/rsvp";
import { copy } from "@/templates/template_5/content/copy";
import { invitation } from "@/templates/template_5/content/invitation";
import { initialRsvpState, type RsvpState } from "@/templates/template_5/lib/rsvp";

const t = copy.rsvp;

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
  const maxGuests = invitation.rsvp.maxGuests;

  if (state.status === "success") {
    return (
      <div className="py-5 text-center" role="status">
        <p className="font-script text-5xl text-autumn-rust">{t.thanksTitle}</p>
        <p className="mt-2 text-lg italic text-autumn-muted">
          {state.attending === "yes" ? t.thanksYes : t.thanksNo}
        </p>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? state.errors : {};
  const errors = {
    name: serverErrors.name && name.trim().length < 2,
    attending: serverErrors.attending && !attending,
    form: serverErrors.form,
  };

  return (
    <form
      noValidate
      className="space-y-7"
      action={(formData) => {
        formData.set("invitedAs", new URLSearchParams(window.location.search).get("to") ?? "");
        formAction(formData);
      }}
    >
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="rsvp-website">Website</label>
        <input id="rsvp-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="rsvp-name" className="font-label text-[0.62rem] uppercase tracking-[0.16em] text-autumn-muted">
          {t.name}
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.namePlaceholder}
          autoComplete="name"
          maxLength={80}
          required
          aria-invalid={errors.name || undefined}
          aria-describedby={errors.name ? "rsvp-name-error" : undefined}
          className="rsvp-input"
        />
        {errors.name && <p id="rsvp-name-error" className="rsvp-error mt-2">{t.errName}</p>}
      </div>

      <fieldset aria-describedby={errors.attending ? "rsvp-attend-error" : undefined}>
        <legend className="font-label text-[0.62rem] uppercase tracking-[0.16em] text-autumn-muted">{t.attend}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {(["yes", "no"] as const).map((value) => (
            <label className="rsvp-choice" key={value}>
              <input
                type="radio"
                name="attending"
                value={value}
                checked={attending === value}
                onChange={() => setAttending(value)}
              />
              <span className="italic">{value === "yes" ? t.yes : t.no}</span>
            </label>
          ))}
        </div>
        {errors.attending && <p id="rsvp-attend-error" className="rsvp-error mt-2">{t.errAttend}</p>}
      </fieldset>

      {attending === "yes" && (
        <fieldset>
          <legend className="text-center font-label text-[0.62rem] uppercase tracking-[0.16em] text-autumn-muted">
            {t.guests}
          </legend>
          <div className="mt-3 flex items-center justify-center gap-5">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-autumn-rust/40 text-autumn-rust disabled:opacity-40"
              onClick={() => setGuests((count) => Math.max(1, count - 1))}
              disabled={guests <= 1}
              aria-label={t.fewer}
            >
              −
            </button>
            <output aria-live="polite" className="w-8 text-center font-display text-3xl text-autumn-rust">
              {guests}
            </output>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-autumn-rust/40 text-autumn-rust disabled:opacity-40"
              onClick={() => setGuests((count) => Math.min(maxGuests, count + 1))}
              disabled={guests >= maxGuests}
              aria-label={t.more}
            >
              +
            </button>
          </div>
        </fieldset>
      )}
      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />

      {errors.form && <p className="rsvp-error text-center" role="alert">{t.errForm}</p>}

      <button type="submit" className="autumn-button w-full" disabled={pending}>
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
