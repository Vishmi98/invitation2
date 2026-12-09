"use client";

import { copy } from "@/templates/template_3/content/copy";
import { SpeakerIcon } from "@/templates/template_3/components/ornaments/icons";
import { toggleMusic, useMusicState } from "@/templates/template_3/lib/audio";
import { cn } from "@/templates/template_3/lib/reveal";

/** Round music toggle in the header. The music itself starts when the envelope is opened. */
export function MusicButton({ src }: { src: string }) {
  const state = useMusicState();
  if (state === "unavailable") return null;
  const playing = state === "playing";

  return (
    <button
      type="button"
      onClick={() => toggleMusic(src)}
      aria-label={playing ? copy.music.off : copy.music.on}
      aria-pressed={playing}
      className={cn(
        "grid size-10 place-items-center rounded-full border text-navy transition hover:border-navy",
        playing ? "border-navy/60 bg-paper" : "border-silver",
      )}
    >
      <SpeakerIcon muted={!playing} className="size-[18px]" />
    </button>
  );
}
