export type HeirReply = "stay" | "ask" | "leave" | "fall";

export type OriginMemory = {
  opened: string[];
  secrets: string[];
  heir: HeirReply | null;
  veiled: boolean;
};

export const freshOrigins = (): OriginMemory => ({
  opened: [],
  secrets: [],
  heir: null,
  veiled: false,
});

export type OriginFace = {
  id: string;
  title: string;
  species: string;
  theme: string;
  why: string;
  gift: string;
  curse: string;
  secret: string;
  line: string;
  src: string;
  forms?: { src: string; label: string }[];
  nightNote?: string;
  romance?: string;
};

export const ORIGINS: OriginFace[] = [
  {
    id: "mother",
    title: "The Mother of the Cursed",
    species: "Primordial sorceress",
    theme: "Creation and responsibility",
    why: "Forbidden mythology. She does not exist to be courted.",
    gift: "Creation and transformation.",
    curse: "She cannot completely undo anything she creates.",
    secret: "One of her children may be able to erase her from existence.",
    line: "I gave them everything. Even the parts of myself I should have kept.",
    src: "/cast/a0.webp",
    nightNote:
      "The night already keeps this face as Lady Seraphine Vale. This record does not rename her, and it does not make her one of the twelve children.",
  },
  {
    id: "prince",
    title: "The Prince of Forgotten Tomorrows",
    species: "Cursed immortal",
    theme: "Memory and devotion",
    why: "A romantic mystery. Love is not assumed.",
    gift: "He can glimpse abandoned futures.",
    curse: "Every future he deliberately changes costs him a personal memory.",
    secret: "The man he saved may have chosen to forget him.",
    line: "Would you still love someone if you had to introduce yourself every morning?",
    src: "/cast/b1.webp",
    nightNote:
      "A darker coat of a similar man is already in the night as Cassian Thorne. These records are not declared the same person.",
    romance: "A devotion may be possible later. He will not fall because you arrived.",
  },
  {
    id: "empress",
    title: "The Infernal Empress",
    species: "Ancient demon sovereign",
    theme: "Justice and mercy",
    why: "Bargains. She governs a kingdom she once came to empty.",
    gift: "She can burn supernatural contracts.",
    curse: "Every soul she releases transfers part of its punishment to her.",
    secret: "Her kingdom holds souls that Heaven refused to acknowledge.",
    line: "They called me a demon because I refused to obey their gods.",
    src: "/cast/a2.webp",
    forms: [{ src: "/cast/b2.webp", label: "Another hour of the same crown" }],
  },
  {
    id: "moon",
    title: "The Moon's Forgotten Daughter",
    species: "Lunar enchantress",
    theme: "Identity",
    why: "Alternate realities. She was born without a reflection.",
    gift: "She can enter other realities through mirrors.",
    curse: "Stay too long, and the original life forgets her.",
    secret: "Her reflection is trying to escape something worse than death.",
    line: "Somewhere, another version of me is happy. I wonder what she sacrificed.",
    src: "/cast/b3.webp",
  },
  {
    id: "guardian",
    title: "The Guardian Who Cannot Die",
    species: "Fallen celestial guardian",
    theme: "Grief and sacrifice",
    why: "A resurrection mystery. The monstrous face is a punishment, not the man.",
    gift: "He can guide souls across the boundary of death.",
    curse: "Every resurrection leaves a scar.",
    secret: "The man he carried back is still alive, and still looking.",
    line: "Do not mistake what they made me for what I am.",
    src: "/cast/a4.webp",
  },
  {
    id: "keeper",
    title: "The Keeper of Unspoken Wishes",
    species: "Memory enchantress",
    theme: "Hope and regret",
    why: "A garden, not a romance. She keeps wishes people were afraid to say.",
    gift: "She can turn an abandoned desire into an object.",
    curse: "Every wish she restores costs one of her own.",
    secret: "A flower in the garden still holds her original name.",
    line: "Not everything you abandoned stopped waiting for you.",
    src: "/cast/a5.webp",
    forms: [{ src: "/cast/b5.webp", label: "The same woman, closer to the flowers" }],
  },
  {
    id: "heir",
    title: "The Golden Heir",
    species: "Celestial royal heir",
    theme: "Vulnerability",
    why: "The first encounter that answers you. Beauty is not the relationship.",
    gift: "He can give physical form to a feeling someone hid.",
    curse: "What he refuses to acknowledge becomes a living thing.",
    secret: "The perfect kingdom was built on generations of concealed suffering.",
    line: "They taught me how to be adored. Nobody taught me how to be loved.",
    src: "/cast/b6.webp",
    nightNote:
      "A sunset coat of this face is already in the night as Marcellus Quinn. This record does not replace him.",
    romance: "A consensual attachment may be possible later. He does not owe you one.",
  },
  {
    id: "ashes",
    title: "The King Beneath the Ashes",
    species: "Primordial infernal being",
    theme: "Power and restraint",
    why: "An imprisonment. Releasing him is not automatically mercy.",
    gift: "He can dismantle old enchantments.",
    curse: "He cannot restore anything he himself destroys.",
    secret: "The world he refused to erase may still exist inside the armor.",
    line: "I have destroyed worlds. The only one I loved was the one I refused to touch.",
    src: "/cast/b7.webp",
  },
  {
    id: "destiny",
    title: "The Woman Without a Destiny",
    species: "Fate-weaving sorceress",
    theme: "Freedom",
    why: "Prophecy. She destroyed her own thread.",
    gift: "She can show the consequence of a choice not yet written.",
    curse: "She can never foresee her own future.",
    secret: "She has seen a prophecy of this house ending, and the one responsible has no recorded destiny.",
    line: "Fate is merely a decision someone else made before you arrived.",
    src: "/cast/b0.webp",
  },
  {
    id: "demon",
    title: "The Demon Who Learned to Love",
    species: "Greater demon",
    theme: "Acceptance",
    why: "A slow attachment, if you earn the hours. Fear was his first language.",
    gift: "He can take supernatural fear out of another person.",
    curse: "The fear he takes becomes his own nightmare.",
    secret: "His first mercy started a rebellion among his own kind.",
    line: "I knew how to make men fear me long before I knew how to hold one.",
    src: "/cast/b4.webp",
    romance: "Tenderness is a contradiction he is still learning. It is not a promise to you.",
  },
  {
    id: "mortal",
    title: "The Last Mortal King",
    species: "Human",
    theme: "Courage and mortality",
    why: "Expeditions. He can grow old. That is the point.",
    gift: "An enchanted relic lets him recognize a supernatural lie.",
    curse: "He has no magic of his own.",
    secret: "He has an adult son who joined the beings that took his throne.",
    line: "Immortality means nothing if you surrender everything that makes a life worth living.",
    src: "/cast/a6.webp",
  },
  {
    id: "lies",
    title: "The Mistress of Beautiful Lies",
    species: "Dream demon",
    theme: "Truth against comfort",
    why: "Dream rooms. Some of her guests have begun asking to wake.",
    gift: "She can build a whole reality out of a dream.",
    curse: "She cannot tell her oldest memories from dreams she made.",
    secret: "A room in this house may be one she dreamed without knowing.",
    line: "If the happiness was real, does it matter that the world was not?",
    src: "/cast/a7.webp",
  },
];

export const HEIR_KEPT: Record<HeirReply, string> = {
  stay: "You stayed in the room. He lowered his hands. He will not call it trust, and he will not pretend you left.",
  ask: "You asked what happened. He told you the palace made a living thing of every feeling he hid. He did not ask you to repair it.",
  leave: "You gave him the room. When you return, the mirror is covered. He remembers the privacy.",
  fall: "You told him even a prince may fall apart. He almost laughed. He will remember the offer, not as permission to collapse for you.",
};
