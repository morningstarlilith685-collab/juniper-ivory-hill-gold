import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "How Choices Echo — Veyloryth";
const DESCRIPTION =
  "In Veyloryth, a choice becomes an echo. The house remembers who you protected, what you told, and what you refused. You may choose differently next time.";

export const Route = createFileRoute("/echoes")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: EchoesPage,
});

function EchoesPage() {
  return (
    <main className="mx-auto min-h-svh w-full max-w-xl px-5 py-12">
      <p className="font-display text-xs tracking-crest text-gold">HOW IT WORKS</p>
      <h1 className="mt-3 font-display text-4xl text-cream">Where every decision leaves an echo</h1>
      <p className="mt-6 text-xl leading-relaxed text-cream/90">{DESCRIPTION}</p>
      <p className="mt-4 text-lg leading-relaxed text-cream/75">
        An echo is the act, not a verdict. Knock, lie, conceal a name, or carry a path through the door. The
        next scene can quote it. Leaving the house does not erase it. Nothing here is a personality test.
      </p>
      <Link
        to="/discover"
        className="mt-10 flex min-h-12 items-center justify-center border border-gold/30 font-display text-xs tracking-widest text-cream"
      >
        BACK TO THE HOUSE PAGE
      </Link>
    </main>
  );
}
