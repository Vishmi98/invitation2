"use client";

import { useSyncExternalStore } from "react";

export type MusicState = "idle" | "playing" | "paused" | "unavailable";

let state: MusicState = "idle";
let music: HTMLAudioElement | null = null;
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
  return useSyncExternalStore(subscribe, () => state, () => "idle");
}

export function startMusic(src: string) {
  if (music) return;
  const track = new Audio(src);
  track.loop = true;
  track.preload = "auto";
  music = track;
  track
    .play()
    .then(() => setState("playing"))
    .catch((error: unknown) => {
      music = null;
      setState(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "idle"
          : "unavailable",
      );
    });
}

export function toggleMusic(src: string) {
  if (!music) {
    startMusic(src);
    return;
  }
  if (music.paused) {
    music
      .play()
      .then(() => setState("playing"))
      .catch(() => setState("unavailable"));
  } else {
    music.pause();
    setState("paused");
  }
}
