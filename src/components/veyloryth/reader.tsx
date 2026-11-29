import { useEffect } from "react";
import { BookOpen, KeyRound, Undo2 } from "lucide-react";
import { present, doorOf } from "@/lib/story/content";
import { publicUrl } from "@/lib/story/media";
import { progressOf, type Save } from "@/lib/story/types";
import type { Block } from "@/lib/story/types";
import { DoorFilm } from "./door-film";
import { Journal } from "./journal";

const ROMAN = ["I", "II", "III", "IV"];

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === "kicker") {
          return (
            <p key={index} className="font-display text-xs tracking-crest text-gold">
              {block.text}
            </p>
          );
        }
        if (block.kind === "title") {
          return (
            <h2 key={index} className="mt-2 font-display text-3xl text-cream sm:text-4xl">
              {block.text}
            </h2>
          );
        }
        if (block.kind === "speaker") {
          return (
            <div key={index} className="mt-6">
              <p className="font-display text-sm tracking-widest text-gold">{block.name}</p>
              {block.aside ? <p className="text-base italic text-cream/55">{block.aside}</p> : null}
            </div>
          );
        }
        if (block.kind === "whisper") {
          return (
            <blockquote
              key={index}
              className="mt-5 border-l-2 border-rose pl-4 text-xl italic text-cream"
            >
              {block.text}
            </blockquote>
          );
        }
        if (block.kind === "letter") {
          return (
            <p key={index} className="mt-6 text-center font-display text-lg tracking-wide text-gold">
              {block.text}
            </p>
          );
        }
        if (block.kind === "plate") {
          return (
            <figure key={index} className="-mx-5 mt-8 sm:mx-0">
              <img
                src={publicUrl(block.src)}
                alt={block.alt}
                className={
                  block.fit === "contain"
                    ? "block max-h-[32rem] w-full bg-ink object-contain"
                    : block.focus === "top"
                      ? "block h-80 w-full object-cover object-top"
                      : block.focus === "right"
                        ? "block h-72 w-full object-cover object-right sm:h-96"
                        : "block h-auto w-full"
                }
              />
              {block.caption ? (
                <figcaption className="-mt-10 bg-gradient-to-t from-ink via-ink/80 to-transparent px-5 pt-8 pb-2 text-center font-display text-xs tracking-widest text-gold">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        if (block.kind === "film") {
          return (
            <figure key={index} className="-mx-5 mt-8 sm:mx-0">
              <video
                src={publicUrl(block.src)}
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="block max-h-[28rem] w-full bg-ink"
              />
              {block.caption ? (
                <figcaption className="px-4 py-3 text-center font-display text-xs tracking-widest text-gold">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        return (
          <p key={index} className="mt-4 text-xl text-cream/90">
            {block.text}
          </p>
        );
      })}
    </>
  );
}

export function Reader({
  save,
  journalOpen,
  onChoose,
  onReconsider,
  onKeep,
  onCover,
  onJournal,
}: {
  save: Save;
  journalOpen: boolean;
  onChoose: (id: string) => void;
  onReconsider: () => void;
  onKeep: () => void;
  onCover: () => void;
  onJournal: (open: boolean) => void;
}) {
  const { passage, blocks, choices } = present(save);
  const latest = save.echoes[save.echoes.length - 1];
  const progress = progressOf(passage.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [passage.id, save.echoes.length]);

  return (
    <div className="mx-auto grid min-h-svh w-full max-w-6xl grid-cols-1 gap-8 px-5 pt-6 pb-28 lg:grid-cols-3 lg:gap-10 lg:px-8 lg:pt-10 lg:pb-16">
      <article className="lg:col-span-2">
        <header className="mb-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCover}
            className="flex min-h-11 items-center gap-2 text-gold transition-transform duration-150 ease-out active:scale-[0.96]"
            aria-label="Return to the invitation. This night is kept."
          >
            <KeyRound className="size-4" strokeWidth={1.5} />
            <span className="font-display text-xs tracking-widest">VEYLORYTH</span>
          </button>
          <button
            type="button"
            onClick={() => onJournal(true)}
            className="flex min-h-11 items-center gap-2 border border-gold/30 px-3 font-display text-xs tracking-widest text-cream lg:hidden"
            aria-label={`Open echoes, ${save.echoes.length} kept`}
          >
            <BookOpen className="size-4 text-gold" />
            Echoes
            <span className="text-gold tabular-nums">{save.echoes.length}</span>
          </button>
        </header>

        <div
          className="mb-6 h-px bg-cream/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-label="Through the night"
        >
          <div className="h-px bg-gold" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>

        <div key={passage.id + save.echoes.length} className="rise">
          {latest ? (
            <p className="mb-6 border border-gold/25 px-4 py-3 text-center">
              <span className="block font-display text-xs tracking-crest text-gold">
                Echo · {latest.title}
              </span>
              <span className="mt-1 block text-lg italic text-cream/80">{latest.line}</span>
            </p>
          ) : null}
          <Blocks blocks={blocks} />
          {passage.id === "threshold" ? (
            <DoorFilm id={save.flags.door ?? doorOf(save)} autoPlay />
          ) : null}

          {choices.length > 0 ? (
            <div className="mt-8 flex flex-col gap-3">
              {choices.map((choice, index) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => onChoose(choice.id)}
                  className="w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out hover:border-gold active:scale-[0.96]"
                >
                  <span className="font-display text-xs tracking-widest text-gold">
                    {ROMAN[index] ?? String(index + 1)}
                  </span>
                  <span className="mt-1 block text-xl text-cream">{choice.label}</span>
                  <span className="mt-1 block text-lg italic text-cream/60">{choice.hint}</span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={onKeep}
              className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              KEEP THIS NIGHT
            </button>
          )}

          {save.history.length > 0 ? (
            <button
              type="button"
              onClick={onReconsider}
              className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55 transition-transform duration-150 ease-out hover:text-cream active:scale-[0.96]"
            >
              <Undo2 className="size-4" />
              <span className="font-display text-xs tracking-widest">RECONSIDER THE LAST STEP</span>
            </button>
          ) : null}
        </div>
      </article>

      <aside className="sticky top-16 hidden h-fit max-h-[calc(100svh-5rem)] overflow-y-auto border-l border-gold/25 pl-6 lg:block">
        <Journal save={save} />
      </aside>

      {journalOpen ? (
        <div className="fixed inset-0 z-30 overflow-y-auto bg-ink px-5 py-6 lg:hidden" role="dialog" aria-modal="true" aria-label="Echoes">
          <Journal save={save} onClose={() => onJournal(false)} />
        </div>
      ) : null}
    </div>
  );
}
