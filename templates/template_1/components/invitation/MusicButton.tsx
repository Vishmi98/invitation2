"use client";

import { copy } from "@/templates/template_1/content/copy";
import { MusicIcon } from "@/templates/template_1/components/ornaments/icons";
import { toggleMusic, useMusicState } from "@/templates/template_1/lib/audio";
import { cn } from "@/templates/template_1/lib/reveal";

/** Floating music toggle. The first tap loads and starts the track. */
export function MusicButton({ src }: { src: string }) {
  const state = useMusicState();
  if (state === "unavailable") return null;
  const playing = state === "playing";

  return (
    <button
      type="button"
      onClick={() => toggleMusic(src)}
      className={cn(
        "music-btn fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 sm:bottom-6 sm:right-6",
        playing && "is-playing",
      )}
      aria-label={playing ? copy.music.off : copy.music.on}
      aria-pressed={playing}
    >
      <MusicIcon muted={!playing} className="size-5" />
    </button>
  );
}
