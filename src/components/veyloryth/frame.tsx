import type { ReactNode } from "react";
import { KeyRound } from "lucide-react";

export function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="border border-gold/40 bg-ink/90 p-px">
      <div className="border border-gold/15 px-5 py-8 sm:px-8 sm:py-10">{children}</div>
    </div>
  );
}

export function Rule() {
  return (
    <div className="my-6 flex items-center gap-3 text-gold" aria-hidden="true">
      <span className="h-px flex-1 bg-gold/40" />
      <KeyRound className="size-3.5" strokeWidth={1.5} />
      <span className="h-px flex-1 bg-gold/40" />
    </div>
  );
}

export function Wordmark({ kicker }: { kicker?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <KeyRound className="size-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
      {kicker ? (
        <p className="mt-4 font-display text-xs tracking-crest text-gold">{kicker}</p>
      ) : null}
      <h1 className="mt-3 font-display text-4xl tracking-word text-cream sm:text-5xl">VEYLORYTH</h1>
    </div>
  );
}
