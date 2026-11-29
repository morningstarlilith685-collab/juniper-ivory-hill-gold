export type NameId = "seer" | "ley" | "lock" | "unled" | "second" | "velvet" | "opener" | "turn";

export type CallingId = NameId | "veiled";

type Pole = "tender" | "dominant" | "dream" | "strategy" | "danger" | "ward";

export type ContradictionId = "command" | "mind" | "guard";

type Answer = {
  id: string;
  label: string;
  hint: string;
  name: NameId;
  poles?: Pole[];
};

export type NamingQuestion = {
  id: string;
  prompt: string;
  answers: Answer[];
};

type Facing = {
  title: string;
  gift: string;
  hunger: string;
  contradiction: string;
  shadow: string;
  invitation: string;
};

export const NAMES: Record<NameId, Facing> = {
  seer: {
    title: "The Pattern Seer",
    gift: "You notice connections before other people finish noticing the pieces.",
    hunger: "You want things to make sense.",
    contradiction: "You trust your instincts, and then you keep investigating after you already know.",
    shadow: "A pattern becomes a trap when you start finding meaning in every coincidence.",
    invitation: "Your strongest path is not predicting everything. It is knowing which patterns deserve your attention.",
  },
  ley: {
    title: "The Leywalker",
    gift: "You can enter an image and come back with news the room did not have.",
    hunger: "You want a world behind the world. A place that is only what it looks like makes you restless.",
    contradiction: "You live by symbols, and you still want the symbol to be true in the body, not only in the mind.",
    shadow: "An inner world can become a room where you hide people, including yourself.",
    invitation: "Bring one image all the way back. Let someone else see it while it is still warm.",
  },
  lock: {
    title: "The Lockwarden",
    gift: "You can feel the edge of a person, a secret, or a promise, and you do not cross it for sport.",
    hunger: "You want what you love to be kept, and you want to be the reason it was.",
    contradiction: "You protect people from the door, and you are lonely on your own side of the lock.",
    shadow: "A boundary held too long becomes a room with someone you love shut inside it.",
    invitation: "Keep the lock. Tell one person which side of it you are on.",
  },
  unled: {
    title: "The Unled",
    gift: "You can enter a room and know what would make it worthy, without asking the room’s permission.",
    hunger: "You want a life that answers to your standard, not to a crown someone else hands you.",
    contradiction: "You refuse to be led, and you are cut when no one chooses your standard freely.",
    shadow: "A standard can become a court. Influence feels like care until someone cannot leave it.",
    invitation: "Lead only what you would still respect if it disobeyed you.",
  },
  second: {
    title: "The Second Question",
    gift: "People tell you the sentence they had decided not to say.",
    hunger: "You want the true thing, not the flattering one, and you will wait for it.",
    contradiction: "You draw honesty out of other people more easily than you offer your own.",
    shadow: "The one who is always confessed to can start to believe they are owed the truth.",
    invitation: "Ask the second question. Then answer one yourself.",
  },
  velvet: {
    title: "The Velvet Ask",
    gift: "You can feel what someone wants before they have a polite word for it.",
    hunger: "You want to be wanted clearly, and you want the wanting to be chosen.",
    contradiction: "You understand persuasion so well that a gift and a steering can feel like the same hand.",
    shadow: "Knowing a hunger is not the same as having the right to feed it.",
    invitation: "Name the want. Then let them refuse it without punishing the refusal.",
  },
  opener: {
    title: "The World-Opener",
    gift: "You turn what happened to you into a place other people can walk into.",
    hunger: "You want the experience to become beautiful enough to keep, or ordered enough to use.",
    contradiction: "You can build a world for everyone and forget to live in the night it was built from.",
    shadow: "A beautiful system can be a way of not feeling the raw thing underneath it.",
    invitation: "Make the thing. Leave one part unfinished, so it still needs a living hand.",
  },
  turn: {
    title: "The Changed Hour",
    gift: "After you, the arrangement is different. People notice later, and cannot find the earlier shape.",
    hunger: "You want motion. A still room feels like a lie you are being asked to join.",
    contradiction: "You change other lives more readily than you let your own be changed.",
    shadow: "Not every life wanted a turn. Disruption can be mistaken for care.",
    invitation: "Change one thing you are willing to stay beside after it changes.",
  },
};

