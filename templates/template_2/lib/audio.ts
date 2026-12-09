"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny audio controller shared by the cover (which starts the music) and the
 * floating music button (which toggles it).
 */

export type MusicState = "idle" | "playing" | "paused" | "unavailable";

let state: MusicState = "idle";
let music: HTMLAudioElement | null = null;
let introAudio: HTMLAudioElement | null = null;
let resumeWhenVisible = false;
let handoffTimeout: ReturnType<typeof setTimeout> | null = null;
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
  const tracks = [introAudio, music].filter((track) => track !== null);
  if (document.hidden && tracks.some((track) => !track.paused)) {
    tracks.forEach((track) => track.pause());
    if (handoffTimeout) clearTimeout(handoffTimeout);
    resumeWhenVisible = true;
  } else if (!document.hidden && resumeWhenVisible) {
    resumeWhenVisible = false;
    if (state !== "paused") playTracks();
  }
}

function playTracks() {
  const intro = introAudio;
  if (intro && !intro.ended) {
    intro.play().catch(() => {
      if (introAudio === intro) introAudio = null;
      if (state === "playing" && !music) setState("unavailable");
    });
  }

  const track = music;
  if (!track) return;

  track
    .play()
    .then(() => {
      if (music !== track || track.paused || state !== "playing" || !track.muted) return;
      if (handoffTimeout) clearTimeout(handoffTimeout);
      handoffTimeout = setTimeout(
        () => {
          if (music !== track || track.paused || state !== "playing") return;
          track.currentTime = 0;
          track.muted = false;
          fadeIn(track, 0.55, 2000);
        },
        introAudio ? 2600 : 0,
      );
    })
    .catch(() => {
      if (music !== track) return;
      music = null;
      if (state === "playing" && (!introAudio || introAudio.paused)) {
        setState("unavailable");
      }
    });
}

/**
 * Must be called from the "Open" click handler: browsers (iOS Safari especially)
 * only allow audio that starts inside a user gesture. The background track is
 * started muted right away and un-muted once the intro has played.
 */
export function startInvitationAudio({ intro, music: src }: { intro: string | null; music: string | null }) {
  if (intro) {
    introAudio = new Audio(intro);
    introAudio.volume = 0.85;
    const track = introAudio;
    track.addEventListener("ended", () => {
      if (introAudio === track) introAudio = null;
    });
  }

  if (src && !music) {
    const track = new Audio(src);
    track.loop = true;
    track.preload = "auto";
    track.muted = true;
    music = track;
  }

  if (!introAudio && !music) {
    setState("unavailable");
    return;
  }

  setState("playing");
  playTracks();
  document.addEventListener("visibilitychange", onVisibilityChange);
}

export function toggleMusic() {
  if (state === "playing") {
    if (handoffTimeout) clearTimeout(handoffTimeout);
    resumeWhenVisible = false;
    introAudio?.pause();
    music?.pause();
    setState("paused");
  } else {
    if (!music && !introAudio) return;
    setState("playing");
    playTracks();
  }
}
