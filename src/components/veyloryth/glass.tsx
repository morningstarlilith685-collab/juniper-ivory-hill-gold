import { Flower2, KeyRound, Circle, Square, type LucideIcon } from "lucide-react";
import { publicUrl } from "@/lib/story/media";
import {
  GLASS_ACTS,
  GLASS_OBJECTS,
  chooseAct,
  glassAct,
  lookAt,
  readyToChoose,
  reconsiderAct,
  refuseHunger,
  stillNeeded,
  type GlassId,
  type GlassSave,
} from "@/lib/story/glass";

const ICONS: Record<GlassId, LucideIcon> = {
  key: KeyRound,
  rose: Flower2,
  ring: Circle,
  pane: Square,
};

export function GlassChamber({
  save,
  hunger,
  onChange,
  onHouse,
}: {
  save: GlassSave;
  hunger: string | null;
  onChange: (save: GlassSave) => void;
  onHouse: () => void;
}) {
  const need = stillNeeded(save);
  const ready = readyToChoose(save);
  const act = save.act ? glassAct(save.act) : null;
  const spots = GLASS_OBJECTS.filter((item) => item.top && item.left);
  const offerHunger = Boolean(hunger) && ready && !save.refusedHunger && !save.act;

  function look(id: GlassId) {
    onChange(lookAt(save, id));
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <div className="relative">
        <img
          src={publicUrl("/brand/rose-key.jpg")}
          alt="An ornate gold and silver key with a rose worked into the bow, resting in darkness as if under glass."
          className="block h-auto w-full"
        />
        {spots.map((spot) => {
          const Icon = ICONS[spot.id];
          const seen = save.visits[spot.id] > 0;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => look(spot.id)}
              aria-label={`${spot.label}. ${spot.where}`}
              className={`absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 items-center gap-1 border px-2 py-1 ${seen ? "border-gold bg-ink/80" : "border-gold/70 bg-ink/60"}`}
              style={{ top: spot.top, left: spot.left }}
            >
              <Icon className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-display text-xs tracking-widest text-gold">{spot.short}</span>
            </button>
          );
        })}
      </div>

      <div className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">A PROPOSED CHAMBER</p>
        <h1 className="mt-2 text-center font-display text-4xl text-cream">Beneath the Glass</h1>
        <p className="mt-4 text-center text-xl italic text-cream/80">
          Look at the key twice. Look at one other thing. Then your hand can do something specific. None of the three
          acts is the correct night.
        </p>

        <div className="mt-8 flex flex-col gap-2">
          {GLASS_OBJECTS.map((item) => {
            const Icon = ICONS[item.id];
            const times = save.visits[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => look(item.id)}
                className={`w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${times > 0 ? "border-gold bg-rose/15" : "border-gold/35"}`}
              >
                <span className="inline-flex items-center gap-2 font-display text-xs tracking-widest text-gold">
                  <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  {times === 0 ? "LOOK" : times === 1 ? "LOOKED ONCE" : "LOOKED AGAIN"}
                </span>
                <span className="mt-1 block text-xl text-cream">{item.label}</span>
                <span className="mt-1 block text-lg italic text-cream/60">{item.where}</span>
              </button>
            );
          })}
        </div>

        {save.notes[0] ? (
          <article className="mt-8 border border-gold/40 px-4 py-4">
            <p className="font-display text-xs tracking-widest text-gold">{save.notes[0].title}</p>
            <p className="mt-2 text-xl text-cream/90">{save.notes[0].body}</p>
          </article>
        ) : null}

        {need ? <p className="mt-6 text-center text-lg italic text-cream/70">{need}</p> : null}

        {offerHunger ? (
          <aside className="mt-8 border border-gold/30 px-4 py-4">
            <p className="font-display text-xs tracking-widest text-gold">THE ROOM GUESSES</p>
            <p className="mt-2 text-xl text-cream/90">{hunger}</p>
            <p className="mt-3 text-lg italic text-cream/60">
              A hunger is not a leash. You can use the guess. You can also tell the room no.
            </p>
            <button
              type="button"
              onClick={() => onChange(refuseHunger(save))}
              className="mt-4 min-h-12 w-full border border-gold/40 px-4 py-3 text-left"
            >
              <span className="block text-xl text-cream">That is not what I came for</span>
            </button>
          </aside>
        ) : null}

        {ready && !act ? (
          <div className="mt-8 flex flex-col gap-3">
            <h2 className="text-center font-display text-2xl text-cream">What your hand does</h2>
            {GLASS_ACTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(chooseAct(save, item.id))}
                className="w-full border border-gold bg-rose/20 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="block text-xl text-cream">{item.label}</span>
                <span className="mt-1 block text-lg italic text-cream/65">{item.hint}</span>
              </button>
            ))}
          </div>
        ) : null}

        {act ? (
          <div className="mt-8 border border-gold px-4 py-4">
            <p className="font-display text-xs tracking-widest text-gold">THE HOUSE WILL REMEMBER</p>
            <p className="mt-2 text-xl text-cream">{act.now}</p>
            <p className="mt-3 text-lg italic text-gold">{act.later}</p>
            <button
              type="button"
              onClick={() => onChange(reconsiderAct(save))}
              className="mt-4 min-h-12 w-full border border-gold/40 px-4 py-3 text-left"
            >
              <span className="block text-xl text-cream">{act.takeBack}</span>
              <span className="mt-1 block text-lg italic text-cream/60">You may choose differently. The change is kept.</span>
            </button>
          </div>
        ) : null}

        {save.notes.length > 1 ? (
          <ul className="mt-8 flex flex-col gap-3">
            {save.notes.slice(1).map((note) => (
              <li key={note.id} className="border-t border-line pt-3">
                <p className="font-display text-xs tracking-widest text-gold">{note.title}</p>
                <p className="mt-1 text-lg text-cream/75">{note.body}</p>
              </li>
            ))}
          </ul>
        ) : null}

        <button
          type="button"
          onClick={onHouse}
          className="mt-8 min-h-12 w-full border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/60"
        >
          RETURN TO THE HOUSE
        </button>
      </div>
    </main>
  );
}