export const VEILED: Facing & { lead: string; refused: string; line: string } = {
  title: "The Veiled One",
  lead: "Your answers should have produced one result.",
  refused: "They didn’t.",
  line: "You resist simple categories. You can want opposite things without experiencing them as contradictions.",
  gift: "You can want opposite things and still be one person.",
  hunger: "You want a name that fits, and you distrust any name that arrives too quickly.",
  contradiction: "The night can name the split. It cannot flatten you into the nearer name.",
  shadow: "Refusing every category can become its own costume. A veil worn on purpose is still a veil.",
  invitation: "You do not have to become simple. You do have to know which two doors you are standing in.",
};

export const CONTRADICTIONS: Record<ContradictionId, string> = {
  command: "Tenderness and command, in the same hand.",
  mind: "A mind that lives in images, and still builds the plan.",
  guard: "A pull toward danger, and a need to keep someone safe.",
};

export const QUESTIONS: NamingQuestion[] = [
  {
    id: "door",
    prompt: "A door is open a finger’s width. Someone is already waiting.",
    answers: [
      {
        id: "door-seer",
        label: "Read them by what they do not do.",
        hint: "The pattern is in the gap.",
        name: "seer",
        poles: ["strategy"],
      },
      {
        id: "door-ley",
        label: "See the room as a dream wearing stone.",
        hint: "The image is older than the door.",
        name: "ley",
        poles: ["dream"],
      },
      {
        id: "door-lock",
        label: "Stand where they cannot be reached until they ask.",
        hint: "A boundary is a form of care.",
        name: "lock",
        poles: ["ward", "tender"],
      },
    ],
  },
  {
    id: "secret",
    prompt: "They offer a secret that could be spent.",
    answers: [
      {
        id: "secret-second",
        label: "Ask the question under the one they answered.",
        hint: "The first answer is the costume.",
        name: "second",
        poles: ["tender"],
      },
      {
        id: "secret-velvet",
        label: "Hear the want inside the secret.",
        hint: "You know what they are hoping you will do with it.",
        name: "velvet",
        poles: ["danger"],
      },
      {
        id: "secret-turn",
        label: "Take it, knowing the night will not fit its old shape.",
        hint: "Some truths rearrange the people who hear them.",
        name: "turn",
      },
    ],
  },
  {
    id: "mirror",
    prompt: "A mirror is holding a truth you did not ask to see.",
    answers: [
      {
        id: "mirror-seer",
        label: "Study what the glass refuses to show.",
        hint: "The missing piece is also a pattern.",
        name: "seer",
        poles: ["strategy"],
      },
      {
        id: "mirror-ley",
        label: "Step into the image.",
        hint: "Come back with news, if you come back.",
        name: "ley",
        poles: ["dream"],
      },
      {
        id: "mirror-unled",
        label: "Refuse the glass the right to name you.",
        hint: "A standard you did not set is not yours.",
        name: "unled",
        poles: ["dominant"],
      },
    ],
  },
  {
    id: "want",
    prompt: "Someone wants you, and hopes you will pretend not to notice.",
    answers: [
      {
        id: "want-velvet",
        label: "Name the want. Leave them room to refuse it.",
        hint: "Clarity is not the same as taking.",
        name: "velvet",
        poles: ["danger"],
      },
      {
        id: "want-second",
        label: "Make them say the true sentence out loud.",
        hint: "You will wait. You will not supply it.",
        name: "second",
        poles: ["tender"],
      },
      {
        id: "want-opener",
        label: "Make a place where the want can exist without being spent.",
        hint: "Not every desire has to become an event.",
        name: "opener",
        poles: ["dream"],
      },
    ],
  },
  {
    id: "harm",
    prompt: "Someone you could keep safe is walking toward the harm on purpose.",
    answers: [
      {
        id: "harm-lock",
        label: "Stop them, even if they hate the hand that did it.",
        hint: "Protection does not always feel like love.",
        name: "lock",
        poles: ["ward", "tender"],
      },
      {
        id: "harm-turn",
        label: "Go with them. Let the harm meet both of you.",
        hint: "A life changes when it is no longer undertaken alone.",
        name: "turn",
        poles: ["danger"],
      },
      {
        id: "harm-unled",
        label: "They may go. Not like this. Not on those terms.",
        hint: "You set the standard. You do not drag them.",
        name: "unled",
        poles: ["dominant", "strategy"],
      },
    ],
  },
  {
    id: "page",
    prompt: "You are handed a page with the year torn out.",
    answers: [
      {
        id: "page-opener",
        label: "Make the world the missing year was hiding.",
        hint: "What happened can become a place.",
        name: "opener",
        poles: ["dream"],
      },
      {
        id: "page-seer",
        label: "Wait. The page is already becoming something.",
        hint: "You look again after you already know.",
        name: "seer",
        poles: ["strategy"],
      },
      {
        id: "page-unled",
        label: "Decide what is worthy of the page. Leave the rest blank.",
        hint: "A standard is also an edit.",
        name: "unled",
        poles: ["dominant"],
      },
    ],
  },
  {
    id: "lie",
    prompt: "The room is clapping for a beautiful lie.",
    answers: [
      {
        id: "lie-second",
        label: "Wait for the sentence they did not rehearse.",
        hint: "Honesty arrives when the performance runs out.",
        name: "second",
        poles: ["tender"],
      },
      {
        id: "lie-lock",
        label: "Do not let the room spend them.",
        hint: "A secret can be protected from its own audience.",
        name: "lock",
        poles: ["ward"],
      },
      {
        id: "lie-velvet",
        label: "Admire the costume. Want what is under it anyway.",
        hint: "You can see the hunger and the performance at once.",
        name: "velvet",
        poles: ["danger"],
      },
    ],
  },
  {
    id: "offer",
    prompt: "The night offers a crown, a key, and a veil.",
    answers: [
      {
        id: "offer-turn",
        label: "Take whichever one changes the people still in the room.",
        hint: "The object matters less than the hour after.",
        name: "turn",
      },
      {
        id: "offer-opener",
        label: "Turn the key into a door that was not on the map.",
        hint: "You make a world rather than accept the set.",
        name: "opener",
      },
      {
        id: "offer-ley",
        label: "Take the veil. The image is truer than the room.",
        hint: "You trust the symbol further than the furniture.",
        name: "ley",
        poles: ["dream"],
      },
    ],
  },
];

