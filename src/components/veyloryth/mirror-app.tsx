import { useEffect, useState, type ReactNode } from "react";
import { Flower2, KeyRound, Moon } from "lucide-react";
import {
  FACES,
  QUESTIONS,
  VEILED,
  judge,
  routeFor,
  type ChosenRoute,
  type FaceKey,
} from "@/lib/mirror/rite";

const STORE = "veyloryth-mirror-v1";

type Phase = "invite" | "gate" | "ask" | "result" | "night";

type Kept = {
  invited: boolean;
  ageOk: boolean;
  route: ChosenRoute | null;
};

const EMPTY: Kept = { invited: false, ageOk: false, route: null };

function readKept(): Kept {
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Kept>;
    return {
      invited: Boolean(parsed.invited),
      ageOk: Boolean(parsed.ageOk),
      route: parsed.route ?? null,
    };
  } catch {
    return EMPTY;
  }
}

function writeKept(next: Kept) {
  localStorage.setItem(STORE, JSON.stringify(next));
}

function downloadRoute(route: ChosenRoute) {
  const blob = new Blob([JSON.stringify(route, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "veyloryth-mirror-choice.json";
  link.click();
  URL.revokeObjectURL(url);
}

export function MirrorApp() {
  const [kept, setKept] = useState<Kept>(EMPTY);
  const [phase, setPhase] = useState<Phase>("invite");
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [echo, setEcho] = useState<string | null>(null);
  const [earlier, setEarlier] = useState<string | null>(null);

  useEffect(() => {
    const stored = readKept();
    setKept(stored);
    if (stored.route) setPhase("night");
    else if (stored.ageOk) setPhase("ask");
    else if (stored.invited) setPhase("gate");
  }, []);

  function save(next: Kept) {
    setKept(next);
    writeKept(next);
  }

  function beginAgain() {
    setPicks([]);
    setStep(0);
    setEcho(null);
    setEarlier(null);
    const next = { ...kept, route: null };
    save(next);
    setPhase("ask");
  }

  function accept(face: FaceKey | "veiled") {
    const route = routeFor(face);
    save({ ...kept, route });
    setEcho(null);
    setEarlier(null);
    setPhase("night");
  }

  function choose(index: number) {
    const nextPicks = [...picks.slice(0, step), index];
    setPicks(nextPicks);
    if (step + 1 >= QUESTIONS.length) {
      setPhase("result");
      return;
    }
    setStep(step + 1);
  }

  if (phase === "invite") {
    return (
      <Screen>
        <Door />
        <p className="text-center font-display text-xs tracking-crest text-gold">AFTER MIDNIGHT</p>
        <h1 className="mt-3 text-center font-display text-4xl leading-tight text-cream">
          You have been invited to Veyloryth
        </h1>
        <p className="mt-6 text-center text-2xl italic text-cream">“I have been waiting for you.”</p>
        <p className="mt-4 text-center text-xl leading-relaxed text-cream-dim">
          Black wood. Ancient gold. No handle. Only a keyhole. The mirror inside does not keep your answers.
          It keeps only the path you accept.
        </p>
        <Primary
          onClick={() => {
            save({ ...kept, invited: true });
            setPhase("gate");
          }}
        >
          ENTER VEYLORYTH
        </Primary>
      </Screen>
    );
  }

  if (phase === "gate") {
    return (
      <Screen>
        <p className="text-center font-display text-xs tracking-crest text-gold">THE THRESHOLD</p>
        <h1 className="mt-3 text-center font-display text-4xl text-cream">This house is for adults.</h1>
        <p className="mt-4 text-center text-xl leading-relaxed text-cream-dim">
          The nights are choice-driven and emotionally intense. Nothing is sold to unlock a decent ending.
        </p>
        <Primary
          onClick={() => {
            save({ ...kept, ageOk: true });
            setPhase("ask");
          }}
        >
          I AM EIGHTEEN OR OLDER
        </Primary>
        <button
          type="button"
          className="mt-4 min-h-11 w-full text-lg text-cream-dim"
          onClick={() => setPhase("invite")}
        >
          Step back
        </button>
      </Screen>
    );
  }

  if (phase === "ask") {
    const question = QUESTIONS[step];
    if (!question) return null;
    const progress = Math.round((step / QUESTIONS.length) * 100);
    return (
      <Screen>
        <p className="font-display text-xs tracking-crest text-gold">THE OBSIDIAN MIRROR</p>
        <p className="mt-2 font-display text-xs tracking-widest text-cream-dim">
          {String(step + 1).padStart(2, "0")} / {String(QUESTIONS.length).padStart(2, "0")}
        </p>
        <div className="mt-4 h-px w-full bg-line">
          <div className="h-px bg-gold" style={{ width: `${progress}%` }} />
        </div>
        <h1 className="mt-8 font-display text-3xl leading-snug text-cream">{question.prompt}</h1>
        <div className="mt-8 flex flex-col gap-3">
          {question.options.map((option, index) => (
            <button
              key={option.text}
              type="button"
              onClick={() => choose(index)}
              className="min-h-14 border border-line bg-ink-2 px-4 py-4 text-left text-xl leading-snug text-cream transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              {option.text}
            </button>
          ))}
        </div>
        {step > 0 ? (
          <button
            type="button"
            className="mt-6 min-h-11 text-lg text-gold"
            onClick={() => setStep(step - 1)}
          >
            Reconsider the last answer
          </button>
        ) : null}
      </Screen>
    );
  }

  if (phase === "result") {
    const result = judge(picks);
    const offered: FaceKey | "veiled" = result.veiled ? "veiled" : result.top;
    const other: FaceKey = result.veiled ? result.top : result.second;
    const face = offered === "veiled" ? null : FACES[offered];
    return (
      <Screen>
        <p className="text-center font-display text-xs tracking-crest text-gold">
          {offered === "veiled" ? "THE GLASS CHANGED" : "A REFLECTION"}
        </p>
        {offered === "veiled" ? (
          <>
            <p className="mt-6 text-center text-2xl italic text-cream">{VEILED.oracle}</p>
            <h1 className="mt-6 text-center font-display text-4xl text-cream">{VEILED.fantasy}</h1>
            <p className="mt-4 text-center text-xl leading-relaxed text-cream-dim">{VEILED.line}</p>
            <Traits
              gift={VEILED.gift}
              hunger={VEILED.hunger}
              contradiction={VEILED.contradiction}
              shadow={VEILED.shadow}
              invitation={VEILED.invitation}
            />
          </>
        ) : face ? (
          <>
            <h1 className="mt-4 text-center font-display text-4xl text-cream">{face.fantasy}</h1>
            <p className="mt-2 text-center text-lg text-gold">{face.original}</p>
            <p className="mt-6 text-center text-2xl italic leading-relaxed text-cream">{face.oracle}</p>
            <p className="mt-3 text-center text-xl text-cream-dim">{face.promise}</p>
            <Traits
              gift={face.gift}
              hunger={face.hunger}
              contradiction={face.contradiction}
              shadow={face.shadow}
              invitation={face.invitation}
            />
          </>
        ) : null}
        <Primary onClick={() => accept(offered)}>ACCEPT THIS PATH</Primary>
        <button
          type="button"
          className="mt-3 min-h-12 w-full border border-gold-dim px-4 py-3 text-lg text-cream"
          onClick={() => accept(other)}
        >
          Choose another reflection — {FACES[other].fantasy}
        </button>
        <button type="button" className="mt-3 min-h-11 w-full text-lg text-cream-dim" onClick={beginAgain}>
          Begin again
        </button>
        <p className="mt-6 text-center text-lg italic text-cream-dim">
          Individual answers are not stored. Only a path you accept can leave the glass.
        </p>
      </Screen>
    );
  }

  const route = kept.route;
  if (!route) return null;
  const remembered =
    route.chosenPath === "veiled" ? VEILED.oracle : FACES[route.chosenPath as FaceKey]?.oracle;

  return (
    <Screen>
      <p className="text-center font-display text-xs tracking-crest text-gold">THE HOUSE REMEMBERS</p>
      <h1 className="mt-3 text-center font-display text-4xl text-cream">{route.fantasyName}</h1>
      <p className="mt-3 text-center text-xl italic text-cream">{remembered}</p>
      <p className="mt-2 text-center text-lg text-cream-dim">{route.promise}</p>
      <div className="mt-8 border border-line bg-ink-2 px-4 py-5">
        <p className="font-display text-xs tracking-widest text-gold">THE LIBRARY</p>
        <p className="mt-3 text-xl leading-relaxed text-cream">
          One black book has no title. Before you touch it, {route.fantasyName} is already on the cover. Under
          it: “This book contains a life you have not lived yet.” A door opens behind you.
        </p>
        <p className="mt-3 text-xl italic text-cream-dim">“You shouldn’t have found that.”</p>
      </div>
      {earlier ? <p className="mt-4 text-lg italic text-gold">Earlier, the house kept this: {earlier}</p> : null}
      {echo ? <p className="mt-4 text-xl leading-relaxed text-cream">{echo}</p> : null}
      <div className="mt-6 flex flex-col gap-3">
        <NightChoice
          label="Open the book"
          onClick={() => {
            setEarlier(echo);
            setEcho(
              `The cover keeps ${route.fantasyName}. The first line is the promise you accepted, not a verdict.`,
            );
          }}
        />
        <NightChoice
          label="Follow the voice"
          onClick={() => {
            setEarlier(echo);
            setEcho("The whisper uses the path you accepted. It does not ask you to explain the answers.");
          }}
        />
        <NightChoice
          label="Close it and walk away"
          onClick={() => {
            setEarlier(echo);
            setEcho("You leave. The keyhole still holds the path. You may choose differently next time.");
          }}
        />
      </div>
      <div className="mt-8 flex items-center justify-center gap-8 text-gold">
        <KeyRound aria-hidden="true" />
        <Flower2 aria-hidden="true" />
        <Moon aria-hidden="true" />
      </div>
      <button
        type="button"
        className="mt-8 min-h-12 w-full border border-gold px-4 py-3 font-display text-sm tracking-widest text-cream"
        onClick={() => downloadRoute(route)}
      >
        EXPORT THE CHOSEN ROUTE
      </button>
      <button type="button" className="mt-3 min-h-11 w-full text-lg text-cream-dim" onClick={beginAgain}>
        Begin again
      </button>
    </Screen>
  );
}

function Screen({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-svh w-full max-w-xl px-5 py-10 pb-16">
      {children}
    </main>
  );
}

function Door() {
  return (
    <div className="relative mb-8 h-80 overflow-hidden border border-gold-dim bg-ink-2">
      <div className="absolute inset-6 border border-gold/70" />
      <div className="absolute inset-10 border border-line" />
      <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold">
        <KeyRound className="text-gold" aria-hidden="true" />
      </div>
      <Flower2 className="absolute right-8 bottom-8 text-rose" aria-hidden="true" />
      <span className="sr-only">A black door edged in gold, no handle, only a keyhole, and a rose.</span>
    </div>
  );
}

function Primary({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
    >
      {children}
    </button>
  );
}

function NightChoice({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-12 border border-line px-4 py-3 text-left text-xl text-cream active:scale-[0.98]"
    >
      {label}
    </button>
  );
}

function Traits({
  gift,
  hunger,
  contradiction,
  shadow,
  invitation,
}: {
  gift: string;
  hunger: string;
  contradiction: string;
  shadow: string;
  invitation: string;
}) {
  const rows = [
    ["Gift", gift],
    ["Hunger", hunger],
    ["Contradiction", contradiction],
    ["Shadow", shadow],
    ["Invitation", invitation],
  ];
  return (
    <dl className="mt-8 flex flex-col gap-4">
      {rows.map(([label, text]) => (
        <div key={label} className="border-t border-line pt-3">
          <dt className="font-display text-xs tracking-widest text-gold">{label}</dt>
          <dd className="mt-1 text-xl leading-relaxed text-cream">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
