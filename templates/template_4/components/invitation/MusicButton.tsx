"use client";

import { copy } from "@/templates/template_4/content/copy";
import { SpeakerIcon } from "@/templates/template_4/components/ornaments/icons";
import { toggleMusic, useMusicState } from "@/templates/template_4/lib/audio";
import { cn } from "@/templates/template_4/lib/reveal";

/** Round music toggle at the end of the dock. The music itself starts when the candle is lit. */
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
        "ml-1 grid size-11 shrink-0 place-items-center rounded-full text-ivory transition",
        playing ? "bg-evergreen ring-2 ring-gold-light/70 ring-offset-2 ring-offset-paper" : "bg-moss hover:bg-evergreen",
      )}
    >
      <SpeakerIcon muted={!playing} className="size-[18px]" />
    </button>
  );
}