export type Calling = {
  id: CallingId;
  nearer: NameId;
  pairs: ContradictionId[];
};

const ORDER: NameId[] = ["seer", "ley", "lock", "unled", "second", "velvet", "opener", "turn"];

export function judge(picks: Answer[]): Calling {
  const scores = Object.fromEntries(ORDER.map((id) => [id, 0])) as Record<NameId, number>;
  const last = Object.fromEntries(ORDER.map((id) => [id, -1])) as Record<NameId, number>;
  const poles: Record<Pole, number> = {
    tender: 0,
    dominant: 0,
    dream: 0,
    strategy: 0,
    danger: 0,
    ward: 0,
  };
  picks.forEach((pick, index) => {
    scores[pick.name] += 1;
    last[pick.name] = index;
    for (const pole of pick.poles ?? []) poles[pole] += 1;
  });
  const pairs: ContradictionId[] = [];
  if (poles.tender >= 2 && poles.dominant >= 2) pairs.push("command");
  if (poles.dream >= 2 && poles.strategy >= 2) pairs.push("mind");
  if (poles.danger >= 2 && poles.ward >= 2) pairs.push("guard");
  const nearer = [...ORDER].sort((a, b) => scores[b] - scores[a] || last[b] - last[a])[0] ?? "seer";
  if (pairs.length > 0) return { id: "veiled", nearer, pairs };
  return { id: nearer, nearer, pairs };
}

export function answerById(id: string): Answer | undefined {
  for (const question of QUESTIONS) {
    const found = question.answers.find((answer) => answer.id === id);
    if (found) return found;
  }
  return undefined;
}

export function facingOf(id: CallingId): Facing {
  if (id === "veiled") return VEILED;
  return NAMES[id];
}
