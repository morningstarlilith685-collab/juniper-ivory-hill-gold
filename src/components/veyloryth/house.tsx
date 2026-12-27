import { Link } from "@tanstack/react-router";
import { publicUrl } from "@/lib/story/media";
import { COURT } from "@/lib/story/court";
import type { Mark } from "@/lib/unwritten/vanishing";
import type { MirrorPath } from "@/lib/story/store";
import { DoorFilm } from "./door-film";
import { MarkGlyph } from "./marks";

const GATE: { id: "key" | "rose" | "moon"; mark: Mark; label: string; found: string }[] = [
  {
    id: "key",
    mark: "key",
    label: "The key on the cloth",
    found: "It is warm from a hand that is not here. It will open a night. It will not choose one for you.",
  },
  {
    id: "rose",
    mark: "rose",
    label: "The roses on the gate",
    found: "They are wet. They remember who leaned close, not who was invited.",
  },
  {
    id: "moon",
    mark: "moon",
    label: "The moon over the bridge",
    found: "It is in every world at once. That does not make the worlds the same.",
  },
];

export function House({
  mirror,
  gateTouch,
  whispersStarted,
  roadStarted,
  sealNote,
  onTouch,
  onWhispers,
  onMirror,
  onRoad,
  onSeal,
  worldsKept,
  onWorlds,
  valueNote,
  onValues,
  glassNote,
  onGlass,
  testamentNote,
  onTestament,
  onOrigins,
  onElyrven,
}: {
  mirror: MirrorPath;
  gateTouch: "key" | "rose" | "moon" | null;
  whispersStarted: boolean;
  roadStarted: boolean;
  sealNote: string | null;
  onTouch: (id: "key" | "rose" | "moon") => void;
  onWhispers: () => void;
  onMirror: () => void;
  onRoad: () => void;
  onSeal: () => void;
  worldsKept: number;
  onWorlds: () => void;
  valueNote: string | null;
  onValues: () => void;
  glassNote: string | null;
  onGlass: () => void;
  testamentNote: string | null;
  onTestament: () => void;
  onOrigins: () => void;
  onElyrven: () => void;
}) {
  const mirrorLine =
    mirror && typeof mirror === "object"
      ? `The Mirror is holding one name you accepted: ${mirror.fantasyName}. ${mirror.promise}.${mirror.weight === "harder" ? " The story will lean harder." : mirror.weight === "light" ? " The story will keep it light." : ""} It is a path, not a verdict.`
      : mirror === "emberveined"
        ? "The Mirror is holding one name you accepted: The Emberveined. It is a path, not a verdict."
        : mirror === "unwritten"
          ? "You passed the Mirror as the Unwritten. No title was kept."
          : "The Mirror is optional. Sixteen questions. Only a path you accept is kept.";
  const touched = GATE.find((item) => item.id === gateTouch);

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      <img
        src={publicUrl("/brand/moon-gate.png")}
        alt="A moonlit gate of Veyloryth, a gold key resting on purple cloth."
        className="block h-auto w-full"
      />
      <div className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">THE OBSIDIAN THRESHOLD</p>
        <h1 className="mt-2 text-center font-display text-3xl text-cream">The nights are open.</h1>
        <p className="mt-4 text-center text-xl italic text-cream/80">
          A scene is already playing. Choose a night. You do not have to touch the gate first.
        </p>
        <button
          type="button"
          onClick={onElyrven}
          className="mt-6 w-full border border-gold bg-rose/20 px-4 py-4 text-left"
        >
          <span className="font-display text-xs tracking-widest text-gold">BETWEEN THE NIGHTS</span>
          <span className="mt-1 block text-2xl text-cream">Elyrven</span>
          <span className="mt-1 block text-lg italic text-cream/70">
            The keeper of unfinished stories. He remembers what you chose in this house, and nothing about your life
            outside it.
          </span>
        </button>
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {COURT.map((person) => (
            <figure key={person.id} className="w-36 shrink-0 border border-gold/30">
              <img
                src={publicUrl(person.src)}
                alt=""
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="px-2 py-2">
                <span className="block font-display text-xs tracking-wide text-cream">{person.name}</span>
                <span className="mt-1 block text-sm italic leading-snug text-cream/65">{person.line}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <DoorFilm id="garden" autoPlay />

        <button
          type="button"
          onClick={onTestament}
          className="mt-6 w-full border border-gold bg-rose/30 px-4 py-4 text-left"
        >
          <img
            src={publicUrl("/brand/living-door.gif")}
            alt=""
            className="mb-3 block h-40 w-full object-cover"
          />
          <span className="font-display text-xs tracking-widest text-gold">THE MAIN NIGHT</span>
          <span className="mt-1 block text-2xl text-cream">The Other Testament</span>
          <span className="mt-1 block text-lg italic text-cream/70">
            {testamentNote ??
              "In this house, the one called God and the one called Lucifer are lovers. The other telling made them enemies."}
          </span>
        </button>

        <button
          type="button"
          onClick={onOrigins}
          className="mt-6 w-full border border-gold/50 px-4 py-4 text-left"
        >
          <span className="font-display text-xs tracking-widest text-gold">THE FACES</span>
          <span className="mt-1 block text-2xl text-cream">Twelve, and one sealed</span>
          <span className="mt-1 block text-lg italic text-cream/70">
            Proposed records. Gifts, curses, and one secret each. The Golden Heir is the first who answers.
            The thirteenth stays shut until you have opened three.
          </span>
        </button>

        <button
          type="button"
          onClick={onGlass}
          className="mt-6 w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          <span className="font-display text-xs tracking-widest text-gold">LOOK · THE SILVER KEY</span>
          <span className="mt-1 block text-2xl text-cream">Beneath the Glass</span>
          <span className="mt-1 block text-lg italic text-cream/70">
            {glassNote ??
              "A room you can search. Look at the key twice, then take it, leave a breath, or refuse it with your palm."}
          </span>
        </button>

        <button
          type="button"
          onClick={onWorlds}
          className="mt-6 w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          <span className="font-display text-xs tracking-widest text-gold">THE THRESHOLD · OPEN</span>
          <span className="mt-1 block text-2xl text-cream">Five story worlds</span>
          <span className="mt-1 block text-lg italic text-cream/70">
            {worldsKept > 0
              ? `${worldsKept === 1 ? "One door" : `${worldsKept} doors`} already remember what you did.`
              : "The First Beloved. Ten Little Creators. The Tumor Remembers. Demons and Saints. The Better Life."}
          </span>
        </button>

        <div className="mt-6 flex flex-col gap-2">
          {GATE.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTouch(item.id)}
              className={`w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${gateTouch === item.id ? "border-gold bg-rose/20" : "border-gold/30"}`}
            >
              <MarkGlyph mark={item.mark} />
              <span className="mt-1 block text-xl text-cream">{item.label}</span>
              <span className="mt-1 block text-lg italic text-cream/60">
                {gateTouch === item.id ? "The house will remember this." : "Touch."}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-lg text-cream/70">{mirrorLine}</p>
        <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={onWhispers}
                className="w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="font-display text-xs tracking-widest text-gold">OPEN</span>
                <span className="mt-1 block text-2xl text-cream">Whispers at Veyloryth</span>
                <span className="mt-1 block text-lg italic text-cream/70">
                  {whispersStarted
                    ? "Your night is still on this device."
                    : mirror && typeof mirror === "object"
                      ? `${mirror.fantasyName} is already on the card inside the door.`
                      : "The door, the three, the archive, Leyveil, and the diary."}
                </span>
              </button>
              <button
                type="button"
                onClick={onRoad}
                className="w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="font-display text-xs tracking-widest text-gold">UNWRITTEN · OPEN</span>
                <span className="mt-1 block text-2xl text-cream">The Vanishing Road</span>
                <span className="mt-1 block text-lg italic text-cream/70">
                  {roadStarted
                    ? "The gallery is still waiting where you left it."
                    : "Seven rooms. Each choice is a specific act, marked with a symbol. Written by A. L. Vantrell."}
                </span>
              </button>
              <button
                type="button"
                onClick={onSeal}
                className="w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="font-display text-xs tracking-widest text-gold">ONE HOUR · OPEN</span>
                <span className="mt-1 block text-2xl text-cream">The Sealed Name</span>
                <span className="mt-1 block text-lg italic text-cream/70">
                  {sealNote ??
                    "Conceal the name, or reveal it. Someone answers. A faction learns, or does not. The greeting after still knows."}
                </span>
              </button>
              <button
                type="button"
                onClick={onMirror}
                className="w-full border border-gold/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="font-display text-xs tracking-widest text-gold">OPTIONAL</span>
                <span className="mt-1 block text-2xl text-cream">The Obsidian Mirror</span>
                <span className="mt-1 block text-lg italic text-cream/70">
                  Sixteen questions. Accept a path, choose another reflection, or begin again. Answers are not stored.
                </span>
              </button>
              <button
                type="button"
                onClick={onValues}
                className="w-full border border-gold/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                <span className="font-display text-xs tracking-widest text-gold">OPTIONAL</span>
                <span className="mt-1 block text-2xl text-cream">The Eight Doors</span>
                <span className="mt-1 block text-lg italic text-cream/70">
                  {valueNote ??
                    "Eight questions, then a trial. Accept a path or begin again. Answers are not stored."}
                </span>
              </button>
            </div>
            <p className="mt-6 text-center text-lg italic text-cream/60">
              The nights you can enter are free. This house does not sell the decent ending, and it does not
              interrupt a scene with an advertisement.
            </p>
            <p className="mt-4 text-center">
              <Link to="/discover" className="font-display text-xs tracking-widest text-gold">
                THE PUBLIC PAGE
              </Link>
            </p>
      </div>
    </main>
  );
}