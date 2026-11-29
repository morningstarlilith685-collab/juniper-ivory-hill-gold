import { useState } from "react";
import { BookOpen, Crown, Eye, Heart, KeyRound } from "lucide-react";
import type { Save } from "@/lib/story/types";
import type { CallingId } from "@/lib/story/naming";
import { facingOf } from "@/lib/story/naming";
import { publicUrl } from "@/lib/story/media";

const THEMES = [
  { label: "Mystery", icon: Eye },
  { label: "Desire", icon: Heart },
  { label: "Choice", icon: KeyRound },
  { label: "Power", icon: Crown },
  { label: "Echo", icon: BookOpen },
] as const;

export function Cover({
  save,
  named,
  onBegin,
  onContinue,
  onName,
  onHouse,
}: {
  save: Save | null;
  named: CallingId | null;
  onBegin: () => void;
  onContinue: () => void;
  onName: () => void;
  onHouse: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const finished = Boolean(save?.finished);
  const inProgress = Boolean(save && !save.finished && save.history.length > 0);
  const echoes = save?.echoes.length ?? 0;

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/vista.png?v=2")}
        alt="Veyloryth. The worlds remember who opened them."
        className="block h-auto w-full"
      />
      <div className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center text-2xl italic text-cream">Every choice leaves an echo.</p>
        <p className="mt-1 text-center text-xl italic text-gold">Some echoes remember.</p>
        <div className="mt-6 flex flex-col gap-4 text-center">
          <p className="text-cream/85">The door is open. The worlds are waiting.</p>
          <p className="text-cream/85">Your story is not written. It is chosen.</p>
        </div>
        <div className="mt-8 text-center">
          <p className="font-display text-xs tracking-crest text-gold">FIRST NIGHT</p>
          <h2 className="mt-2 font-display text-2xl text-cream">Whispers at Veyloryth</h2>
          <p className="mt-2 text-lg italic text-cream/70">
            Dark romance, mystery, drama. A first night in Veyloryth, then the World Archive, then Leyveil.
            After the mirror, a diary with the year torn out: Demons & Saints, and an island that is not an
            island. The worlds remember who opened them.
          </p>
          {inProgress ? (
            <p className="mt-3 text-cream">
              The night is unfinished. {echoes} {echoes === 1 ? "echo" : "echoes"} already remain.
            </p>
          ) : null}
          {finished ? (
            <p className="mt-3 text-cream">
              This telling is complete. The night kept {echoes} {echoes === 1 ? "echo" : "echoes"}.
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {confirming ? (
            <>
              <p className="text-center text-lg italic text-cream/80">
                Begin again, and this telling goes quiet. The city will remember that you asked. This
                night, on this device, will not.
              </p>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                KEEP THIS NIGHT
              </button>
              <button
                type="button"
                onClick={onBegin}
                className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                LET IT GO
              </button>
            </>
          ) : (
            <>
              {save ? (
                <button
                  type="button"
                  onClick={onContinue}
                  className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45"
                >
                  {finished ? "REVISIT THE DAWN" : "CONTINUE THE NIGHT"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBegin}
                  className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45"
                >
                  ENTER VEYLORYTH
                </button>
              )}
              {save ? (
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96] hover:text-cream"
                >
                  BEGIN AGAIN
                </button>
              ) : null}
            </>
          )}
          <button
            type="button"
            onClick={onName}
            className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            LET THE NIGHT NAME YOU
          </button>
          <button
            type="button"
            onClick={onHouse}
            className="min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            RETURN TO THE HOUSE
          </button>
          {named ? (
            <p className="text-center text-lg italic text-cream/70">
              Last time, it called you {facingOf(named).title}.
            </p>
          ) : null}
        </div>

        <ul className="mt-8 grid grid-cols-5 gap-2">
          {THEMES.map((theme) => (
            <li key={theme.label} className="flex flex-col items-center gap-2 text-center">
              <theme.icon className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-display text-xs tracking-wide text-cream/60">{theme.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center font-display text-xs tracking-widest text-cream/45">
          18+ · I CREATE THE LOCK. YOU BECOME THE KEY.
        </p>
      </div>
    </main>
  );
}
