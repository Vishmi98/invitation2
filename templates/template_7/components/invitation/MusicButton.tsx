"use client";

import { invitation } from "@/templates/template_7/content/invitation";
import { toggleMusic, useMusicState } from "@/templates/template_7/lib/audio";

export function MusicButton() {
  const state = useMusicState();
  const music = invitation.audio.music;
  if (!music || state === "unavailable") return null;
  const playing = state === "playing";

  return (
    <button
      type="button"
      className="crimson-music-button"
      onClick={() => toggleMusic(music)}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      title={playing ? "Pause music" : "Play music"}
    >
      {playing ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M9 5v14m6-14v14" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="m9 6 10 6-10 6V6Z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
