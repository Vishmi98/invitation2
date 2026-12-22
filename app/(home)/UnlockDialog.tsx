"use client";

import { Suspense, useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { protectedTargets } from "@/templates";
import { unlockTemplate, type UnlockState } from "./actions/unlock";

const ERRORS = {
  wrong: "That code isn't right. Please try again.",
  busy: "Too many tries. Please wait a few minutes, then try again.",
  unavailable: "We couldn't check the code just now. Please try again in a moment.",
} as const;

const initialState: UnlockState = { status: "idle" };

type FormProps = { slug: string; name: string; next: string; onCancel: () => void };

function UnlockForm({ slug, name, next, onCancel }: FormProps) {
  const [state, formAction, pending] = useActionState(unlockTemplate, initialState);
  const input = useRef<HTMLInputElement>(null);
  const error = state.status === "error" ? state.error : null;
  const opening = state.status === "ok";

  useEffect(() => {
    // Templates have their own root layouts, so open them with a full page load.
    if (state.status === "ok") window.location.assign(state.href);
    if (state.status === "error") input.current?.focus();
  }, [state]);

  return (
    <div className="px-7 pb-7 pt-9 text-center sm:px-9">
      <span className="mx-auto grid size-14 place-items-center rounded-full border border-[#e8dcc3] bg-white text-[#a68545] shadow-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className="size-6" aria-hidden="true">
          <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" />
        </svg>
      </span>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a68545]">Private access</p>
      <h2 id="unlock-title" className="mt-1 font-script text-5xl leading-tight text-[#5b4a2f]">
        {name}
      </h2>
      <p className="mt-2 text-lg italic leading-snug text-[#5f5547]">
        This page is protected. Enter the security code to view it.
      </p>

      <form action={formAction} className="mt-6 text-left">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="next" value={next} />
        <label htmlFor="unlock-code" className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f]">
          Security code
        </label>
        <input
          ref={input}
          id="unlock-code"
          name="code"
          type="password"
          required
          maxLength={200}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "unlock-error" : undefined}
          className="mt-2 w-full rounded-xl border border-[#e0d3b8] bg-white px-4 py-3 text-lg text-[#3f3a33] focus:border-[#b08d4c] focus:outline-none focus:ring-2 focus:ring-[#b08d4c]/30"
        />
        {error && (
          <p id="unlock-error" role="alert" className="mt-2 text-base italic text-[#9a4f4f]">
            {ERRORS[error]}
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-[#d9c9a6] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6a2f] transition hover:bg-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending || opening}
            className="rounded-full bg-[#5b4a2f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#faf6ee] shadow-md shadow-[#5b4a2f]/25 transition hover:bg-[#4a3c26] disabled:cursor-progress disabled:opacity-70"
          >
            {pending ? "Checking…" : opening ? "Opening…" : "Unlock →"}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Opens whenever the address has ?unlock=<slug> for a protected destination. */
function Popup() {
  const params = useSearchParams();
  const target = protectedTargets.find((item) => item.slug === params.get("unlock"));
  const next = params.get("next") ?? "";
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (target && element && !element.open) element.showModal();
  }, [target]);

  if (!target) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="unlock-title"
      // Closing (Cancel, Escape or a tap outside) takes ?unlock= off the address again.
      onClose={() => history.replaceState(null, "", "/")}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      className="m-auto w-[min(92vw,26rem)] rounded-[1.75rem] border border-[#e8dcc3] bg-[#faf6ee] p-0 font-serif text-[#3f3a33] shadow-2xl shadow-[#3f3a33]/30 backdrop:bg-[#2f2a22]/55 backdrop:backdrop-blur-sm"
    >
      <UnlockForm key={target.slug} slug={target.slug} name={target.name} next={next} onCancel={() => dialog.current?.close()} />
    </dialog>
  );
}

/** The security-code popup. Suspense keeps the rest of the home page prerendered. */
export function UnlockDialog() {
  return (
    <Suspense fallback={null}>
      <Popup />
    </Suspense>
  );
}
