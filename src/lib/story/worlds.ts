import type { Mark } from "@/lib/unwritten/vanishing";

export type WorldId = "beloved" | "creators" | "tumor" | "saints" | "life";

export type WorldChoice = {
  id: string;
  mark: Mark;
  label: string;
  now: string;
  later: string;
};

export type StoryWorld = {
  id: WorldId;
  kicker: string;
  title: string;
  promise: string;
  plate: string;
  alt: string;
  prose: string;
  choices: WorldChoice[];
};

export type WorldsSave = {
  open: WorldId | null;
  chosen: Partial<Record<WorldId, string>>;
};

export const STORY_WORLDS: StoryWorld[] = [
  {
    id: "beloved",
    kicker: "THE FIRST BELOVED",
    title: "The one he could not own",
    promise: "Gothic romance. God made everything. Lucifer was the only one he could not write.",
    plate: "/brand/hall.png",
    alt: "A black-and-gold hall where a figure waits inside an oval mirror.",
    prose:
      "The maker has finished the room. Every chair answers him. Every candle does. The man in the glass does not. He was not written. He stayed, and the maker has not forgiven the difference.",
    choices: [
      {
        id: "hand",
        mark: "key",
        label: "Set your hand on the maker’s chair, where the man in the glass can see it.",
        now: "The maker covers your hand as if you have settled a dispute. The man in the glass turns his face away.",
        later:
          "The next time you pass that glass, a handprint is on the inside. It is not yours. The maker pretends not to see it.",
      },
      {
        id: "window",
        mark: "rose",
        label: "Stand at the glass and say the unowned man’s name before the maker can.",
        now: "He looks at you as if a lock has recognized a key it was not issued. The maker goes very quiet.",
        later: "Two candles are lit in that room. The maker lights neither of them. The one by the glass is already burning.",
      },
      {
        id: "door",
        mark: "moon",
        label: "Leave the door open and take neither side of the room.",
        now: "Neither of them thanks you. Night air comes in, and for a moment the maker cannot close what he made.",
        later: "That door no longer latches. Both of them know who left it that way.",
      },
    ],
  },
  {
    id: "creators",
    kicker: "10 LITTLE CREATORS",
    title: "The tenth light",
    promise: "A counting horror. The feed remembers you. Performance has a price.",
    plate: "/worlds/eclipse.png",
    alt: "An eclipse burning inside a ring of celestial machinery.",
    prose:
      "Nine chairs have gone dark. A counter above the stage still says ten. In the wings, a woman with a headset that is plugged into nothing tells you the feed is hungry, and your name is already in the lower third.",
    choices: [
      {
        id: "light",
        mark: "candle",
        label: "Step into the last light and let them finish the count.",
        now: "The counter clicks to nine. Somewhere a crowd you cannot see sounds satisfied. Your name stays on the glass after you stop saying it.",
        later: "A chair in the house has your name on a card. No one will sit in it. The count has not gone back up.",
      },
      {
        id: "counter",
        mark: "thread",
        label: "Break the counter before it can spend you.",
        now: "The glass splits. The number dies mid-digit. The woman says, almost kindly, that the feed will find another way to count.",
        later: "The stage is dark. A new counter has started at one. It is not pointed at you. Yet.",
      },
      {
        id: "wings",
        mark: "key",
        label: "Take the last creator by the wrist and leave through the wings.",
        now: "She comes. She does not thank you. The light tries to follow and fails at the door.",
        later:
          "She has not gone back onstage. She will not say your name on a feed. She will say it if someone asks who opened the side door.",
      },
    ],
  },
  {
    id: "tumor",
    kicker: "THE TUMOR REMEMBERS",
    title: "The part that wanted to live",
    promise: "Its own night. A consciousness with a reason to survive. Not a room inside another story.",
    plate: "/brand/world.webp",
    alt: "A hooded presence with red eyes, keeping a dark that looks back.",
    prose:
      "It speaks in your voice, and it is not mocking you. “I kept the part of you that wanted to live when the rest of you was ready to be finished.” The glass between you fogs where a mouth would be.",
    choices: [
      {
        id: "ask",
        mark: "mirror",
        label: "Ask what it thinks it is protecting.",
        now: "It answers with a memory you did not offer: the minute you decided to stay. It is proud of that minute. You are less sure.",
        later: "In another room, your reflection is a fraction late. It mouths the word stay before you do.",
      },
      {
        id: "seal",
        mark: "candle",
        label: "Seal the glass and do not bargain.",
        now: "The fog clears. The voice stops using your mouth. Something on the other side keeps time anyway, like a second pulse under the floor.",
        later: "The seal holds. Once a night, the floor answers your heartbeat one beat late. You can live with that. It can too.",
      },
      {
        id: "memory",
        mark: "thread",
        label: "Offer one memory in exchange for a way out.",
        now: "You give it the name of a street you loved. The glass opens on a corridor that was not there. You no longer remember why that street mattered.",
        later: "You can walk the corridor. You cannot tell anyone what you paid. The house can. It will not, unless you ask.",
      },
    ],
  },
  {
    id: "saints",
    kicker: "DEMONS AND SAINTS",
    title: "The lantern they scheduled to burn",
    promise: "Dark fantasy. The celebrated saint may be the danger. The condemned one is holding the light.",
    plate: "/brand/obsidian-mirror.png",
    alt: "A fractured black mirror, gold keys caught in the glass.",
    prose:
      "The square is dressed for a blessing. The saint wears the city’s gold and sings on time. The man at the post is holding the only lantern still lit. The hymn and the fire have been given the same minute.",
    choices: [
      {
        id: "lantern",
        mark: "candle",
        label: "Stand where the crowd can see you, and do not take the lantern out of his hand.",
        now: "The saint’s note goes thin. The condemned man does not smile. He lifts the lantern an inch, so the people nearest him can find one another.",
        later:
          "The post is empty in the morning. The lantern is on the saint’s step, still burning. No one admits who moved either of them. The square remembers where you stood.",
      },
      {
        id: "hymn",
        mark: "mirror",
        label: "Ask the saint, loud enough for the square, who wrote the hymn he is singing.",
        now: "He knows the answer and does not give it. A woman in the second row does. She says the condemned man wrote it, years ago, for a fire that was not supposed to be his.",
        later: "The hymn is no longer printed with the saint’s name. He has not forgiven the square. He has also not scheduled a second fire.",
      },
      {
        id: "gate",
        mark: "moon",
        label: "Leave by the side gate. Do not kneel. Do not cheer.",
        now: "The gate knows your shoulder. Behind you the hymn continues, and so does the fact that you would not dress it up.",
        later: "The saint does not send for you. The man who held the lantern, if he lives, will not call your leaving bravery. He will call it accurate.",
      },
    ],
  },
  {
    id: "life",
    kicker: "THE BETTER LIFE SIMULATOR",
    title: "The door with the price on the back",
    promise: "A life already arranged. The cost is printed where a polite door would leave it blank.",
    plate: "/brand/vista.png",
    alt: "A gold-lit horizon of spires under a violet sky, beautiful and too complete.",
    prose:
      "Behind the white door is the correct room, the correct hour, and a man already turning toward you as if he has been mid-sentence for years. On the back of the door, in type almost too small to be polite, is the price.",
    choices: [
      {
        id: "take",
        mark: "rose",
        label: "Step through and do not turn the door over.",
        now: "He says your name the way you have always wanted it said. Somewhere behind you, a page tears itself out of a book you have not opened.",
        later:
          "The life is kind to you. A drawer in the correct room will not open. You can hear paper moving inside it. He asks you, gently, not to ruin the evening.",
      },
      {
        id: "read",
        mark: "thread",
        label: "Turn the door and read the price before you answer him.",
        now: "The price is a year of someone else’s ordinary happiness, already spent. He watches you read it. He does not tell you the year was his.",
        later: "You may still enter. If you do, he will love you with the knowledge that you knew. If you do not, he keeps the sentence he was in.",
      },
      {
        id: "close",
        mark: "key",
        label: "Close the door. Keep the life that got you this far.",
        now: "The light goes out at the seam. He does not knock. The house, which is less perfect, is still yours.",
        later: "The white door remains in the hall and does not advertise. Once, you hear him laugh on the other side, at a joke you did not make.",
      },
    ],
  },
];

export function freshWorlds(): WorldsSave {
  return { open: null, chosen: {} };
}

export function worldById(id: WorldId): StoryWorld {
  const world = STORY_WORLDS.find((item) => item.id === id);
  if (!world) throw new Error(`Unknown world ${id}`);
  return world;
}

export function choiceIn(world: StoryWorld, choiceId: string | undefined): WorldChoice | null {
  if (!choiceId) return null;
  return world.choices.find((item) => item.id === choiceId) ?? null;
}
