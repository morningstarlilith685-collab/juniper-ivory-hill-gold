import { Undo2 } from "lucide-react";
import { CAST, type CharacterId } from "@/lib/story/types";
import {
  FACTION_LABEL,
  SEAL_CHOICES,
  advanceSeal,
  chooseSeal,
  knowledgeLine,
  reconsiderSeal,
  sealChoice,
  type FactionId,
  type SealSave,
} from "@/lib/story/seal";
import { MarkGlyph } from "./marks";

const PEOPLE: CharacterId[] = ["seraphine", "cassian", "mar"];
const FACTIONS: FactionId[] = ["vale", "court", "archive"];

function Proof({ save }: { save: SealSave }) {
  const choice = sealChoice(save);
  if (!choice) return null;
  return (
    <div className="mt-6 border border-gold/40 px-4 py-4">
      <p className="font-display text-xs tracking-widest text-gold">WHAT THIS HOUR IS KEEPING</p>
      <p className="mt-3 text-lg text-cream">
        Conceal / reveal: <span className="text-gold">{choice.disclosure === "conceal" ? "Concealed" : "Revealed"}</span>
      </p>
      <div className="mt-3">
        <p className="font-display text-xs tracking-widest text-cream/50">RELATIONSHIP</p>
        {PEOPLE.map((id) => (
          <p key={id} className="text-lg text-cream/85">
            {CAST[id].name} · trust {choice.trust[id] > 0 ? `+${choice.trust[id]}` : choice.trust[id]}
          </p>
        ))}
      </div>
      <div className="mt-3">
        <p className="font-display text-xs tracking-widest text-cream/50">FACTION KNOWLEDGE</p>
        {FACTIONS.map((id) => (
          <p key={id} className="text-lg text-cream/85">
            {FACTION_LABEL[id]} · {knowledgeLine(choice.heard[id])}
          </p>
        ))}
      </div>
    </div>
  );
}

export function Seal({
  save,
  onChange,
  onHouse,
}: {
  save: SealSave;
  onChange: (save: SealSave) => void;
  onHouse: () => void;
}) {
  const choice = sealChoice(save);

  return (
    <main className="mx-auto min-h-svh w-full max-w-3xl px-5 py-8 pb-28">
      <button type="button" onClick={onHouse} className="font-display text-xs tracking-widest text-gold">
        THE HOUSE
      </button>
      <p className="mt-4 font-display text-xs tracking-crest text-gold">ONE HOUR · THE SEALED NAME</p>

      {save.nodeId === "letter" ? (
        <>
          <h1 className="mt-2 font-display text-4xl text-cream">The name is still sealed.</h1>
          <p className="mt-6 text-xl leading-relaxed text-cream/90">
            A letter is in your hand. You already know the name inside it. Lady Vale’s house, the Court, and
            the Archive do not. Seraphine wants one true secret. Cassian wants not to be the only keeper of a
            dangerous page. Marcellus is paid by the Court to hear what this stair hears.
          </p>
          <p className="mt-4 text-xl text-cream">Who learns the name, and who is only told that you will not spend it?</p>
          <div className="mt-4 flex flex-col gap-3">
            {SEAL_CHOICES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(chooseSeal(save, item.id))}
                className="w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <MarkGlyph mark={item.mark} />
                <span className="mt-1 block text-xl text-cream">{item.label}</span>
                <span className="mt-1 block text-lg italic text-cream/60">{item.detail}</span>
              </button>
            ))}
          </div>
        </>
      ) : null}

      {save.nodeId === "answer" && choice ? (
        <>
          <h1 className="mt-2 font-display text-4xl text-cream">They answer the act, not the idea of you.</h1>
          <p className="mt-6 font-display text-xs tracking-widest text-gold">{choice.responseFrom}</p>
          <p className="mt-3 text-xl leading-relaxed text-cream/90">{choice.response}</p>
          <Proof save={save} />
        </>
      ) : null}

      {save.nodeId === "knowledge" && choice ? (
        <>
          <h1 className="mt-2 font-display text-4xl text-cream">Three houses, three different facts.</h1>
          <p className="mt-6 text-xl leading-relaxed text-cream/90">
            Knowing a name, knowing that a name is being kept, and knowing nothing are not the same fact. The
            hour records which faction has which one.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {FACTIONS.map((id) => (
              <li key={id} className="border border-gold/30 px-4 py-3 text-xl text-cream">
                {FACTION_LABEL[id]}
                <span className="mt-1 block text-lg italic text-gold">{knowledgeLine(choice.heard[id])}</span>
              </li>
            ))}
          </ul>
          <Proof save={save} />
        </>
      ) : null}

      {save.nodeId === "later" && choice ? (
        <>
          <h1 className="mt-2 font-display text-4xl text-cream">The next greeting.</h1>
          <p className="mt-6 text-xl leading-relaxed text-cream/90">{choice.consequence}</p>
          <p className="mt-4 text-lg italic text-cream/70">
            Leave the house and come back. This hour is still here. The night did not reset it.
          </p>
          <Proof save={save} />
        </>
      ) : null}

      {save.nodeId !== "letter" && save.nodeId !== "later" ? (
        <button
          type="button"
          onClick={() => onChange(advanceSeal(save))}
          className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          {save.nodeId === "answer" ? "SEE WHO KNOWS" : "GO TO THE NEXT GREETING"}
        </button>
      ) : null}

      {save.nodeId === "later" ? (
        <button
          type="button"
          onClick={onHouse}
          className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          RETURN TO THE HOUSE
        </button>
      ) : null}

      {save.history.length > 0 ? (
        <button
          type="button"
          onClick={() => onChange(reconsiderSeal(save))}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55"
        >
          <Undo2 className="size-4" />
          <span className="font-display text-xs tracking-widest">RECONSIDER</span>
        </button>
      ) : null}
    </main>
  );
}
