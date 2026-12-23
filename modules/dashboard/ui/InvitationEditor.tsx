
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { InvitationCore } from "@/templates/types/invitation";
import InvitationForm from "./InvitationForm";

type Props = {
  id: string;
  content: InvitationCore;
  status: "draft" | "published";
  slug?: string;
  templateName: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function generateSlug(bride: unknown, groom: unknown): string {
  function getName(value: unknown): string {
    if (typeof value === "string") return value;

    if (
      typeof value === "object" &&
      value !== null &&
      "en" in value &&
      typeof value.en === "string"
    ) {
      return value.en;
    }

    return "";
  }

  const brideName = getName(bride).trim().split(/\s+/)[0] ?? "";
  const groomName = getName(groom).trim().split(/\s+/)[0] ?? "";

  return [brideName, groomName]
    .filter(Boolean)
    .join("-")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function InvitationEditor({
  id,
  content,
  status,
  slug,
  templateName,
}: Props) {
  const router = useRouter();

  const [formContent, setFormContent] = useState(content);
  const [slugValue, setSlugValue] = useState(
    slug || generateSlug(content.couple.bride, content.couple.groom)
  );

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    Boolean(slug)
  );

  const [currentStatus, setCurrentStatus] = useState(status);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function sendUpdate(
    body: Record<string, unknown>
  ): Promise<Record<string, unknown>> {
    const response = await fetch(`/api/invitations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const responseBody: unknown = await response.json();

    if (
      !response.ok ||
      !isRecord(responseBody) ||
      !isRecord(responseBody.invitation)
    ) {
      const errorMessage =
        isRecord(responseBody) &&
          typeof responseBody.error === "string"
          ? responseBody.error
          : "Couldn't update the invitation.";

      throw new Error(errorMessage);
    }

    return responseBody.invitation;
  }

  async function saveDraft() {
    setPending(true);
    setError("");
    setMessage("");

    try {
      await sendUpdate({
        content: formContent,
      });

      setMessage("Your invitation has been saved successfully.");
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Couldn't save the invitation."
      );
    } finally {
      setPending(false);
    }
  }

  async function publish() {
    setPending(true);
    setError("");
    setMessage("");

    try {
      const body: Record<string, unknown> = {
        content: formContent,
        status: "published",
      };

      if (slugValue.trim()) {
        body.slug = slugValue.trim();
      }

      const invitation = await sendUpdate(body);

      setCurrentStatus("published");

      if (typeof invitation.slug === "string") {
        setSlugValue(invitation.slug);
      }

      setMessage("Your invitation has been published for free.");

      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Couldn't publish the invitation."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">

      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e8dcc3] bg-[#fffdf8] px-5 py-2.5 text-sm font-semibold text-[#5b4a2f] shadow-sm transition hover:border-[#c6af82] hover:bg-[#f8f1e5]"
      >
        <span aria-hidden="true">←</span>
        Back to Dashboard
      </Link>

      <section className="overflow-hidden rounded-[2rem] border border-[#e8dcc3] bg-[#fffdf8]/95 shadow-[0_28px_90px_rgba(91,74,47,0.16)]">

        {/* Header */}
        <div className="bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] px-6 py-10 sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
            Edit {templateName}
          </p>

          <h1 className="mt-3 font-script text-[52px] leading-none text-[#5b4a2f] sm:text-[68px]">
            Every special detail
          </h1>

          <p className="mt-4 max-w-xl text-base italic leading-relaxed text-[#6f614c]">
            Personalize your wedding invitation by filling in the
            details below.
          </p>
        </div>

        <div className="space-y-7 p-6 sm:p-10">

          {/* Status and Preview */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="rounded-full bg-[#eee3cc] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#765d31]">
              {currentStatus}
            </span>

            <Link
              href={`/dashboard/invitations/${id}/preview`}
              className="text-sm font-semibold text-[#8a6a2f] underline-offset-4 hover:underline"
            >
              Preview invitation →
            </Link>
          </div>

          {/* Invitation Form */}
          <InvitationForm
            content={content}
            onChange={(updatedContent) => {
              setFormContent(updatedContent);

              if (!slugManuallyEdited) {
                setSlugValue(
                  generateSlug(
                    updatedContent.couple.bride,
                    updatedContent.couple.groom
                  )
                );
              }
            }}
          />

          {/* Public Slug */}
          <section className="rounded-2xl border border-[#e8dcc3] bg-[#fffdf8] p-5 sm:p-7">
            <h2 className="font-serif text-2xl text-[#5b4a2f]">
              Your Public Invitation Link
            </h2>

            <p className="mb-5 mt-1 text-sm text-[#8a7b65]">
              Choose a memorable link for sharing your invitation.
            </p>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#7d6131]">
                Invitation Slug
              </span>

              <input
                value={slugValue}
                onChange={(event) => {
                  setSlugManuallyEdited(true);
                  setSlugValue(event.target.value);
                }}
                placeholder="anushka-dilshan"
                className="h-12 w-full rounded-xl border border-[#d7c5a5] bg-white px-4 text-base text-[#4a3f2e] outline-none focus:border-[#b08d4c] focus:ring-4 focus:ring-[#b08d4c]/15"
              />
            </label>
          </section>

          {/* Messages */}
          {message && (
            <p
              role="status"
              className="rounded-xl bg-[#dcebd9] px-4 py-3 text-sm text-[#3f6339]"
            >
              {message}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-[#f8e5df] px-4 py-3 text-sm text-[#7b2f24]"
            >
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-[#e8dcc3] pt-6">
            <button
              type="button"
              onClick={saveDraft}
              disabled={pending}
              className="h-12 rounded-full border border-[#d7c5a5] bg-white px-6 text-sm font-semibold text-[#5b4a2f] transition hover:bg-[#faf6ee] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Saving..." : "Save Draft"}
            </button>

            <button
              type="button"
              onClick={publish}
              disabled={pending}
              className="h-12 rounded-full bg-[#5b4a2f] px-7 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(91,74,47,0.22)] transition hover:bg-[#76603e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Please wait..." : "Publish Invitation"}
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}
