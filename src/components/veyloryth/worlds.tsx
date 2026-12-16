import { publicUrl } from "@/lib/story/media";
import { choiceIn, STORY_WORLDS, worldById, type WorldsSave } from "@/lib/story/worlds";
import { MarkGlyph } from "./marks";

export function Worlds({
  save,
  onChange,
  onHouse,
}: {
  save: WorldsSave;
  onChange: (save: WorldsSave) => void;
  onHouse: () => void;
}) {
  const world = save.open ? worldById(save.open) : null;
  const chosen = world ? choiceIn(world, save.chosen[world.id]) : null;

  if (!world) {
    return (
      <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
        <img
          src={publicUrl("/brand/invitation.png")}
          alt="The Veyloryth invitation: a gold monogram, an open door, and a company waiting under a moon."
          className="block h-auto w-full bg-ink object-contain"
        />
        <article className="mx-auto w-full max-w-xl px-5 pt-8">
          <p className="text-center font-display text-xs tracking-crest text-gold">THE THRESHOLD</p>
          <h1 className="mt-3 text-center font-display text-4xl text-cream">Different doors. One world.</h1>
          <p className="mt-4 text-center text-xl italic text-cream/80">
            The worlds remember who opened them. Stories with teeth. Beauty with consequences. Desire with meaning.
          </p>
          <p className="mt-4 text-center text-lg text-cream/75">
            Five nights. Each one keeps the specific thing you did. None of them is the correct personality. You may
            choose differently next time.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {STORY_WORLDS.map((item) => {
              const kept = choiceIn(item, save.chosen[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChange({ ...save, open: item.id })}
                  className="w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
                >
                  <span className="font-display text-xs tracking-widest text-gold">{item.kicker}</span>
                  <span className="mt-1 block text-2xl text-cream">{item.title}</span>
                  <span className="mt-1 block text-lg italic text-cream/70">
                    {kept ? kept.later : item.promise}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-8 text-center font-display text-lg text-gold">I create the lock. You become the key.</p>
          <button
            type="button"
            onClick={onHouse}
            className="mt-6 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
          >
            RETURN TO THE HOUSE
          </button>
        </article>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img src={publicUrl(world.plate)} alt={world.alt} className="block h-auto w-full" />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">{world.kicker}</p>
        <h1 className="mt-3 text-center font-display text-4xl text-cream">{world.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-cream/90">{world.prose}</p>
        {chosen ? (
          <div className="mt-8 border border-gold/40 bg-rose/15 px-4 py-4">
            <p className="font-display text-xs tracking-widest text-gold">THE HOUSE KEEPS THIS</p>
            <p className="mt-3 text-xl text-cream">{chosen.now}</p>
            <p className="mt-4 text-lg italic text-cream/70">{chosen.later}</p>
            <button
              type="button"
              onClick={() => {
                const chosenNext = { ...save.chosen };
                delete chosenNext[world.id];
                onChange({ open: world.id, chosen: chosenNext });
              }}
              className="mt-5 min-h-12 w-full border border-gold/40 px-4 py-3 text-left"
            >
              <span className="block text-xl text-cream">Choose differently</span>
              <span className="mt-1 block text-lg italic text-cream/65">
                The first act stays in the telling until you replace it.
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-3">
            {world.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() =>
                  onChange({
                    open: world.id,
                    chosen: { ...save.chosen, [world.id]: choice.id },
                  })
                }
                className="border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <MarkGlyph mark={choice.mark} />
                <span className="mt-2 block text-xl text-cream">{choice.label}</span>
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => onChange({ ...save, open: null })}
          className="mt-6 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
        >
          THE OTHER DOORS
        </button>
      </article>
    </main>
  );
}
