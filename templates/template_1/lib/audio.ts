"use client";

import { useSyncExternalStore } from "react";

/**
 * Background-music controller for the floating music button. There is no opening cover, so the
 * track is created on the guest's first tap: browsers (iOS Safari especially) only allow audio
 * that starts inside a user gesture.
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

function start(src: string) {
  const track = new Audio(src);
  track.loop = true;
  track.preload = "auto";
  music = track;

  track
    .play()
    .then(() => {
      fadeIn(track, 0.55, 2000);
      setState("playing");
      document.addEventListener("visibilitychange", onVisibilityChange);
    })
    .catch(() => {
      // Missing file or a blocked play: hide the button rather than leave it doing nothing.
      music = null;
      setState("unavailable");
    });
}

/** Call from the button's click handler. The first call loads and starts the track. */
export function toggleMusic(src: string) {
  if (!music) {
    start(src);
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
