"use client";

import { useActionState, useState } from "react";
import { submitRsvp } from "@/templates/template_3/actions/rsvp";
import { copy } from "@/templates/template_3/content/copy";
import { invitation } from "@/templates/template_3/content/invitation";
import { SendIcon } from "@/templates/template_3/components/ornaments/icons";
import { SilverSeal } from "@/templates/template_3/components/ornaments/SilverSeal";
import { cn } from "@/templates/template_3/lib/reveal";
import { initialRsvpState, type RsvpState } from "@/templates/template_3/lib/rsvp";

const t = copy.rsvp;

const label = "block font-label text-[10.5px] font-medium uppercase tracking-[0.22em] text-dove";
const errorText = "mt-2 text-[15px] italic text-[#9a4f4f]";
/** A round or pill choice built on a hidden radio input. */
const choice = (selected: boolean) =>
  cn(
    "cursor-pointer border transition has-focus-visible:ring-2 has-focus-visible:ring-navy has-focus-visible:ring-offset-2",
    selected ? "border-navy bg-navy text-paper" : "border-silver hover:border-navy",
  );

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
        <SilverSeal id="thanks-seal" className="w-20 drop-shadow-[0_8px_12px_rgb(22_31_51/0.3)]" />
        <p className="mt-4 font-script text-[52px] leading-tight text-navy">{t.thanksTitle}</p>
        <p className="mt-1 max-w-[18rem] text-[18px] italic leading-relaxed text-dove">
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
          className="mt-1 w-full border-0 border-b border-silver bg-transparent px-0 py-2 text-[20px] text-ink placeholder:text-[17px] placeholder:italic placeholder:text-silver-deep focus:border-navy focus:shadow-[0_1px_0_var(--color-navy)] focus:outline-none"
        />
        {errors.name && (
          <p id="rsvp-name-error" className={errorText}>
            {t.errName}
          </p>
        )}
      </div>

      <fieldset aria-describedby={errors.attending ? "rsvp-attend-error" : undefined}>
        <legend className={cn(label, "mb-3")}>{t.attend}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["yes", "no"] as const).map((value) => (
            <label
              key={value}
              className={cn(
                "flex min-h-12 items-center justify-center rounded-full px-3 py-2.5 text-center text-[17px] italic leading-snug",
                choice(attending === value),
                attending !== value && "text-dove",
              )}
            >
              <input
                type="radio"
                name="attending"
                value={value}
                checked={attending === value}
                onChange={() => setAttending(value)}
                className="sr-only"
              />
              {value === "yes" ? t.yes : t.no}
            </label>
          ))}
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
          <div className="flex flex-wrap justify-center gap-2">
            {Array.from({ length: max }, (_, k) => k + 1).map((n) => (
              <label
                key={n}
                className={cn(
                  "grid size-10 place-items-center rounded-full font-display text-[19px] leading-none",
                  choice(guests === n),
                  guests !== n && "text-navy",
                )}
              >
                <input
                  type="radio"
                  name="guest-count"
                  value={n}
                  checked={guests === n}
                  onChange={() => setGuests(n)}
                  className="sr-only"
                />
                {n}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <input type="hidden" name="guests" value={attending === "yes" ? guests : 0} />

      {errors.form && (
        <p className={cn(errorText, "text-center")} role="alert">
          {t.errForm}
        </p>
      )}

      <button type="submit" className="btn-navy w-full py-4" disabled={pending}>
        <SendIcon className="size-4" />
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
