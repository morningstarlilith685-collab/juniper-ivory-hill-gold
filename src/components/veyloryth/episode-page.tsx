import { Link } from "@tanstack/react-router";
import { publicUrl } from "@/lib/story/media";

export function EpisodePage({
  kicker,
  title,
  night,
  image,
  alt,
  body,
}: {
  kicker: string;
  title: string;
  night: string;
  image: string;
  alt: string;
  body: string;
}) {
  return (
    <main className="mx-auto min-h-svh w-full max-w-3xl pb-24">
      <img src={publicUrl(image)} alt={alt} className="block h-auto w-full" />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
        <p className="text-center font-display text-xs tracking-crest text-gold">{kicker}</p>
        <h1 className="mt-3 text-center font-display text-4xl leading-tight text-cream">{title}</h1>
        <p className="mt-3 text-center text-lg italic text-rose">Played as {night}</p>
        <p className="mt-6 text-xl leading-relaxed text-cream/90">{body}</p>
        <Link
          to="/"
          className="mt-10 flex min-h-12 w-full items-center justify-center border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          ENTER THE NIGHT
        </Link>
        <Link
          to="/discover"
          className="mt-3 flex min-h-12 w-full items-center justify-center border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70"
        >
          BACK TO THE HOUSE PAGE
        </Link>
      </article>
    </main>
  );
}
