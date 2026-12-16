import { publicUrl } from "@/lib/story/media";
import { HEIR_KEPT, ORIGINS, type HeirReply, type OriginMemory } from "@/lib/story/origins";

export function Origins({
  memory,
  onOpen,
  onSecret,
  onHeir,
  onVeiled,
  onHouse,
}: {
  memory: OriginMemory;
  onOpen: (id: string) => void;
  onSecret: (id: string) => void;
  onHeir: (id: HeirReply) => void;
  onVeiled: () => void;
  onHouse: () => void;
}) {
  const veiledReady = memory.opened.length >= 3;

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col px-5 pb-28 pt-8">
      <p className="text-center font-display text-xs tracking-crest text-gold">PROPOSED RECORDS</p>
      <h1 className="mt-2 text-center font-display text-4xl text-cream">Twelve, and one sealed.</h1>
      <p className="mt-4 text-center text-lg leading-relaxed text-cream/75">
        Working titles, not cleared names. They are not declared the children of any older curse. Seraphine,
        Cassian, and Marcellus stay who the night already made them. Love recognizes. It does not command.
      </p>
      {memory.heir ? (
        <p className="mt-6 border border-gold/40 px-4 py-4 text-lg text-gold">{HEIR_KEPT[memory.heir]}</p>
      ) : null}

      <div className="mt-8 flex flex-col gap-4">
        {ORIGINS.map((face) => {
          const open = memory.opened.includes(face.id);
          const secret = memory.secrets.includes(face.id);
          return (
            <article key={face.id} className="border border-gold/30">
              <button type="button" onClick={() => onOpen(face.id)} className="flex w-full gap-3 p-3 text-left">
                <img
                  src={publicUrl(face.src)}
                  alt=""
                  className="h-28 w-20 shrink-0 object-cover object-top"
                />
                <span>
                  <span className="block font-display text-xs tracking-widest text-gold">{face.species}</span>
                  <span className="mt-1 block text-2xl text-cream">{face.title}</span>
                  <span className="mt-1 block text-lg italic text-cream/70">{face.theme}</span>
                </span>
              </button>
              {open ? (
                <div className="border-t border-gold/20 px-4 py-4">
                  <p className="text-lg leading-relaxed text-cream/85">{face.why}</p>
                  <p className="mt-3 text-lg text-cream/80">
                    <span className="text-gold">Gift. </span>
                    {face.gift}
                  </p>
                  <p className="mt-2 text-lg text-cream/80">
                    <span className="text-gold">Curse. </span>
                    {face.curse}
                  </p>
                  <p className="mt-4 text-xl italic text-cream">“{face.line}”</p>
                  {face.nightNote ? <p className="mt-3 text-base text-cream/60">{face.nightNote}</p> : null}
                  {face.romance ? <p className="mt-2 text-base text-cream/60">{face.romance}</p> : null}
                  {face.forms?.map((form) => (
                    <figure key={form.src} className="mt-4">
                      <img src={publicUrl(form.src)} alt="" className="h-40 w-full object-cover object-top" />
                      <figcaption className="mt-1 text-base italic text-cream/60">{form.label}</figcaption>
                    </figure>
                  ))}
                  {secret ? (
                    <p className="mt-4 border border-gold/40 px-3 py-3 text-lg text-gold">{face.secret}</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSecret(face.id)}
                      className="mt-4 w-full border border-gold/40 px-3 py-3 text-left text-lg text-cream"
                    >
                      Ask for the part they do not offer.
                    </button>
                  )}
                  {face.id === "heir" ? (
                    <div className="mt-6">
                      <p className="text-lg leading-relaxed text-cream/85">
                        The palace, after midnight. He stands beside a shattered mirror and hides his hands in his
                        sleeves. “You shouldn’t have seen me like this.”
                      </p>
                      <div className="mt-3 flex flex-col gap-2">
                        {(
                          [
                            ["stay", "You don’t have to hide from me."],
                            ["ask", "Tell me what happened here."],
                            ["leave", "I’ll give you some privacy."],
                            ["fall", "Even princes are allowed to fall apart."],
                          ] as const
                        ).map(([id, label]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onHeir(id)}
                            className="w-full border border-gold/40 px-3 py-3 text-left text-lg text-cream"
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-base italic text-cream/55">
                        You may answer differently. The house keeps the latest reply.
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}

        <article className="border border-gold/50 px-4 py-5">
          <p className="font-display text-xs tracking-widest text-gold">NO PORTRAIT</p>
          <h2 className="mt-2 font-display text-3xl text-cream">The Veiled One</h2>
          {veiledReady ? (
            <>
              <p className="mt-3 text-xl italic text-cream">
                “Everyone remembers wanting me. Nobody remembers where I came from.”
              </p>
              {memory.veiled ? (
                <p className="mt-4 text-lg text-gold">
                  You heard the one sentence. The rest of the record stays shut. Wanting is not a choice they made.
                </p>
              ) : (
                <button
                  type="button"
                  onClick={onVeiled}
                  className="mt-4 w-full border border-gold px-3 py-3 text-left text-lg text-cream"
                >
                  Hear only that sentence.
                </button>
              )}
            </>
          ) : (
            <p className="mt-3 text-lg leading-relaxed text-cream/75">
              Sealed. Open three records first. The thirteenth is not a prize for arriving.
            </p>
          )}
        </article>
      </div>

      <button
        type="button"
        onClick={onHouse}
        className="mt-8 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/80"
      >
        RETURN TO THE HOUSE
      </button>
    </main>
  );
}
