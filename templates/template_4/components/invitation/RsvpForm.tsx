"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_4/actions/rsvp";
import { copy } from "@/templates/template_4/content/copy";
import { invitation } from "@/templates/template_4/content/invitation";
import { MinusIcon, PlusIcon, SendIcon } from "@/templates/template_4/components/ornaments/icons";
import { Rosette } from "@/templates/template_4/components/ornaments/Rosette";
import { cn } from "@/templates/template_4/lib/reveal";
import { initialRsvpState, type RsvpState } from "@/templates/template_4/lib/rsvp";

const t = copy.rsvp;

const label = "block font-display text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted";
const errorText = "mt-2 text-[15px] italic text-[#9a4f45]";
const stepper =
  "grid size-11 place-items-center rounded-full border border-gold/60 text-evergreen transition hover:border-evergreen disabled:cursor-not-allowed disabled:opacity-35";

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

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(saveRsvp, initialRsvpState);
  // Controlled fields keep their values if the server returns a validation error.
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"" | "yes" | "no">("");
  const [guests, setGuests] = useState(1);
  const max = invitation.rsvp.maxGuests;

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center py-4 text-center" role="status">
        <Rosette className="size-20" />
        <p className="mt-4 font-script text-[54px] leading-tight text-evergreen">{t.thanksTitle}</p>
        <p className="mt-1 max-w-[18rem] text-[18px] italic leading-relaxed text-muted">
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
      className="space-y-7 text-left"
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
        <label htmlFor="rsvp-name" className={label}>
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
          className="mt-1 w-full border-0 border-b border-gold/60 bg-transparent px-0 py-2 text-[20px] text-ink placeholder:text-[17px] placeholder:italic placeholder:text-sage focus:border-evergreen focus:shadow-[0_1px_0_var(--color-evergreen)] focus:outline-none"
        />
        {errors.name && (
          <p id="rsvp-name-error" className={errorText}>
            {t.errName}
          </p>
        )}
      </div>

      <fieldset aria-describedby={errors.attending ? "rsvp-attend-error" : undefined}>
        <legend className={cn(label, "mb-3")}>{t.attend}</legend>
        <div className="space-y-2.5">
          {(["yes", "no"] as const).map((value) => {
            const selected = attending === value;
            return (
              <label
                key={value}
                className={cn(
                  "flex cursor-pointer items-center gap-3.5 border px-4 py-3 transition has-focus-visible:ring-2 has-focus-visible:ring-gold-deep has-focus-visible:ring-offset-2",
                  selected ? "border-evergreen bg-sage-mist/70" : "border-gold/45 hover:border-gold-deep",
                )}
              >
                <input
                  type="radio"
                  name="attending"
                  value={value}
                  checked={selected}
                  onChange={() => setAttending(value)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border",
                    selected ? "border-evergreen" : "border-gold/70",
                  )}
                >
                  {selected && <span className="size-2.5 rounded-full bg-evergreen" />}
                </span>
                <span className={cn("text-[18px] italic", selected ? "text-evergreen" : "text-muted")}>
                  {value === "yes" ? t.yes : t.no}
                </span>
              </label>
            );
          })}
        </div>
        {errors.attending && (
          <p id="rsvp-attend-error" className={errorText}>
            {t.errAttend}
          </p>
        )}
      </fieldset>

      {attending === "yes" && (
        <fieldset>
          <legend className={cn(label, "mb-3")}>{t.guests}</legend>
          <div className="flex items-center justify-center gap-6">
            <button
              type="button"
              className={stepper}
              onClick={() => setGuests((n) => Math.max(1, n - 1))}
              disabled={guests <= 1}
              aria-label={t.fewer}
            >
              <MinusIcon className="size-5" />
            </button>
            <output aria-live="polite" className="w-12 text-center font-display text-[34px] leading-none text-evergreen">
              {guests}
            </output>
            <button
              type="button"
              className={stepper}
              onClick={() => setGuests((n) => Math.min(max, n + 1))}
              disabled={guests >= max}
              aria-label={t.more}
            >
              <PlusIcon className="size-5" />
            </button>
          </div>
        </fieldset>
      )}
      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />

      {errors.form && (
        <p className={cn(errorText, "text-center")} role="alert">
          {t.errForm}
        </p>
      )}

      <button type="submit" className="btn-evergreen w-full py-4" disabled={pending}>
        <SendIcon className="size-4" />
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
