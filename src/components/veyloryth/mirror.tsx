import { useState } from "react";
import { publicUrl } from "@/lib/story/media";
import {
  RITE,
  RITE_KEYS,
  RITE_QUESTIONS,
  downloadRoute,
  routeOf,
  scoreRite,
  type RiteFace,
  type RiteRoute,
  type RiteWeight,
} from "@/lib/story/mirror-rite";

export function Mirror({
  onAccept,
  onPass,
}: {
  onAccept: (route: RiteRoute) => void;
  onPass: () => void;
}) {
  const [step, setStep] = useState<"intro" | "ask" | "result">("intro");
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => RITE_QUESTIONS.map(() => null));
  const [face, setFace] = useState<RiteFace | null>(null);
  const [tiedFaces, setTiedFaces] = useState<RiteFace[]>([]);
  const [openPaths, setOpenPaths] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [weight, setWeight] = useState<RiteWeight>("open");

  const question = RITE_QUESTIONS[index];
  const picked = picks[index];

  function begin() {
    setPicks(RITE_QUESTIONS.map(() => null));
    setIndex(0);
    setFace(null);
    setTiedFaces([]);
    setOpenPaths(false);
    setAccepted(false);
    setWeight("open");
    setStep("ask");
  }

  function finish(nextPicks: (number | null)[]) {
    const scored = scoreRite(nextPicks.map((pick) => pick ?? -1));
    setFace(scored.faces[0] ?? null);
    setTiedFaces(scored.tied ? scored.faces : []);
    setOpenPaths(false);
    setStep("result");
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28">
      {step === "intro" ? (
        <img
          src={publicUrl("/brand/living-mirror.gif")}
          alt="An oval gold mirror beside a gothic window, a candle burning, the moon behind cloud."
          className="block h-auto w-full"
        />
      ) : null}
      <div className="mx-auto w-full max-w-xl px-5 pt-8">
        {step === "intro" ? (
          <>
            <p className="text-center font-display text-xs tracking-crest text-gold">THE MIRROR OF EIGHT</p>
            <h1 className="mt-2 text-center font-display text-3xl text-cream">
              Eight reflections await. None can tell you who you must become.
            </h1>
            <p className="mt-4 text-center text-lg italic text-rose">
              Sixteen quiet questions. Your answers shape the stories that find you.
            </p>
            <p className="mt-3 text-center text-lg text-cream/70">
              Nothing is diagnosed. Everything is offered. Only the path you accept is remembered.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={begin}
                className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
              >
                STEP INTO THE MIRROR
              </button>
              <button
                type="button"
                onClick={onPass}
                className="min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70"
              >
                PASS WITHOUT A REFLECTION
              </button>
            </div>
          </>
        ) : null}

        {step === "ask" && question ? (
          <>
            <p className="font-display text-xs tracking-widest text-gold">
              QUESTION {index + 1} OF {RITE_QUESTIONS.length}
            </p>
            <div className="mt-3 h-px w-full bg-gold/20">
              <div
                className="h-px bg-gold"
                style={{ width: `${(index / RITE_QUESTIONS.length) * 100}%` }}
              />
            </div>
            <h1 className="mt-6 font-display text-3xl text-cream">{question.text}</h1>
            <div className="mt-6 flex flex-col gap-3">
              {question.options.map((option, optionIndex) => (
                <button
                  key={option.text}
                  type="button"
                  onClick={() =>
                    setPicks((current) => current.map((item, itemIndex) => (itemIndex === index ? optionIndex : item)))
                  }
                  className={`w-full border px-4 py-3 text-left text-xl transition-transform duration-150 ease-out active:scale-[0.96] ${picked === optionIndex ? "border-gold bg-rose/25 text-cream" : "border-gold/30 text-cream/85"}`}
                >
                  {option.text}
                </button>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setIndex((value) => Math.max(0, value - 1))}
                className="min-h-12 flex-1 border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
                style={{ visibility: index === 0 ? "hidden" : "visible" }}
              >
                BACK
              </button>
              <button
                type="button"
                disabled={picked === null}
                onClick={() => {
                  if (picked === null) return;
                  if (index < RITE_QUESTIONS.length - 1) setIndex((value) => value + 1);
                  else finish(picks);
                }}
                className="min-h-12 flex-1 border border-gold bg-rose/30 px-4 py-3 font-display text-xs tracking-widest text-cream disabled:opacity-40"
              >
                {index === RITE_QUESTIONS.length - 1 ? "SEE THE REFLECTION" : "CONTINUE"}
              </button>
            </div>
          </>
        ) : null}

        {step === "result" && face ? (
          <>
            <p className="text-center font-display text-xs tracking-crest text-gold">THE MIRROR SPEAKS</p>
            <h1 className="mt-3 text-center font-display text-4xl text-cream">{face.fantasy}</h1>
            <p className="mt-2 text-center font-display text-xs tracking-widest text-cream/55">{face.neutral}</p>
            <p className="mt-4 text-center text-2xl italic text-gold">“{face.oracle}”</p>
            <p className="mt-4 text-center text-xl text-cream/80">{face.promise}</p>
            <p className="mt-3 text-center text-lg italic text-cream/55">
              {tiedFaces.length > 1
                ? "These paths answered equally. Choose the reflection you will carry. It is not a verdict."
                : "This path appeared most often. It is not a verdict."}
            </p>
            {tiedFaces.length > 1 ? (
              <div className="mt-4 flex flex-col gap-2">
                {tiedFaces.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFace(item)}
                    className={`border px-4 py-3 text-left ${face.key === item.key ? "border-gold bg-rose/20" : "border-gold/30"}`}
                  >
                    <span className="block text-xl text-cream">{item.fantasy}</span>
                    <span className="mt-1 block text-lg italic text-cream/65">{item.promise}</span>
                  </button>
                ))}
              </div>
            ) : null}
            {accepted ? (
              <p className="mt-8 text-center text-xl text-gold">The mirror closes. Your path is set.</p>
            ) : (
              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const route = routeOf(face, weight);
                    downloadRoute(route);
                    setAccepted(true);
                    onAccept(route);
                  }}
                  className="min-h-12 border border-gold bg-rose/30 px-4 py-3 text-left"
                >
                  <span className="block text-xl text-cream">Accept this path</span>
                  <span className="mt-1 block text-lg italic text-cream/65">
                    Only this route is kept. The answers are discarded.
                  </span>
                </button>
                <fieldset className="border border-gold/25 px-4 py-4">
                  <legend className="px-2 text-lg text-cream/80">
                    How should the story hold this promise? You can skip this.
                  </legend>
                  <div className="mt-2 flex flex-col gap-2">
                    {(
                      [
                        ["harder", "Lean harder"],
                        ["light", "Keep it light"],
                        ["open", "Leave it open"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setWeight(id)}
                        className={`min-h-12 border px-4 py-3 text-left text-xl ${weight === id ? "border-gold bg-rose/20 text-cream" : "border-gold/30 text-cream/80"}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button
                  type="button"
                  onClick={() => setOpenPaths((open) => !open)}
                  className="min-h-12 border border-gold/35 px-4 py-3 text-left"
                >
                  <span className="block text-xl text-cream">Choose another reflection</span>
                  <span className="mt-1 block text-lg italic text-cream/65">
                    The mirror shows one reflection. You may step toward another.
                  </span>
                </button>
                <button
                  type="button"
                  onClick={begin}
                  className="min-h-12 border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
                >
                  BEGIN AGAIN
                </button>
              </div>
            )}
            {openPaths ? (
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-lg italic text-cream/60">Choose any reflection. Each line is a promise, not a wound.</p>
                {RITE_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setFace(RITE[key]);
                      setTiedFaces([]);
                      setOpenPaths(false);
                    }}
                    className="border border-gold/30 px-4 py-3 text-left"
                  >
                    <span className="block text-xl text-cream">{RITE[key].fantasy}</span>
                    <span className="mt-1 block text-lg italic text-cream/65">{RITE[key].promise}</span>
                  </button>
                ))}
              </div>
            ) : null}
            <p className="mt-6 text-center text-lg italic text-cream/50">
              Only your final chosen path will be remembered. Individual answers are never stored.
            </p>
            {accepted ? (
              <button
                type="button"
                onClick={onPass}
                className="mt-6 min-h-12 w-full border border-gold px-4 py-3 font-display text-xs tracking-widest text-cream"
              >
                RETURN TO THE HOUSE
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </main>
  );
}
