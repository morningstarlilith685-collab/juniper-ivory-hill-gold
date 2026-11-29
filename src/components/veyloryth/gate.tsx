import { useEffect, useState } from "react";
import { playVoice, warmVoice } from "@/lib/story/voice";
import { publicUrl } from "@/lib/story/media";

export function Gate({ onEnter }: { onEnter: () => void }) {
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    warmVoice();
  }, []);

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/rose-door.jpg")}
        alt="A black door of gold roses, split by a line of light."
        className="block h-auto w-full"
      />
      <div className="relative z-10 -mt-16 bg-gradient-to-b from-transparent via-ink via-45% to-ink px-5 pt-14">
        <p className="text-center font-display text-4xl tracking-word text-cream">VEYLORYTH</p>
        <p className="mt-3 text-center font-display text-xs tracking-crest text-gold">EIGHTEEN AND OLDER</p>
        <div className="mx-auto mt-6 flex max-w-xl flex-col gap-4 text-center">
          <p className="text-2xl italic text-cream">Dark romance. Mystery. Consequence.</p>
          <p className="text-cream/80">
            Whispers at Veyloryth contains desire, manipulation, secrets, and choices that do not
            apologize. Nothing here is explicit. Everything here remembers.
          </p>
          <p className="text-cream/80">
            The door opens only if you are old enough to keep what you find on the other side.
          </p>
        </div>
        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3">
          {refused ? (
            <p className="text-center text-xl italic text-gold">
              Then the door will wait. It has waited longer than you.
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => {
              playVoice();
              onEnter();
            }}
            className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45"
          >
            I AM 18 OR OLDER
          </button>
          {refused ? null : (
            <button
              type="button"
              onClick={() => setRefused(true)}
              className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96] hover:text-cream"
            >
              TURN BACK
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
