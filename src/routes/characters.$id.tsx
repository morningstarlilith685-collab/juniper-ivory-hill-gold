import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { publicUrl } from "@/lib/story/media";
import { CAST, type CharacterId } from "@/lib/story/types";

const IDS = ["seraphine", "cassian", "mar"] as const;

export const Route = createFileRoute("/characters/$id")({
  loader: ({ params }) => {
    if (!IDS.includes(params.id as CharacterId)) throw notFound();
    return { id: params.id as CharacterId };
  },
  head: ({ loaderData }) => {
    const person = loaderData ? CAST[loaderData.id] : null;
    const title = person ? `${person.name} — Veyloryth` : "Veyloryth";
    const description = person
      ? `${person.name}. ${person.line} ${person.want}`
      : "A character in Veyloryth.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CharacterPage,
});

function CharacterPage() {
  const { id } = Route.useLoaderData();
  const person = CAST[id];
  return (
    <main className="mx-auto min-h-svh w-full max-w-xl px-5 py-12">
      <img
        src={publicUrl(person.portrait)}
        alt=""
        className="aspect-[3/4] w-full object-cover object-top"
      />
      <p className="mt-8 font-display text-xs tracking-crest text-gold">WHISPERS AT VEYLORYTH</p>
      <h1 className="mt-3 font-display text-4xl text-cream">{person.name}</h1>
      <p className="mt-3 text-xl italic text-rose">{person.title}</p>
      <p className="mt-6 text-xl leading-relaxed text-cream/90">{person.line}</p>
      <p className="mt-4 text-lg leading-relaxed text-cream/75">{person.want}</p>
      <p className="mt-4 text-lg leading-relaxed text-cream/70">
        This is a character in a choice-driven M/M dark romance. What {person.subject.toLowerCase()} remembers
        depends on what you do, not on a correct way to want {person.object}.
      </p>
      <Link
        to="/"
        className="mt-10 flex min-h-12 items-center justify-center border border-gold bg-rose/30 font-display text-sm tracking-widest text-cream"
      >
        ENTER THE NIGHT
      </Link>
      <Link
        to="/discover"
        className="mt-3 flex min-h-12 items-center justify-center border border-gold/30 font-display text-xs tracking-widest text-cream/70"
      >
        BACK TO THE HOUSE PAGE
      </Link>
    </main>
  );
}
