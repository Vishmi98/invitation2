"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function GuestNameFromLink() {
  const raw = useSearchParams().get("to");
  const name = raw?.replace(/\s+/g, " ").trim().slice(0, 60);
  return <>{name || "Our dearest family & friends"}</>;
}

export function GuestName() {
  return (
    <Suspense fallback={<>Our dearest family &amp; friends</>}>
      <GuestNameFromLink />
    </Suspense>
  );
}
