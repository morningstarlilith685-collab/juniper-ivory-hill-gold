import { useState } from "react";
import { Compass, Diamond, Flame, Moon, Scale, Sparkles, SunMedium, Flower2, type LucideIcon } from "lucide-react";
import {
  VALUE_QUESTIONS,
  archetypeById,
  downloadValueRoute,
  leadingIds,
  routeOf,
  tallyValues,
  type ValueArchetype,
  type ValueLeaning,
  type ValueRoute,
} from "@/lib/story/value-mirror";

const ICONS: LucideIcon[] = [Scale, Sparkles, Flame, SunMedium, Flower2, Diamond, Moon, Compass];

export function ValueMirror({
  onAccept,
  onHouse,
}: {
  onAccept: (route: ValueRoute) => void;
  onHouse: () => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [faceId, setFaceId] = useState<number | null>(null);
  const [tied, setTied] = useState<number[]>([]);
  const [leaning, setLeaning] = useState<ValueLeaning | null>(null);
  const [accepted, setAccepted] = useState(false);

  function begin() {
    setStep(0);
    setAnswers([]);
    setFaceId(null);
    setTied([]);
    setLeaning(null);
    setAccepted(false);
  }

  function pick(archetype: number) {
    const next = [...answers, archetype];
    if (next.length < VALUE_QUESTIONS.length) {
      setAnswers(next);
      setStep(next.length);
      return;
    }
    const leaders = leadingIds(tallyValues(next));
    setAnswers(next);
    setTied(leaders);
    setFaceId(leaders[0] ?? 0);
    setStep(VALUE_QUESTIONS.length);
  }

  const asking = step < VALUE_QUESTIONS.length;
  const question = asking ? VALUE_QUESTIONS[step] : null;
  const face = faceId === null ? null : archetypeById(faceId);

  return (
    <main className="mx-auto min-h-svh w-full max-w-xl px-5 pt-8 pb-28">
      {asking && question ? (
        <>
          <p className="text-center font-display text-xs tracking-crest text-gold">
            THE EIGHT DOORS · {step + 1} OF {VALUE_QUESTIONS.length}
          </p>
          <h1 className="mt-3 text-center font-display text-3xl text-cream">{question.title}</h1>
          <p className="mt-4 text-center text-xl text-cream/85">{question.prompt}</p>
          <p className="mt-3 text-center text-lg italic text-cream/55">
            A fictional door. Not a reading of you. Answer as yourself, or as the one you mean to play.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {question.options.map((option) => {
              const Icon = ICONS[option.archetype] ?? Compass;
              return (
                <button
                  key={option.text}
                  type="button"
                  onClick={() => pick(option.archetype)}
                  className="border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
                >
                  <Icon className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <span className="mt-2 block text-xl text-cream">{option.text}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {!asking && face ? (
        <>
          <p className="text-center font-display text-xs tracking-crest text-gold">{face.value.toUpperCase()}</p>
          <h1 className="mt-3 text-center font-display text-4xl text-cream">{face.name}</h1>
          <p className="mt-4 text-center text-2xl italic text-gold">“{face.reflection}”</p>
          <p className="mt-4 text-center text-lg text-cream/80">{face.route}</p>
          {tied.length > 1 ? (
            <div className="mt-6 flex flex-col gap-2">
              <p className="text-center text-lg italic text-cream/60">
                More than one door answered equally. Choose which trial you will face. It is not a verdict.
              </p>
              {tied.map((id) => {
                const item = archetypeById(id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setFaceId(item.id);
                      setLeaning(null);
                    }}
                    className={`border px-4 py-3 text-left ${face.id === item.id ? "border-gold bg-rose/20" : "border-gold/30"}`}
                  >
                    <span className="block text-xl text-cream">{item.name}</span>
                    <span className="mt-1 block text-lg italic text-cream/65">{item.value}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-4 text-center text-lg italic text-cream/55">
              This door appeared most often. It is a path, not a verdict.
            </p>
          )}

          <div className="mt-8 flex flex-col gap-4">
            <Facet label="Gift" text={face.gift} />
            <Facet label="Hunger" text={face.hunger} />
            <Facet label="Contradiction" text={face.contradiction} />
            <Facet label="Shadow" text={face.shadowLine} />
            <Facet label="Invitation" text={face.invitation} />
          </div>
          <p className="mt-4 text-center text-lg italic text-cream/55">
            A hunger is not a leash. This door does not spend you, and neither trial is the correct way to play.
          </p>

          <h2 className="mt-10 text-center font-display text-2xl text-cream">The trial</h2>
          <p className="mt-3 text-center text-xl text-cream/85">{face.trial}</p>
          <div className="mt-6 flex flex-col gap-3">
            <TrialButton
              face={face}
              leaning="protective"
              active={leaning === "protective"}
              onPick={() => setLeaning("protective")}
            />
            <TrialButton
              face={face}
              leaning="shadow"
              active={leaning === "shadow"}
              onPick={() => setLeaning("shadow")}
            />
          </div>
          <p className="mt-4 text-center text-lg italic text-cream/55">
            Neither face is the correct personality. {face.protective} and {face.shadow} are proposed names for the
            company a choice keeps. You can accept one and choose differently next time.
          </p>

          {accepted ? (
            <p className="mt-8 text-center text-xl text-gold">The door closes on the path you accepted. The answers are gone.</p>
          ) : (
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                disabled={!leaning}
                onClick={() => {
                  if (!leaning) return;
                  const route = routeOf(face, leaning);
                  downloadValueRoute(route);
                  setAccepted(true);
                  onAccept(route);
                }}
                className="min-h-12 border border-gold bg-rose/30 px-4 py-3 text-left disabled:opacity-40"
              >
                <span className="block text-xl text-cream">Accept this path</span>
                <span className="mt-1 block text-lg italic text-cream/65">
                  Only the door and the trial are kept. The eight answers are not stored.
                </span>
              </button>
              <button
                type="button"
                onClick={begin}
                className="min-h-12 border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
              >
                BEGIN AGAIN
              </button>
            </div>
          )}
        </>
      ) : null}

      <button
        type="button"
        onClick={onHouse}
        className="mt-8 min-h-12 w-full border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/60"
      >
        RETURN TO THE HOUSE
      </button>
    </main>
  );
}

function Facet({ label, text }: { label: string; text: string }) {
  return (
    <div className="border-t border-line pt-3">
      <p className="font-display text-xs tracking-widest text-gold">{label}</p>
      <p className="mt-1 text-xl text-cream/90">{text}</p>
    </div>
  );
}

function TrialButton({
  face,
  leaning,
  active,
  onPick,
}: {
  face: ValueArchetype;
  leaning: ValueLeaning;
  active: boolean;
  onPick: () => void;
}) {
  const name = leaning === "protective" ? face.protective : face.shadow;
  const label = leaning === "protective" ? face.protectiveChoice : face.shadowChoice;
  return (
    <button
      type="button"
      onClick={onPick}
      className={`border px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${active ? "border-gold bg-rose/20" : "border-gold/35"}`}
    >
      <span className="font-display text-xs tracking-widest text-gold">{name}</span>
      <span className="mt-2 block text-xl text-cream">{label}</span>
    </button>
  );
}
