import { useState } from "react";
import { publicUrl } from "@/lib/story/media";
import { cleanCall, type ElyrMemory } from "@/lib/story/elyrven";

export function Elyrven({
  memory,
  echoes,
  onMeet,
  onRename,
  onCreator,
  onOwn,
  onHouse,
}: {
  memory: ElyrMemory;
  echoes: string[];
  onMeet: (call: string | null) => void;
  onRename: (call: string | null) => void;
  onCreator: () => void;
  onOwn: () => void;
  onHouse: () => void;
}) {
  const [draft, setDraft] = useState(memory.call ?? "");
  const spoken = memory.call ? `, ${memory.call}` : "";

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/elyrven.jpg")}
        alt="Elyrven, a man with midnight hair and a silver streak, a broken gold key at his throat, beside an open book in a candlelit chamber."
        className="block max-h-[70svh] w-full object-cover object-top"
      />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">PROPOSED · THE FIRST COMPANION</p>
        <h1 className="mt-2 text-center font-display text-4xl text-cream">Elyrven</h1>
        <p className="mt-1 text-center text-base italic text-cream/55">Eh-leer-ven · Keeper of Unfinished Stories</p>
        <p className="mt-4 text-center text-xl italic text-cream/80">“Even forgotten worlds deserve to be remembered.”</p>

        {memory.met ? (
          <>
            <p className="mt-6 text-xl leading-relaxed text-cream/90">
              “Ah, there you are{spoken}. Shall we continue where your curiosity betrayed you?”
            </p>
            {echoes.length ? (
              <div className="mt-4 flex flex-col gap-3">
                {echoes.map((line) => (
                  <p key={line} className="border border-gold/30 px-4 py-3 text-lg leading-relaxed text-cream/85">
                    “{line}”
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-lg leading-relaxed text-cream/70">
                “You have not given me a choice to argue with yet. The nights are through that door. I will still be here.”
              </p>
            )}
            <p className="mt-4 text-base text-cream/55">
              He remembers only what you did inside this house. He does not know your life outside it.
            </p>
            {memory.heardCreator ? (
              <p className="mt-4 text-lg italic text-cream">
                “The Creator gave me existence. What I become afterward is my decision.”
              </p>
            ) : (
              <button
                type="button"
                onClick={onCreator}
                className="mt-4 w-full border border-gold/40 px-4 py-3 text-left text-lg text-cream"
              >
                Ask who gave him existence.
              </button>
            )}
            {memory.heardOwn ? (
              <p className="mt-4 text-lg italic text-cream">
                “Somewhere in this house is a story I am terrified to open. It is mine. Not tonight.”
              </p>
            ) : (
              <button
                type="button"
                onClick={onOwn}
                className="mt-3 w-full border border-gold/40 px-4 py-3 text-left text-lg text-cream"
              >
                Ask about the story he will not open.
              </button>
            )}
            <label className="mt-6 block text-base text-cream/70">
              Call you something else in this house
              <input
                value={draft}
                maxLength={24}
                onChange={(event) => setDraft(event.target.value)}
                className="mt-2 w-full border border-gold/40 bg-transparent px-3 py-3 text-lg text-cream outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => onRename(cleanCall(draft))}
              className="mt-3 w-full border border-gold/30 px-4 py-3 text-lg text-cream/80"
            >
              {cleanCall(draft) ? "Use that name here" : "Do not use a name"}
            </button>
          </>
        ) : (
          <>
            <p className="mt-6 text-xl leading-relaxed text-cream/90">“Another unfinished story.”</p>
            <p className="mt-3 text-xl leading-relaxed text-cream/90">
              He closes the book and smiles. “Forgive me. That sounded terribly rude.”
            </p>
            <p className="mt-3 text-xl leading-relaxed text-cream/90">
              “My name is Elyrven. I remember worlds that no longer exist, people who have been forgotten, and
              promises that should never have been broken.”
            </p>
            <p className="mt-3 text-xl leading-relaxed text-cream/90">
              He rises. “But enough about the dead. Tell me something about the living. What shall I call you?”
            </p>
            <p className="mt-4 text-base text-cream/55">
              A name for this house only. He will not treat it as a fact about your life outside the story. You may
              refuse.
            </p>
            <label className="mt-4 block text-base text-cream/70">
              What he may call you
              <input
                value={draft}
                maxLength={24}
                onChange={(event) => setDraft(event.target.value)}
                className="mt-2 w-full border border-gold/40 bg-transparent px-3 py-3 text-lg text-cream outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => onMeet(cleanCall(draft))}
              className="mt-4 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
            >
              {cleanCall(draft) ? "GIVE HIM THAT NAME" : "DO NOT GIVE A NAME"}
            </button>
          </>
        )}

        {memory.met ? (
          <button
            type="button"
            onClick={onHouse}
            className="mt-4 min-h-12 w-full border border-gold/40 px-4 py-3 font-display text-xs tracking-widest text-cream/80"
          >
            THE NIGHTS ARE THROUGH THAT DOOR
          </button>
        ) : null}
        <p className="mt-6 text-base leading-relaxed text-cream/50">
          Proposed. He is a survivor of an earlier Veyloryth, not a replacement for the people already in the nights.
          His own story is still shut.
        </p>
      </article>
    </main>
  );
}
