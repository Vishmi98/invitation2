"use client";

import { useSyncExternalStore } from "react";

/**
 * Background music. The track starts when the guest lights the candle on the cover (browsers, iOS Safari
 * especially, only allow audio that starts inside a user gesture); the floating button pauses it.
 */

export type MusicState = "idle" | "playing" | "paused" | "unavailable";

let state: MusicState = "idle";
let music: HTMLAudioElement | null = null;
let resumeWhenVisible = false;
const listeners = new Set<() => void>();

function setState(next: MusicState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMusicState(): MusicState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => "idle" as const,
  );
}

function fadeIn(audio: HTMLAudioElement, target: number, ms: number) {
  const steps = 20;
  let step = 0;
  audio.volume = 0;
  const id = setInterval(() => {
    step += 1;
    // iOS ignores volume changes; that's fine, the music just starts at full volume.
    audio.volume = Math.min(target, (target * step) / steps);
    if (step >= steps) clearInterval(id);
  }, ms / steps);
}

function onVisibilityChange() {
  if (!music) return;
  if (document.hidden && !music.paused) {
    music.pause();
    resumeWhenVisible = true;
  } else if (!document.hidden && resumeWhenVisible) {
    resumeWhenVisible = false;
    music.play().catch(() => {});
  }
}

/** Loads and starts the track. Call from a click handler; does nothing if it already started. */
export function startMusic(src: string) {
  if (music) return;
  const track = new Audio(src);
  track.loop = true;
  track.preload = "auto";
  music = track;

  track
    .play()
    .then(() => {
      fadeIn(track, 0.55, 2500);
      setState("playing");
      document.addEventListener("visibilitychange", onVisibilityChange);
    })
    .catch((error: unknown) => {
      music = null;
      // Blocked by the browser's autoplay rules: keep the button so the guest can start it.
      // Anything else (usually a missing file): hide the button rather than leave it doing nothing.
      const blocked = error instanceof DOMException && error.name === "NotAllowedError";
      setState(blocked ? "idle" : "unavailable");
    });
}

/** The floating button: starts the track if needed, otherwise pauses or resumes it. */
export function toggleMusic(src: string) {
  if (!music) {
    startMusic(src);
    return;
  }
  if (music.paused) {
    music
      .play()
      .then(() => setState("playing"))
      .catch(() => {});
  } else {
    music.pause();
    resumeWhenVisible = false;
    setState("paused");
  }
}
