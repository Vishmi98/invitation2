"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

type Props = { fallback?: ReactNode; className?: string };

function GuestNameFromLink({ fallback, className }: Props) {
  const raw = useSearchParams().get("to");
  const name = raw?.replace(/\s+/g, " ").trim().slice(0, 60);
  return <span className={className}>{name || fallback}</span>;
}

export function GuestName({ fallback = null, className }: Props) {
  return (
    <Suspense fallback={<span className={className}>{fallback}</span>}>
      <GuestNameFromLink fallback={fallback} className={className} />
    </Suspense>
  );
}
