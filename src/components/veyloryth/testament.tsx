import { publicUrl } from "@/lib/story/media";
import type { TestamentChoice } from "@/lib/story/store";

const KEPT: Record<TestamentChoice, string> = {
  walk: "You walked the corridor with them. The war stayed in the other telling.",
  margin: "You stayed with the margin. It says they chose each other before either name was a weapon.",
  glass: "You looked in the mirror. One of them was missing until you decided which name you trusted.",
};

export function Testament({
  kept,
  onChoose,
  onHouse,
}: {
  kept: TestamentChoice | null;
  onChoose: (id: TestamentChoice) => void;
  onHouse: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/teaser.png")}
        alt="Two men in dark coats walk through an open library door toward a moonlit castle. A mirror at the right shows them closer than they stand."
        className="block h-auto w-full"
      />
      <img
        src={publicUrl("/brand/living-door.gif")}
        alt="A black gothic door with a gold keyhole, a closed book, and a red rose, under a crescent moon."
        className="block h-auto w-full"
      />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">THE OTHER TESTAMENT</p>
        <h1 className="mt-3 text-center font-display text-4xl text-cream">They were lovers first.</h1>
        <p className="mt-4 text-xl leading-relaxed text-cream/90">
          In this house, the one called God and the one called Lucifer are lovers. Another telling made them
          enemies. This one did not. The fall was not the price of the love. The love is what they kept when
          everyone else wrote the war.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-cream/75">
          They are standing in the open door. The library is behind you. The castle is ahead. The mirror shows
          them closer than they are willing to stand.
        </p>
        {kept ? <p className="mt-6 border border-gold/40 px-4 py-4 text-xl text-gold">{KEPT[kept]}</p> : null}
        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onChoose("walk")}
            className="w-full border border-gold bg-rose/25 px-4 py-4 text-left"
          >
            <span className="block text-xl text-cream">Walk the corridor with them.</span>
            <span className="mt-1 block text-lg italic text-cream/65">Leave the war in the other book.</span>
          </button>
          <button
            type="button"
            onClick={() => onChoose("margin")}
            className="w-full border border-gold/40 px-4 py-4 text-left"
          >
            <span className="block text-xl text-cream">Stay and read the margin.</span>
            <span className="mt-1 block text-lg italic text-cream/65">
              It says they chose each other before either name was a weapon.
            </span>
          </button>
          <button
            type="button"
            onClick={() => onChoose("glass")}
            className="w-full border border-gold/40 px-4 py-4 text-left"
          >
            <span className="block text-xl text-cream">Look only in the mirror.</span>
            <span className="mt-1 block text-lg italic text-cream/65">
              One of them is missing from the glass until you decide which name you trust.
            </span>
          </button>
        </div>
        <p className="mt-6 text-center text-lg italic text-cream/60">
          You may choose differently. The house keeps the latest act, not a correct one.
        </p>
        <button
          type="button"
          onClick={onHouse}
          className="mt-6 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/80"
        >
          RETURN TO THE HOUSE
        </button>
      </article>
    </main>
  );
}
