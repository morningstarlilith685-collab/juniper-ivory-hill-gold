import { publicUrl } from "./media";

export type ScoreId = "enter" | "key" | "velvet" | "page" | "door";

export const SCORES: Record<
  ScoreId,
  { src: string; title: string; idle: string; playing: string; paused: string; again: string }
> = {
  enter: {
    src: "/veyloryth-lullaby.mp3",
    title: "Come to Veyloryth",
    idle: "HEAR THE LULLABY",
    playing: "THE LULLABY",
    paused: "THE LULLABY WAITS",
    again: "HEAR THE LULLABY AGAIN",
  },
  key: {
    src: "/you-become-the-key.mp3",
    title: "You Become the Key",
    idle: "YOU BECOME THE KEY",
    playing: "YOU BECOME THE KEY",
    paused: "THE KEY WAITS",
    again: "HEAR THE KEY AGAIN",
  },
  velvet: {
    src: "/velvet-kingdoms.mp3",
    title: "Velvet Kingdoms",
    idle: "HEAR THE VELVET",
    playing: "VELVET KINGDOMS",
    paused: "THE VELVET WAITS",
    again: "HEAR THE VELVET AGAIN",
  },
  page: {
    src: "/the-page-is-yours.mp3",
    title: "The Page Is Yours",
    idle: "HEAR THE PAGE",
    playing: "THE PAGE IS YOURS",
    paused: "THE PAGE WAITS",
    again: "HEAR THE PAGE AGAIN",
  },
  door: {
    src: "/silver-key-beneath-the-glass.mp3",
    title: "Silver Key Beneath the Glass",
    idle: "HEAR THE SILVER KEY",
    playing: "THE SILVER KEY",
    paused: "THE SILVER KEY WAITS",
    again: "HEAR THE SILVER KEY AGAIN",
  },
};

const ORDER: ScoreId[] = ["enter", "key", "velvet", "page", "door"];

export type VoiceSnap = {
  score: ScoreId;
  next: ScoreId;
  playing: boolean;
  ended: boolean;
  current: number;
  duration: number;
};

type Listener = (snap: VoiceSnap) => void;

let audio: HTMLAudioElement | null = null;
let active: ScoreId = "enter";
let suggested: ScoreId = "enter";
let pinned = false;
let wants = false;
const listeners = new Set<Listener>();

function playingNow(): boolean {
  return Boolean(audio && !audio.paused && !audio.ended);
}

function snap(): VoiceSnap {
  const a = audio;
  const duration = a && Number.isFinite(a.duration) ? a.duration : 0;
  const next = ORDER[(ORDER.indexOf(active) + 1) % ORDER.length] ?? "key";
  return {
    score: active,
    next,
    playing: playingNow(),
    ended: Boolean(a?.ended),
    current: a?.currentTime ?? 0,
    duration,
  };
}

function emit() {
  const next = snap();
  for (const listener of listeners) listener(next);
}

function bind(a: HTMLAudioElement) {
  a.preload = "auto";
  a.volume = 0.85;
  a.addEventListener("play", emit);
  a.addEventListener("pause", emit);
  a.addEventListener("ended", () => {
    wants = false;
    if (!pinned && suggested !== active) loadScore(suggested);
    emit();
  });
  a.addEventListener("timeupdate", emit);
  a.addEventListener("loadedmetadata", emit);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && wants && audio?.paused && !audio.ended) {
      void audio.play();
    }
  });
}

function el(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    bind(audio);
  }
  return audio;
}

function loadScore(id: ScoreId) {
  active = id;
  const a = el();
  if (a.dataset.score !== id) {
    a.pause();
    a.src = publicUrl(SCORES[id].src);
    a.dataset.score = id;
    a.load();
  }
}

export function warmVoice() {
  if (typeof window === "undefined") return;
  loadScore(pinned ? active : suggested);
  emit();
}

/** Offer a score for this room. A song already playing is not cut off. */
export function cueScore(id: ScoreId) {
  if (typeof window === "undefined") return;
  suggested = id;
  if (pinned || playingNow()) {
    emit();
    return;
  }
  loadScore(id);
  emit();
}

/** Call synchronously inside a click or tap. */
export function playVoice() {
  if (typeof window === "undefined") return;
  if (!pinned && !playingNow() && active !== suggested) loadScore(suggested);
  const a = el();
  if (a.dataset.score !== active) loadScore(active);
  if (a.ended) a.currentTime = 0;
  wants = true;
  void a.play().catch(() => {
    wants = false;
    emit();
  });
}

export function pauseVoice() {
  wants = false;
  audio?.pause();
}

export function toggleVoice() {
  if (!playingNow()) playVoice();
  else pauseVoice();
}

export function cycleScore() {
  if (typeof window === "undefined") return;
  const from = active;
  const next = ORDER[(ORDER.indexOf(from) + 1) % ORDER.length] ?? "key";
  pinned = true;
  suggested = next;
  const resume = playingNow() || wants;
  loadScore(next);
  if (resume) {
    wants = true;
    const a = el();
    const start = () => {
      void a.play().catch(() => {
        wants = false;
        emit();
      });
    };
    if (a.readyState >= 2) start();
    else a.addEventListener("canplay", start, { once: true });
  }
  emit();
}

export function subscribeVoice(listener: Listener): () => void {
  listeners.add(listener);
  listener(snap());
  return () => listeners.delete(listener);
}
