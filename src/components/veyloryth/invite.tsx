import { publicUrl } from "@/lib/story/media";
import { playVoice } from "@/lib/story/voice";

export function Invite({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="mx-auto min-h-svh w-full max-w-3xl pb-28">
      <img
        src={publicUrl("/brand/forbidden-door.webp")}
        alt="A black door standing open on a candlelit library, an ornate gold key in the lock, under a moon."
        className="block h-auto w-full"
      />
      <article className="mx-auto w-full max-w-xl px-5 pt-8">
      <img
        src={publicUrl("/brand/crest-v.png")}
        alt="A gold V crossed by a key, ringed with dark roses."
        className="mx-auto mt-6 block h-48 w-48 object-contain"
      />
        <p className="mt-6 text-center font-display text-xs tracking-crest text-gold">
          THE WORLDS REMEMBER WHO OPENED THEM
        </p>
        <h1 className="mt-3 text-center font-display text-4xl leading-tight text-cream">
          You have been invited to Veyloryth
        </h1>
        <p className="mt-6 text-center text-2xl italic text-cream">“I have been waiting for you.”</p>
        <p className="mt-4 text-center text-lg leading-relaxed text-cream/80">
          Black wood. Ancient gold. No handle. Only a keyhole. The song will not start until you touch the door.
          After midnight, it remembers.
        </p>
        <button
          type="button"
          onClick={() => {
            playVoice();
            onEnter();
          }}
          className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          ENTER VEYLORYTH
        </button>

        <h2 className="mt-14 font-display text-2xl text-cream">This is not a story you simply read.</h2>
        <p className="mt-4 text-lg leading-relaxed text-cream/85">
          Veyloryth is a choice-driven world. You become part of what happens next. Mysterious rooms. A love
          you did not plan. A sentence you do not trust. Some choices vanish. Others leave an Echo. The house
          remembers.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-cream/75">
          A stranger may recognize what you did. A locked door may open. Someone you thought you understood
          may have been watching you differently all along.
        </p>

        <h2 className="mt-12 font-display text-2xl text-cream">What you will find</h2>
        <ul className="mt-4 flex flex-col gap-3 text-lg text-cream/85">
          <li>Interactive stories where the act is kept.</li>
          <li>Dark fantasy, mystery, the supernatural, romance, and suspense.</li>
          <li>Devotion, temptation, loyalty, desire, sacrifice, and trust.</li>
          <li>Hidden rooms, messages, and stories that do not explain themselves at once.</li>
          <li>Characters who change according to how you treat them.</li>
          <li>Adult nights, for an audience of eighteen and older.</li>
        </ul>
        <p className="mt-6 text-xl italic text-gold">
          It does not ask which ending you want. It asks who you are when no one tells you which choice is
          right.
        </p>

        <h2 className="mt-12 font-display text-2xl text-cream">Picture the first night.</h2>
        <p className="mt-4 text-lg leading-relaxed text-cream/85">
          A candlelit library. One black book has no title. Before you touch it, your name is on the cover,
          and under it: “This book contains a life you have not lived yet.” A door opens behind you. Someone
          whispers, “You shouldn’t have found that.”
        </p>
        <p className="mt-4 text-lg leading-relaxed text-cream/75">
          Open the book. Follow the voice. Close everything and walk away. Veyloryth will remember which one
          you chose.
        </p>

        <p className="mt-12 text-center text-2xl text-cream">Come for the story.</p>
        <p className="mt-3 text-center text-lg italic text-cream/70">
          Stay because someone inside begins to matter. Some secrets are earned. Some doors unlock. Some
          stories only reveal themselves to the one who opened them.
        </p>
        <p className="mt-8 text-center font-display text-xl text-gold">I create the lock. You become the key.</p>
        <p className="mt-2 text-center text-lg italic text-cream/70">Every choice leaves an Echo.</p>
        <button
          type="button"
          onClick={() => {
            playVoice();
            onEnter();
          }}
          className="mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream"
        >
          OPEN THE DOOR
        </button>
      </article>
    </main>
  );
}
