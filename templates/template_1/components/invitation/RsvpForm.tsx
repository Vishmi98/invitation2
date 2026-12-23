"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_1/actions/rsvp";
import { copy } from "@/templates/template_1/content/copy";
import { Floret } from "@/templates/template_1/components/ornaments/Floret";
import { cn } from "@/templates/template_1/lib/reveal";
import { initialRsvpState, type RsvpState } from "@/templates/template_1/lib/rsvp";

const t = copy.rsvp;

/**
 * A dropped connection or a server timeout makes the action call throw, and an action that
 * throws takes the whole page down to the error boundary. Show the "try again" message instead.
 */
async function saveRsvp(prev: RsvpState, formData: FormData): Promise<RsvpState> {
  try {
    return await submitRsvp(prev, formData);
  } catch {
    return { status: "error", errors: { form: true } };
  }
}

async function savePublicRsvp(
  invitationId: string,
  formData: FormData
): Promise<RsvpState> {
  const name = String(formData.get("name") ?? "").trim();
  const attending = formData.get("attending");
  const errors: { name?: boolean; attending?: boolean } = {};
  const attendingValue =
    attending === "yes" || attending === "no" ? attending : null;

  if (name.length < 2) errors.name = true;
  if (attendingValue === null) errors.attending = true;
  if (errors.name || errors.attending) return { status: "error", errors };
  if (attendingValue === null) return { status: "error", errors: { attending: true } };

  try {
    const response = await fetch(`/api/invitations/${invitationId}/rsvp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        attending: attendingValue,
        guestCount: Number(formData.get("guests")),
        invitedAs: formData.get("invitedAs") ?? "",
      }),
    });
    if (!response.ok) return { status: "error", errors: { form: true } };
    return { status: "success", attending: attendingValue };
  } catch {
    return { status: "error", errors: { form: true } };
  }
}

export function RsvpForm({
  maxGuests,
  invitationId,
}: {
  maxGuests: number;
  invitationId?: string;
}) {
  const [state, formAction, pending] = useActionState(
    async (prev: RsvpState, formData: FormData) =>
      invitationId
        ? savePublicRsvp(invitationId, formData)
        : saveRsvp(prev, formData),
    initialRsvpState
  );
  // Controlled fields keep their values if the server returns a validation error.
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"" | "yes" | "no">("");
  const [guests, setGuests] = useState(1);
  const max = maxGuests;

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center py-6 text-center" role="status">
        <Floret className="size-12 text-petal" />
        <p className="mt-3 font-script text-6xl leading-tight text-petal-deep">{t.thanksTitle}</p>
        <p className="mt-2 max-w-[20rem] text-xl italic leading-relaxed">
          {state.attending === "yes" ? t.thanksYes : t.thanksNo}
        </p>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? state.errors : {};
  // A field's error disappears as soon as the guest fixes it, without waiting for a resubmit.
  const errors = {
    name: serverErrors.name && name.trim().length < 2,
    attending: serverErrors.attending && !attending,
    form: serverErrors.form,
  };

  return (
    <form
      noValidate
      className="mt-8 space-y-8"
      action={(formData) => {
        formData.set("invitedAs", new URLSearchParams(window.location.search).get("to") ?? "");
        formAction(formData);
      }}
    >
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="rsvp-website">Website</label>
        <input id="rsvp-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="rsvp-name" className="field-label">
          {t.name}
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          autoComplete="name"
          maxLength={80}
          required
          aria-invalid={errors.name || undefined}
          aria-describedby={errors.name ? "rsvp-name-error" : undefined}
          className="field-input"
        />
        {errors.name && (
          <p id="rsvp-name-error" className="field-error">
            {t.errName}
          </p>
        )}
      </div>

      <fieldset aria-describedby={errors.attending ? "rsvp-attend-error" : undefined}>
        <legend className="field-label mb-3">{t.attend}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["yes", "no"] as const).map((value) => (
            <label key={value} className={cn("choice", attending === value && "choice-checked")}>
              <input
                type="radio"
                name="attending"
                value={value}
                checked={attending === value}
                onChange={() => setAttending(value)}
                className="sr-only"
              />
              <Floret
                className={cn(
                  "size-5 transition-colors",
                  attending === value ? "text-petal-deep" : "text-petal-soft",
                )}
              />
              {value === "yes" ? t.yes : t.no}
            </label>
          ))}
        </div>
        {errors.attending && (
          <p id="rsvp-attend-error" className="field-error">
            {t.errAttend}
          </p>
        )}
      </fieldset>

      {attending === "yes" && (
        <div className="text-center">
          <p id="rsvp-guests-label" className="field-label mb-3">
            {t.guests}
          </p>
          <div className="stepper" role="group" aria-labelledby="rsvp-guests-label">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              aria-label={t.decrease}
            >
              −
            </button>
            <output aria-live="polite" className="text-4xl italic text-petal-deep tabular-nums">
              {guests}
            </output>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(max, g + 1))}
              disabled={guests >= max}
              aria-label={t.increase}
            >
              +
            </button>
          </div>
        </div>
      )}
      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />

      {errors.form && (
        <p className="field-error text-center" role="alert">
          {t.errForm}
        </p>
      )}

      <div className="text-center">
        <button type="submit" className="btn btn-primary min-w-[12rem]" disabled={pending}>
          {pending ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
