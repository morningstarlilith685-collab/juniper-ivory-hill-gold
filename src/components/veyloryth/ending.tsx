import { doorOf, endingOf, present, unsaid } from "@/lib/story/content";
import { remembers } from "@/lib/story/memory";
import { publicUrl } from "@/lib/story/media";
import { CAST, STATS, type Save, type Stat } from "@/lib/story/types";
import { Rule } from "./frame";

const STAT_LABEL: Record<Stat, string> = {
  trust: "Trust",
  desire: "Desire",
  loyalty: "Loyalty",
  fear: "Fear",
};

export function Ending({
  save,
  onCover,
  onReread,
  onAgain,
  onResume,
}: {
  save: Save;
  onCover: () => void;
  onReread: () => void;
  onAgain: () => void;
  onResume: () => void;
}) {
  const card = endingOf(save.flags);
  const hidden = unsaid(save.flags);
  const door = save.flags.door ?? doorOf(save);
  const doorName = door === "garden" ? "the Garden Door" : "the Beast Door";
  const canContinue = present(save).choices.length > 0;

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/vista-night.png")}
        alt="The worlds remember who opened them."
        className="block h-auto w-full"
      />
      <div className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">{card.kicker}</p>
        <h1 className="mt-3 text-center font-display text-4xl text-cream">{card.title}</h1>
        <Rule />
        <p className="text-center text-xl italic text-cream">{card.close}</p>
        <p className="mt-4 text-center text-lg text-cream/70">
          {save.flags.lily
            ? "You judged a diary after the mirror. The island was not an island. Juliet’s margin kept your hand, and the three of them heard a case that was not theirs."
            : save.flags.vow
              ? "You opened Leyveil after the door the night cut. The mirror kept your vow, and the three of them heard it from the other world."
              : `Chapter I ends on ${doorName}. The night cut it from what you chose. They kept the order of every answer, and Veyloryth will not cut you the other door.`}
        </p>

        <h2 className="mt-8 font-display text-xs tracking-crest text-gold">WHAT THE NIGHT KEPT</h2>
        <ol className="mt-3 flex flex-col gap-3">
          {save.echoes.map((item) => (
            <li key={item.id} className="border-t border-gold/20 pt-3">
              <p className="font-display text-xs tracking-widest text-gold">{item.title}</p>
              <p className="text-lg italic text-cream/85">{item.line}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-8 font-display text-xs tracking-crest text-gold">WHO IS STILL HOLDING YOU</h2>
        <ul className="mt-3 flex flex-col gap-4">
          {hidden.map((item) => (
            <li key={item.id}>
              <p className="font-display text-base tracking-wide text-cream">{CAST[item.id].name}</p>
              <p className="mt-1 font-display text-xs tracking-widest text-gold">Still holding</p>
              <p className="text-lg text-cream/85">{remembers(item.id, save.flags)}</p>
              <p className="mt-2 font-display text-xs tracking-widest text-gold">Unsaid</p>
              <p className="text-lg italic text-cream/70">{item.line}</p>
              <p className="mt-2 font-display text-xs tracking-widest text-cream/45">
                {STATS.map((stat) => `${STAT_LABEL[stat]} ${save.bonds[item.id][stat]}`).join("  ·  ")}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3">
          {canContinue ? (
            <button
              type="button"
              onClick={onResume}
              className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              {save.flags.vow && !save.flags.lily ? "OPEN THE DIARY" : "CONTINUE THIS TELLING"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onCover}
            className={
              canContinue
                ? "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]"
                : "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
            }
          >
            RETURN TO THE DOOR
          </button>
          <button
            type="button"
            onClick={onReread}
            className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            {save.flags.door ? "WATCH THE DOOR AGAIN" : "REREAD THE DAWN"}
          </button>
          <button
            type="button"
            onClick={onAgain}
            className="min-h-12 px-4 py-3 font-display text-xs tracking-widest text-cream/50 transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            BEGIN THE NIGHT AGAIN
          </button>
        </div>
      </div>
    </main>
  );
}
