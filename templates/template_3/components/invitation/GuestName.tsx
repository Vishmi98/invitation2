"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Props = { prefix: string; className?: string };

function NameFromLink({ prefix, className }: Props) {
  const raw = useSearchParams().get("to");
  const name = raw?.replace(/\s+/g, " ").trim().slice(0, 60);
  if (!name) return null;
  return (
    <p className={className}>
      {prefix} {name}
    </p>
  );
}

/**
 * "Dear Mr & Mrs Silva" from the share link (`/templates/template_3?to=Mr%20%26%20Mrs%20Silva`);
 * nothing without it. Wrapped in Suspense so the rest of the page stays statically prerendered.
 */
export function GuestName(props: Props) {
  return (
    <Suspense fallback={null}>
      <NameFromLink {...props} />
    </Suspense>
  );
}
