import { Eye, Flame, Flower2, KeyRound, Link2, Moon, type LucideIcon } from "lucide-react";
import type { Mark } from "@/lib/unwritten/vanishing";

const MARKS: Record<Mark, { Icon: LucideIcon; name: string }> = {
  key: { Icon: KeyRound, name: "Key" },
  rose: { Icon: Flower2, name: "Rose" },
  thread: { Icon: Link2, name: "Thread" },
  mirror: { Icon: Eye, name: "Mirror" },
  moon: { Icon: Moon, name: "Moon" },
  candle: { Icon: Flame, name: "Candle" },
};

export function MarkGlyph({ mark }: { mark: Mark }) {
  const { Icon, name } = MARKS[mark];
  return (
    <span className="inline-flex items-center gap-2 font-display text-xs tracking-widest text-gold">
      <Icon className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      {name}
    </span>
  );
}

export function MarkLegend() {
  return (
    <div className="mt-5">
      <p className="text-center text-lg italic text-cream/55">
        The mark is the kind of act. It is not a score.
      </p>
      <ul className="mt-3 grid grid-cols-3 gap-y-2">
        {(Object.keys(MARKS) as Mark[]).map((mark) => (
          <li key={mark} className="flex justify-center">
            <MarkGlyph mark={mark} />
          </li>
        ))}
      </ul>
    </div>
  );
}
