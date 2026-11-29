import { useEffect, useState } from "react";
import { Pause, Play, SkipForward } from "lucide-react";
import { SCORES, cycleScore, subscribeVoice, toggleVoice, warmVoice, type VoiceSnap } from "@/lib/story/voice";

function clock(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VoiceBar() {
  const [voice, setVoice] = useState<VoiceSnap>({
    score: "door",
    next: "velvet",
    playing: false,
    ended: false,
    current: 0,
    duration: 0,
  });

  useEffect(() => {
    warmVoice();
    return subscribeVoice(setVoice);
  }, []);

  const piece = SCORES[voice.score];
  const label = voice.playing ? piece.playing : voice.ended ? piece.again : voice.current > 0 ? piece.paused : piece.idle;
  const width = voice.duration > 0 ? Math.min(100, (voice.current / voice.duration) * 100) : 0;

  return (
    <div className="fixed inset-x-0 top-0 z-20 border-b border-gold/25 bg-ink">
      <div className="mx-auto flex min-h-12 w-full max-w-6xl items-center gap-3 px-5">
        <button
          type="button"
          onClick={toggleVoice}
          className="flex min-h-12 min-w-0 flex-1 items-center gap-3 text-left"
          aria-pressed={voice.playing}
          aria-label={voice.playing ? `Pause ${piece.title}` : `Play ${piece.title}`}
        >
          {voice.playing ? (
            <Pause className="size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Play className="size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
          )}
          <span className="truncate font-display text-xs tracking-widest text-gold">{label}</span>
          <span className="ml-auto shrink-0 text-base tabular-nums text-cream/55">
            {clock(voice.current)}
            {voice.duration > 0 ? ` / ${clock(voice.duration)}` : ""}
          </span>
        </button>
        <button
          type="button"
          onClick={cycleScore}
          className="flex min-h-12 shrink-0 items-center gap-1 font-display text-xs tracking-widest text-cream/55"
          aria-label={`Next piece, ${SCORES[voice.next].title}`}
        >
          <SkipForward className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
          NEXT
        </button>
      </div>
      <div
        className="h-px bg-cream/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(width)}
        aria-label={piece.title}
      >
        <div className="h-px bg-gold" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
