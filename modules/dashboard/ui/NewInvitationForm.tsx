"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { InvitationCore } from "@/templates/types/invitation";
import Link from "next/link";

type TemplateOption = {
  slug: string;
  name: string;
  image: string;
  content: InvitationCore;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export default function NewInvitationForm({
  templates,
}: {
  templates: readonly TemplateOption[];
}) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState(templates[0]?.slug ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function createInvitation() {
    const selected = templates.find(
      (template) => template.slug === selectedSlug
    );
    if (!selected) {
      setError("Choose a valid invitation template.");
      return;
    }

    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSlug: selected.slug,
          content: selected.content,
        }),
      });
      const body: unknown = await response.json();

      if (
        !response.ok ||
        !isRecord(body) ||
        !isRecord(body.invitation) ||
        typeof body.invitation.id !== "string"
      ) {
        const message =
          isRecord(body) && typeof body.error === "string"
            ? body.error
            : "Couldn't create the invitation.";
        throw new Error(message);
      }

      router.push(`/dashboard/invitations/${body.invitation.id}/edit`);
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Couldn't create the invitation."
      );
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
        <div className="bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] px-6 py-10 sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
            Create invitation
          </p>
          <h1 className="mt-3 font-script text-[52px] leading-none text-[#5b4a2f] sm:text-[68px]">
            Choose your template
          </h1>
          <p className="mt-4 max-w-xl text-base italic leading-relaxed text-[#6f614c]">
            Choose a style, edit every detail, and publish for free.
          </p>
        </div>

        <div className="p-6 sm:p-10">
          <fieldset disabled={pending}>
            <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a68545]">
              Available templates
            </legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {templates.map((template) => {
                const selected = selectedSlug === template.slug;
                return (
                  <label
                    key={template.slug}
                    className={`cursor-pointer rounded-2xl border p-4 transition ${selected
                        ? "border-[#8a6a2f] bg-[#f8f1e5] shadow-[0_10px_30px_rgba(91,74,47,0.12)]"
                        : "border-[#e1d5be] bg-[#faf6ee]/70 hover:border-[#c6af82]"
                      }`}
                  >
                    <input
                      type="radio"
                      name="template"
                      value={template.slug}
                      checked={selected}
                      onChange={() => setSelectedSlug(template.slug)}
                      className="sr-only"
                    />
                    <div className="grid grid-cols-[92px_1fr] gap-4">
                      <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-white">
                        <Image
                          src={template.image}
                          alt={`${template.name} wedding invitation`}
                          fill
                          sizes="92px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between py-1">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a68545]">
                            Free draft
                          </p>
                          <h2 className="mt-2 text-xl font-semibold text-[#5b4a2f]">
                            {template.name}
                          </h2>
                        </div>
                        <span
                          className={`mt-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${selected
                              ? "bg-[#5b4a2f] text-white"
                              : "bg-[#eee3cc] text-[#765d31]"
                            }`}
                        >
                          {selected ? "Selected" : "Select template"}
                        </span>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={createInvitation}
            disabled={pending || !selectedSlug}
            className="mt-6 h-12 w-full rounded-full bg-[#5b4a2f] px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(91,74,47,0.22)] transition hover:bg-[#433724] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {pending ? "Creating..." : "Create free invitation"}
          </button>

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-[#f8e5df] px-4 py-3 text-sm text-[#7b2f24]">
              {error}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
