import { Link } from "@tanstack/react-router";
import { publicUrl } from "@/lib/story/media";
import { FAQS } from "@/lib/discover";

export function Landing({ enterHref = "/" }: { enterHref?: "/" }) {
  return (
    <main className="mx-auto min-h-svh w-full max-w-3xl pb-24">
      <img
        src={publicUrl("/brand/moon-gate.png")}
        alt="Moonlit gothic gate of Veyloryth, a gold key on purple cloth, a castle beyond the river."
        className="block h-auto w-full"
      />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">VEYLORYTH</p>
        <h1 className="mt-3 text-center font-display text-4xl leading-tight text-cream">
          Veyloryth — Cinematic Interactive Stories of Desire and Shadow
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-cream/90">
          In Veyloryth, every choice in these M/M interactive stories carries weight. This is dark romance
          interactive fiction, a cinematic M/M romance game where sensual tension and emotional intensity stay
          after the scene. You do not tap through a costume. You enter a house.
        </p>

        <section className="mt-10" id="choices">
          <h2 className="font-display text-2xl text-cream">Choice-Driven M/M Romance Narratives</h2>
          <p className="mt-3 text-lg leading-relaxed text-cream/80">
            These are choice-based narratives, not a correct heart to collect. A branching story asks you to
            protect someone, tell a partial truth, refuse a door, or stay. Adult interactive fiction, written
            to be read slowly.
          </p>
        </section>

        <section className="mt-10" id="worlds">
          <h2 className="font-display text-2xl text-cream">Darkly Romantic, Sensual, and Supernatural Worlds</h2>
          <p className="mt-3 text-lg leading-relaxed text-cream/80">
            The worlds are separate shelves. Darkly romantic M/M, supernatural temptation, and the kind of
            vulnerable intimacy that does not explain itself away.
          </p>
          <Link to="/stories/echo" className="mt-4 block border border-gold/30 px-4 py-4" id="whispers">
            <h3 className="font-display text-xl text-gold">The Echo of the First Touch</h3>
            <p className="mt-2 text-lg leading-relaxed text-cream/80">
              In this M/M interactive story episode, a charged encounter under moonlight tests the boundary
              between vulnerability and desire. Your choices determine whether the tension remains unspoken
              or ignites into something darker and more intimate. Played as Whispers at Veyloryth.
            </p>
          </Link>
          <Link to="/stories/shadows" className="mt-3 block border border-gold/30 px-4 py-4" id="vanishing-road">
            <h3 className="font-display text-xl text-gold">Shadows That Remember</h3>
            <p className="mt-2 text-lg leading-relaxed text-cream/80">
              A supernatural temptation unfolds in a luxurious, shadowed space. One man offers devotion; the
              other offers surrender. Every decision leaves an echo that reshapes the relationship. Played as
              The Vanishing Road.
            </p>
          </Link>
        </section>

        <section className="mt-10" id="echo">
          <h2 className="font-display text-2xl text-cream">Where Every Decision Leaves an Echo</h2>
          <p className="mt-3 text-lg leading-relaxed text-cream/80">
            The house remembers the act: the hand you took, the name you spoke, the door you would not open.
            It does not diagnose you. You may choose differently next time, and the first choice remains
            visible.
          </p>
        </section>

        <section className="mt-10" id="episodes">
          <h2 className="font-display text-2xl text-cream">Episodes, Characters, and Living Stories</h2>
          <p className="mt-3 text-lg leading-relaxed text-cream/80">
            Two nights are open. They do not share a memory. The people in Whispers are linked below.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/echoes" className="text-lg text-gold">
              How choices echo
            </Link>
            <Link to="/characters/$id" params={{ id: "seraphine" }} className="text-lg text-cream">
              Lady Seraphine Vale
            </Link>
            <Link to="/characters/$id" params={{ id: "cassian" }} className="text-lg text-cream">
              Cassian Thorne
            </Link>
            <Link to="/characters/$id" params={{ id: "mar" }} className="text-lg text-cream">
              Marcellus Quinn
            </Link>
          </div>
        </section>

        <section className="mt-10" id="faq">
          <h2 className="font-display text-2xl text-cream">Before you enter</h2>
          <div className="mt-4 flex flex-col gap-3">
            {FAQS.map((item) => (
              <details key={item.q} className="border border-gold/25 px-4 py-3">
                <summary className="cursor-pointer text-lg text-cream">{item.q}</summary>
                <p className="mt-2 text-lg leading-relaxed text-cream/75">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Link
          to={enterHref}
          className="mt-10 flex min-h-12 w-full items-center justify-center border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          ENTER VEYLORYTH
        </Link>
        <p className="mt-4 text-center text-lg italic text-cream/60">
          18+ only. The nights you can enter are free.
        </p>
        <p className="mt-6 text-center font-display text-xs leading-relaxed tracking-wide text-cream/40">
          #MMRomance #DarkRomance #VisualNovel #InteractiveStory #BL #Yaoi #ChoiceBased #IndieGame
        </p>
        <p className="mt-2 text-center font-display text-xs leading-relaxed tracking-wide text-cream/35">
          #DarkRomanceBooks #MMRomanceBooks #VisualNovelGame #InteractiveFiction #Veyloryth
        </p>
      </article>
    </main>
  );
}
