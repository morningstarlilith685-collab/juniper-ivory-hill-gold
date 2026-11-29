import { useState } from "react";
import {
  CONTRADICTIONS,
  NAMES,
  QUESTIONS,
  VEILED,
  answerById,
  facingOf,
  judge,
  type Calling,
  type CallingId,
} from "@/lib/story/naming";

function Parts({ id }: { id: CallingId }) {
  const face = facingOf(id);
  const rows = [
    ["Gift", face.gift],
    ["Hunger", face.hunger],
    ["Contradiction", face.contradiction],
    ["Shadow", face.shadow],
    ["Invitation", face.invitation],
  ] as const;
  return (
    <dl className="mt-8 flex flex-col gap-5">
      {rows.map(([label, text]) => (
        <div key={label}>
          <dt className="font-display text-xs tracking-crest text-gold">{label}</dt>
          <dd className="mt-1 text-lg text-cream/90">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Naming({
  onDone,
  onCover,
}: {
  onDone: (id: CallingId) => void;
  onCover: () => void;
}) {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [calling, setCalling] = useState<Calling | null>(null);
  const question = QUESTIONS[step];

  if (calling) {
    const veiled = calling.id === "veiled";
    const face = facingOf(calling.id);
    return (
      <main className="mx-auto flex min-h-svh w-full max-w-xl flex-col px-5 pt-8 pb-28">
        <p className="text-center font-display text-xs tracking-crest text-gold">
          {veiled ? "THE NIGHT TRIED TO FILE YOU" : "THE NIGHT NAMES YOU"}
        </p>
        {veiled ? (
          <>
            <p className="mt-6 text-center text-2xl italic text-cream">{VEILED.lead}</p>
            <p className="mt-2 text-center text-2xl italic text-gold">{VEILED.refused}</p>
          </>
        ) : null}
        <h1 className="mt-6 text-center font-display text-4xl text-cream">{face.title}</h1>
        {veiled ? (
          <>
            <p className="mt-4 text-center text-xl italic text-cream/85">{VEILED.line}</p>
            <p className="mt-4 text-center text-lg text-cream/70">
              The nearer name was {NAMES[calling.nearer].title}. It did not hold.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-center text-lg italic text-cream/80">
              {calling.pairs.map((pair) => (
                <li key={pair}>{CONTRADICTIONS[pair]}</li>
              ))}
            </ul>
          </>
        ) : null}
        <Parts id={calling.id} />
        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              setCalling(null);
              setPicks([]);
              setStep(0);
            }}
            className="min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            ASK AGAIN
          </button>
          <button
            type="button"
            onClick={onCover}
            className="min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            RETURN TO THE DOOR
          </button>
        </div>
      </main>
    );
  }

  if (!question) return null;

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-xl flex-col px-5 pt-8 pb-28">
      <p className="font-display text-xs tracking-crest text-gold">
        THE NAMING · {step + 1} / {QUESTIONS.length}
      </p>
      <div
        className="mt-4 h-px bg-cream/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={step}
        aria-label="Through the naming"
      >
        <div className="h-px bg-gold" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
      </div>
      <h1 className="mt-8 font-display text-3xl text-cream">{question.prompt}</h1>
      <div className="mt-8 flex flex-col gap-3">
        {question.answers.map((answer) => (
          <button
            key={answer.id}
            type="button"
            onClick={() => {
              const next = [...picks, answer.id];
              if (step + 1 >= QUESTIONS.length) {
                const chosen = next.map((id) => answerById(id)).filter((item) => item != null);
                const result = judge(chosen);
                setCalling(result);
                onDone(result.id);
                return;
              }
              setPicks(next);
              setStep(step + 1);
            }}
            className="w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            <span className="block text-xl text-cream">{answer.label}</span>
            <span className="mt-1 block text-lg italic text-cream/60">{answer.hint}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onCover}
        className="mt-6 min-h-11 font-display text-xs tracking-widest text-cream/50"
      >
        LEAVE THE NAMING
      </button>
    </main>
  );
}
