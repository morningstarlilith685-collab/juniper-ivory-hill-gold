import { Undo2 } from "lucide-react";
import {
  ROAD_ENDINGS,
  ROAD_NODES,
  ROOM_LOOKS,
  aftermathLooks,
  applyRoad,
  lookAt,
  noticed,
  reconsiderRoad,
  roadAside,
  type RoadSave,
} from "@/lib/unwritten/vanishing";
import { MarkGlyph, MarkLegend } from "./marks";

function Room({
  looks,
  seen,
  onLook,
}: {
  looks: { id: string; label: string; found: string }[];
  seen: string[];
  onLook: (id: string) => void;
}) {
  return (
    <div className="mt-6">
      <p className="font-display text-xs tracking-widest text-gold">TOUCH THE ROOM</p>
      <div className="mt-3 flex flex-col gap-2">
        {looks.map((look) => {
          const open = seen.includes(look.id);
          return (
            <button
              key={look.id}
              type="button"
              onClick={() => onLook(look.id)}
              className={`w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${open ? "border-gold" : "border-gold/30"}`}
            >
              <span className="block text-xl text-cream">{look.label}</span>
              <span className="mt-1 block text-lg italic text-cream/65">
                {open ? look.found : "Look closer."}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Road({
  save,
  onChange,
  onHouse,
}: {
  save: RoadSave;
  onChange: (save: RoadSave) => void;
  onHouse: () => void;
}) {
  const seen = save.looked ?? [];

  if (save.endingId && save.aftermath) {
    const ending = ROAD_ENDINGS[save.endingId];
    const looks = aftermathLooks(save.endingId);
    return (
      <main className="mx-auto min-h-svh w-full max-w-3xl px-5 py-10 pb-28">
        <p className="font-display text-xs tracking-crest text-gold">AFTER · THE GALLERY</p>
        <h1 className="mt-2 font-display text-4xl text-cream">{ending.title}</h1>
        <p className="mt-4 text-xl text-cream/85">
          The choice is already made. The room is what remains. Touch what it kept.
        </p>
        <Room looks={looks} seen={seen} onLook={(id) => onChange(lookAt(save, id))} />
        <button
          type="button"
          onClick={onHouse}
          className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          RETURN TO THE HOUSE
        </button>
      </main>
    );
  }

  if (save.endingId) {
    const ending = ROAD_ENDINGS[save.endingId];
    return (
      <main className="mx-auto min-h-svh w-full max-w-3xl px-5 py-10 pb-28">
        <p className="font-display text-xs tracking-crest text-gold">UNWRITTEN · THE VANISHING ROAD</p>
        <p className="mt-3 font-display text-xs tracking-widest text-gold">{ending.seal}</p>
        <h1 className="mt-2 font-display text-4xl text-cream">{ending.title}</h1>
        <div className="mt-6 flex flex-col gap-4 text-xl leading-relaxed text-cream/90">
          {ending.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-6 text-2xl italic text-gold">{ending.finalLine}</p>
        <p className="mt-4 text-lg italic text-cream/60">
          This describes the road you walked. It is not a claim about the person holding the phone.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onChange({ ...save, aftermath: true })}
            className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
          >
            STEP BACK INTO THE GALLERY
          </button>
          <button
            type="button"
            onClick={() => onChange(reconsiderRoad(save))}
            className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80"
          >
            CHOOSE THAT STEP AGAIN
          </button>
          <button
            type="button"
            onClick={onHouse}
            className="min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70"
          >
            RETURN TO THE HOUSE
          </button>
        </div>
      </main>
    );
  }

  const node = ROAD_NODES[save.nodeId];
  const aside = roadAside(save);
  const seenNote = noticed(save);
  const latest = save.history[save.history.length - 1];

  return (
    <main className="mx-auto min-h-svh w-full max-w-3xl px-5 py-8 pb-28">
      <button type="button" onClick={onHouse} className="font-display text-xs tracking-widest text-gold">
        THE HOUSE
      </button>
      <p className="mt-4 font-display text-xs tracking-crest text-gold">UNWRITTEN · CHAPTER {node.number}</p>
      <h1 className="mt-2 font-display text-4xl text-cream">{node.title}</h1>
      <MarkLegend />
      {latest ? (
        <p className="mt-6 border border-gold/25 px-4 py-3 text-center text-lg italic text-cream/80">
          {latest.consequence}
        </p>
      ) : (
        <p className="mt-4 text-lg italic text-cream/60">
          A separate shelf. Elian Vale, the curator, is not confirmed to be the Elian of Leyveil. Touch the
          room before you choose, if you want it to remember what you saw.
        </p>
      )}
      <div className="mt-6 flex flex-col gap-4 text-xl leading-relaxed text-cream/90">
        {node.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {aside ? <p className="italic text-cream/75">{aside}</p> : null}
        {seenNote ? <p className="italic text-gold">{seenNote}</p> : null}
      </div>
      {node.autonomy ? <p className="mt-4 text-lg italic text-gold">{node.autonomy}</p> : null}
      <Room
        looks={ROOM_LOOKS[node.id]}
        seen={seen}
        onLook={(id) => onChange(lookAt(save, id))}
      />
      <p className="mt-8 text-xl text-cream">{node.prompt}</p>
      <div className="mt-4 flex flex-col gap-3">
        {node.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => onChange(applyRoad(save, choice.id))}
            className="w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            <MarkGlyph mark={choice.mark} />
            <span className="mt-1 block text-xl text-cream">{choice.label}</span>
            <span className="mt-1 block text-lg italic text-cream/60">{choice.detail}</span>
          </button>
        ))}
      </div>
      {save.history.length > 0 ? (
        <button
          type="button"
          onClick={() => onChange(reconsiderRoad(save))}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55"
        >
          <Undo2 className="size-4" />
          <span className="font-display text-xs tracking-widest">RECONSIDER THE LAST STEP</span>
        </button>
      ) : null}
      <p className="mt-8 text-center font-display text-xs tracking-widest text-cream/40">
        A VEYLORYTH STORY BY A. L. VANTRELL
      </p>
    </main>
  );
}