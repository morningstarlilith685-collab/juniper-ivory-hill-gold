import { X } from "lucide-react";
import { remembers } from "@/lib/story/memory";
import { CAST, STATS, type Save, type Stat } from "@/lib/story/types";

const STAT_LABEL: Record<Stat, string> = {
  trust: "Trust",
  desire: "Desire",
  loyalty: "Loyalty",
  fear: "Fear",
};

function Meter({ label, value, fear }: { label: string; value: number; fear?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 font-display text-xs tracking-widest text-cream/55">{label}</span>
      <div
        className="flex gap-1"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={10}
        aria-valuenow={value}
        aria-label={`${label} ${value} out of 10`}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <span
            key={index}
            className={
              index < value
                ? fear
                  ? "h-2 w-2 bg-rose"
                  : "h-2 w-2 bg-gold"
                : "h-2 w-2 bg-cream/15"
            }
          />
        ))}
      </div>
    </div>
  );
}

export function Journal({ save, onClose }: { save: Save; onClose?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-xs tracking-crest text-gold">THE NIGHT SO FAR</p>
          <h2 className="mt-2 font-display text-2xl text-cream">Echoes</h2>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="flex size-11 items-center justify-center border border-gold/30 text-gold transition-transform duration-150 ease-out active:scale-[0.96]"
            aria-label="Close echoes"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>

      {save.echoes.length === 0 ? (
        <p className="italic text-cream/70">Nothing has been chosen. The house is listening anyway.</p>
      ) : (
        <ol className="flex flex-col gap-5">
          {save.echoes.map((item, index) => (
            <li key={item.id} className="border-t border-gold/20 pt-4">
              <p className="font-display text-xs tracking-widest text-gold">
                {String(index + 1).padStart(2, "0")} · {item.title}
              </p>
              <p className="mt-1 text-lg italic text-cream/85">{item.line}</p>
            </li>
          ))}
        </ol>
      )}

      <h3 className="mt-10 font-display text-xs tracking-crest text-gold">BONDS</h3>
      {save.met.length === 0 ? (
        <p className="mt-3 italic text-cream/70">You have not been claimed, and you have not claimed anyone.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-6">
          {save.met.map((id) => {
            const person = CAST[id];
            const bond = save.bonds[id];
            return (
              <li key={id}>
                <p className="font-display text-lg text-cream">{person.name}</p>
                <p className="text-base italic text-cream/60">{person.title}</p>
                <p className="mt-2 text-base text-cream/80">{person.line}</p>
                <p className="mt-2 text-base text-cream/75">
                  <span className="font-display text-xs tracking-widest text-gold">Wants </span>
                  {person.want}
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {STATS.map((stat) => (
                    <Meter
                      key={stat}
                      label={STAT_LABEL[stat]}
                      value={bond[stat]}
                      fear={stat === "fear"}
                    />
                  ))}
                </div>
                <p className="mt-3 font-display text-xs tracking-widest text-gold">Remembers</p>
                <p className="mt-1 text-lg italic text-cream/85">{remembers(id, save.flags)}</p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
