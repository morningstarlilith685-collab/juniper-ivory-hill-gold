import type {
  Arrival,
  Block,
  Bonds,
  CharacterId,
  Choice,
  DoorId,
  Flags,
  Memory,
  Pact,
  Passage,
  StoryState,
} from "./types";
import { CAST, primaryOf, secondOf } from "./types";
import {
  cassianOffer,
  cassianPressure,
  marOffer,
  marPressure,
  overheard,
  replyTo,
  spokenAtDawn,
  stillWithYou,
  theTurn,
  unboundPressure,
  valeOffer,
  valePressure,
} from "./memory";

function echo(id: string, title: string, line: string) {
  return { id, title, line };
}

function kicker(text: string): Block {
  return { kind: "kicker", text };
}
function title(text: string): Block {
  return { kind: "title", text };
}
function prose(text: string): Block {
  return { kind: "prose", text };
}
function hush(text: string): Block {
  return { kind: "whisper", text };
}
function letter(text: string): Block {
  return { kind: "letter", text };
}
function plate(
  src: string,
  alt: string,
  caption?: string,
  focus?: "top" | "center" | "right",
  fit?: "cover" | "contain",
): Block {
  return { kind: "plate", src, alt, caption, focus, fit };
}
function film(src: string, caption?: string): Block {
  return { kind: "film", src, caption };
}
function speaker(id: CharacterId, aside?: string): Block {
  return { kind: "speaker", name: CAST[id].name, aside };
}

const ARRIVAL_AFTERMATH: Record<Arrival, string> = {
  received:
    "You were received. By noon Lady Vale will have told the house she invited you, and the house will believe her. Houses like hers always do.",
  uninvited:
    "You entered without waiting. The list on Cassian’s desk has already been amended. The amendment looks irritated.",
  named:
    "You spoke your way through the door. The lower court is already pronouncing your name as if it had always been a kind of coin.",
};

const PACT_BRIDGE: Record<Pact, string> = {
  vale: "You leave her wing with the roses still trying to listen.",
  archive: "The archive lets you go as if a book had decided to close itself.",
  court: "Dawn finds the lower court already lying about what it saw.",
  unbound: "You were nobody’s guest, which in Veyloryth is a title.",
};

const NIGHT_CLOSE: Record<string, string> = {
  "secret-given":
    "She touches the place behind her ear where other people’s truths go to live. “Next chapter,” she says, “we learn whether you meant it.”",
  decoy:
    "She sets your empty secret back in your hand, polished. “Bring a better one. Or the city will author it, and the city has cheaper taste than I do.”",
  withheld:
    "You slept against her door. By dawn she has had a key made that does not open it. She will offer you that key as a joke. It will not be one.",
  accused:
    "Cassian walks you as far as the threshold and does not ask to be forgiven. “The rest of you is in a drawer I have not opened in a year. Decide before I become brave.”",
  "page-read":
    "The line will not leave your mouth. Give them a lock instead. Somewhere in the house, a lock hears its name and gets hungry.",
  burned:
    "Ash on your cuff. He does not wash his hands. “There are other pages,” he says. “Unfortunately, there are also other fires, and you have just taught the house which you are.”",
  followed:
    "The woman with the rose seal is gone. Her sentence remains: the page is no longer the only copy. Mar will pretend not to mind. He will mind exquisitely.",
  "stayed-masked":
    "You leave on his arm and arrive, somehow, as yourself. The court will spend the day deciding which of the two was the disguise.",
  unmasked:
    "By morning there are three versions of your face in the lower court, and Mar has gone quiet in the way of a man rewriting a plan around someone he did not expect to want.",
  "opened-alone":
    "The key is warm from your palm and opens nothing in this house. Cassian passes you in the corridor, sees it, and goes the color of unread paper. He knows the lock.",
  "waited-alone":
    "They find you still standing. None of them laugh. Seraphine, softly, as if the roses might overhear: “Next time the house will not be this patient. Neither will I.”",
  tested:
    "Three doors, and three silences you authored. The city files you under dangerous guest, and beneath that, in a hand you almost recognize: welcome home.",
};

export function doorOf(state: { flags: Flags; bonds: Bonds }): DoorId {
  let light = 0;
  let dark = 0;
  const flags = state.flags;

  if (flags.arrival === "received") light += 1;
  if (flags.arrival === "uninvited" || flags.arrival === "named") dark += 1;
  if (flags.reply === "truth") light += 2;
  if (flags.reply === "question") light += 1;
  if (flags.reply === "lie") dark += 2;
  if (flags.memory === "seeker") light += 2;
  if (flags.memory === "asked") dark += 1;
  if (flags.memory === "warded") dark += 2;
  if (flags.stance === "both") light += 1;
  if (flags.pact === "vale") light += 2;
  if (flags.pact === "archive") light += 1;
  if (flags.pact === "court") dark += 2;
  if (flags.pact === "unbound") dark += 1;

  const brightNights = new Set(["secret-given", "page-read", "unmasked", "stayed-masked", "waited-alone"]);
  const darkNights = new Set([
    "decoy",
    "withheld",
    "accused",
    "burned",
    "followed",
    "opened-alone",
    "tested",
  ]);
  if (flags.night && brightNights.has(flags.night)) light += 3;
  if (flags.night && darkNights.has(flags.night)) dark += 3;

  let warmth = 0;
  let fear = 0;
  for (const id of ["seraphine", "cassian", "mar"] as const) {
    warmth += state.bonds[id].trust + state.bonds[id].desire + state.bonds[id].loyalty;
    fear += state.bonds[id].fear;
  }
  if (fear > warmth) dark += 2;
  else light += 1;

  return light >= dark ? "garden" : "beast";
}

function leanLine(state: StoryState): string {
  return doorOf(state) === "garden"
    ? "You did not arm yourself as often as you opened. Somewhere ahead, a door is already warmer than the corridor."
    : "Fear kept more of the minutes than trust did. Somewhere ahead, a door is already done pretending to be kind.";
}

export function nightClose(night: string | undefined): string {
  if (!night) return "The city files tonight under your name and refuses to say in whose hand.";
  return NIGHT_CLOSE[night] ?? "The city files tonight under your name and refuses to say in whose hand.";
}

export type EndingCard = { kicker: string; title: string; close: string };

const ENDINGS: Record<string, EndingCard> = {
  "secret-given": { kicker: "An echo of Lady Vale", title: "The Secret Kept", close: NIGHT_CLOSE["secret-given"] },
  decoy: { kicker: "An echo of Lady Vale", title: "The Empty Cup", close: NIGHT_CLOSE.decoy },
  withheld: { kicker: "An echo of Lady Vale", title: "The Locked Guest", close: NIGHT_CLOSE.withheld },
  accused: { kicker: "An echo of the archive", title: "The Signed Page", close: NIGHT_CLOSE.accused },
  "page-read": { kicker: "An echo of the archive", title: "Give Them a Lock", close: NIGHT_CLOSE["page-read"] },
  burned: { kicker: "An echo of the archive", title: "Ash on the Cuff", close: NIGHT_CLOSE.burned },
  followed: { kicker: "An echo of the lower court", title: "The Rose Seal", close: NIGHT_CLOSE.followed },
  "stayed-masked": { kicker: "An echo of the lower court", title: "Borrowed Name", close: NIGHT_CLOSE["stayed-masked"] },
  unmasked: { kicker: "An echo of the lower court", title: "The Face They’ll Argue", close: NIGHT_CLOSE.unmasked },
  "opened-alone": { kicker: "An echo with no owner", title: "The Key to Nothing", close: NIGHT_CLOSE["opened-alone"] },
  "waited-alone": { kicker: "An echo with no owner", title: "The Patient Flame", close: NIGHT_CLOSE["waited-alone"] },
  tested: { kicker: "An echo with no owner", title: "Three Silent Doors", close: NIGHT_CLOSE.tested },
};

export function endingOf(flags: Flags): EndingCard {
  return (
    ENDINGS[flags.night ?? ""] ?? {
      kicker: "Dawn",
      title: "What the Night Kept",
      close: nightClose(flags.night),
    }
  );
}

export function unsaid(flags: Flags): { id: CharacterId; line: string }[] {
  return [
    { id: "seraphine", line: valeUnsaid(flags) },
    { id: "cassian", line: cassianUnsaid(flags) },
    { id: "mar", line: marUnsaid(flags) },
  ];
}

function valeUnsaid(flags: Flags): string {
  if (flags.night === "secret-given") {
    return "She did not write your secret down. She added it to a ring of keys she wears against her skin.";
  }
  if (flags.night === "decoy") {
    return "She polished the empty secret you gave her and set a drawer aside for the real one. The label already has your name.";
  }
  if (flags.night === "withheld") {
    return "She had a key made for the door you would not open. The joke she is preparing is not a joke.";
  }
  return "She watched your hands the way a locksmith watches a key she did not cut, and intends to.";
}

function cassianUnsaid(flags: Flags): string {
  if (flags.night === "accused") {
    return "He took the page because you once asked him to. He still has not decided whether giving it back was mercy or a second theft.";
  }
  if (flags.night === "page-read") {
    return "You memorized the sentence he has been afraid to hear aloud: give them a lock instead of your name.";
  }
  if (flags.night === "burned") {
    return "The page is ash. He looked relieved before he looked ruined. There are other pages. He hopes you will not ask whose hand is on them.";
  }
  return "He knows the shape of a sentence you have not remembered yet. He signed the margin anyway.";
}

function marUnsaid(flags: Flags): string {
  if (flags.night === "unmasked") {
    return "He brought you to be useful and anonymous. You were seen instead. Wanting you was not in the instructions, and the instructions are bending.";
  }
  if (flags.night === "followed") {
    return "He let you leave his arm. That was the tell. He was meant to deliver you curious, not to let you hunt a rose seal.";
  }
  if (flags.night === "stayed-masked") {
    return "For one night you were his story. He is paid to turn guests. He has not reported how much of the act he meant.";
  }
  return "He smiled like a man on an errand. The errand was you. The smile is becoming inconveniently real.";
}

const MEMORY_BRIDGE: Record<Memory, string> = {
  seeker:
    "You follow the whisper down a step that is not there. For a breath you are in a room with no windows: a bare table, a key, a hand that is not yours closing over it. Then the house corrects you.",
  warded:
    "You shut the voice out. It goes, offended, and leaves a quiet so complete you can hear the roses deciding whether to bloom.",
  asked:
    "You ask it aloud. The whisper does not repeat itself. It does not have to. Someone else was always going to be the second pair of ears.",
};

const ENTRANCE: Record<CharacterId, Record<Memory, string>> = {
  cassian: {
    seeker:
      "“Don’t,” he says — to the whisper, or to you. A page is half-folded in his hand, as if he ran and is pretending he did not. “Some rooms are sealed because the person inside them asked to be forgotten. I should know. I hold the wax.”",
    warded:
      "He is simply there, the way a footnote is there. “You closed it. Good. Not every mercy needs an audience. Try not to be proud of this one. Pride opens doors.”",
    asked:
      "“You repeated it.” He sounds older than the room. “The city now has a witness. Witnesses are how locks become law. I would know. I have notarized worse.”",
  },
  seraphine: {
    seeker:
      "Roses arrive before she does. “You went chasing a room I have not given you. Ambitious. The archive will invoice you for the tour, and I do not like other people sending my guests a bill.”",
    warded:
      "“You tried to keep the city out of your head,” she says, and the approval is not kind. “Good. Guests who open every voice last a week. I collect the ones who last.”",
    asked:
      "She hears the shape of what you shared and smiles as if you had handed her a spare key by accident. “Darling. You asked a witness whether the knife was sharp. Now we all get to hold it.”",
  },
  mar: {
    seeker:
      "He arrives laughing, mask hooked on one finger. “You went hunting a memory. Adorable. Memories in this city are bait, and you bit with your whole mouth. Is the guest spoken for, or just supervised?”",
    warded:
      "“You shut a door inside yourself,” he says, almost tender, which is how he sounds when he is pricing something. “The city doesn’t use doors. It uses people who think they closed one. Lucky for you, I am people.”",
    asked:
      "“Oh, you let it out loud.” He looks genuinely happy, which is the most dangerous of his faces. “Whispers are free. Repeated whispers are merchandise. I can get you a better rate than the house will.”",
  },
};

const REACT: Record<CharacterId, Partial<Record<CharacterId, string>>> = {
  seraphine: {
    cassian:
      "She does not look at him. “The archivist arrives exactly when a guest becomes interesting. It is his only bad habit, and his most honest one.”",
    mar: "“Marcellus.” She says the name like a glove she intends to drop. “If you are here to borrow my guest, at least have the grace to look less delighted.”",
  },
  cassian: {
    seraphine:
      "He closes the ledger. The sound is small and final. “Lady Vale. If you are here to decorate the truth, it has already been written. In their hand.”",
    mar: "“The court arrives early when it smells a page it cannot buy. Stand where I can see your hands, Quinn.”",
  },
  mar: {
    seraphine:
      "His mask tilts. There is a little real fear under the performance. “My lady. I was only keeping the rain company. The guest spoke first. I barely helped.”",
    cassian:
      "“The clerk.” Bright as a blade. “I was worried the night might be only pleasure. Thank you for the correction.”",
  },
};

function shortName(id: CharacterId): string {
  if (id === "seraphine") return "Lady Vale";
  if (id === "cassian") return "Cassian";
  return "Mar";
}

const door: Passage = {
  id: "door",
  chapter: "Prologue",
  title: "The Open Door",
  blocks: (state) => [
    kicker("Prologue"),
    title("The Open Door"),
    plate(
      "/brand/rose-door.jpg",
      "A black door of gold roses, split by a line of light, with a keyhole at its heart.",
      "A FINGER'S WIDTH OF GOLD",
    ),
    film("/doors/garden.mp4", "THE DOOR, MOVING"),
    prose(
      "The rain in Veyloryth does not fall so much as it negotiates. It beads on black iron, hesitates on the roses, and refuses to touch the door.",
    ),
    prose(
      "The door is open. Not wide. A finger’s width of gold light, and in that width a keyhole shaped like a promise. Beyond it, spires are awake under a moon that has no interest in setting.",
    ),
    letter("I create the lock. You become the key."),
    hush("Say the house like a locked door. It turns the key. The velvet does not burn."),
    prose(
      state.flags.pathFantasy
        ? `The card has two lines. Your name, and under it the path you accepted: ${state.flags.pathFantasy}. ${state.flags.pathPromise}. The house will not call that what you are. It will watch whether you carry it in.`
        : "Your name is already on the inside of the card. You did not write it. You arrived with a past you cannot fully carry and cannot put down. The house has opinions about which one you try. So will the person who answers. They keep the order of things, and they will not let you pretend, later, that the order was different.",
    ),
  ],
  choices: (state) => [
    ...(state.flags.pathFantasy
      ? [
          {
            id: "carry-path",
            label: `Carry ${state.flags.pathFantasy} through the door.`,
            hint: state.flags.pathPromise ?? "The path, not a biography.",
            echo: echo(
              "carry-path",
              state.flags.pathFantasy,
              `You entered carrying ${state.flags.pathFantasy}.`,
            ),
            flags: { arrival: "received" as const },
            bonds: [{ id: "seraphine" as const, delta: { desire: 2, trust: 1 } }],
            next: "greeting",
          },
        ]
      : []),
    {
      id: "received",
      label: "Knock, and be received.",
      hint: "Let them see you wait.",
      echo: echo("received", "Received", "You knocked, and let them watch you wait."),
      flags: { arrival: "received" },
      bonds: [{ id: "seraphine", delta: { desire: 1, loyalty: 1 } }],
      next: "greeting",
    },
    {
      id: "uninvited",
      label: "Open it yourself.",
      hint: "The door was not a question.",
      echo: echo("uninvited", "Uninvited", "You opened a door that did not ask."),
      flags: { arrival: "uninvited" },
      bonds: [{ id: "cassian", delta: { trust: 1, fear: 1 } }],
      next: "greeting",
    },
    {
      id: "named",
      label: "Read the card aloud.",
      hint: "Give the city your voice.",
      echo: echo("named", "Named", "You gave the rain your voice."),
      flags: { arrival: "named" },
      bonds: [{ id: "mar", delta: { desire: 2 } }],
      next: "greeting",
    },
  ],
};

const greeting: Passage = {
  id: "greeting",
  chapter: "Prologue",
  title: "The Threshold",
  blocks: (state) => {
    if (state.flags.arrival === "uninvited") {
      return [
        kicker("Prologue"),
        title("The Threshold"),
        speaker("cassian", "Ink to the wrist, and no surprise at all"),
        prose(
          "The man at the ledger does not startle. Silver hair, a coat too plain for a room this intent on being admired. Cassian Thorne turns a page as if you were a line he meant to proofread.",
        ),
        prose(
          "“The door keeps a list of those who wait,” he says. “You are not on it. The lock, however, has your handwriting.”",
        ),
        prose(
          "He looks up. His eyes are the color of a rule that has already been broken. “I have not opened the drawer that handwriting belongs to in a year. I signed the margin because I was a coward. I have been hoping someone would arrive angry enough to make me honest.”",
        ),
        prose("“Did you come to retrieve yourself, or to let me keep the theft a little longer?”"),
      ];
    }
    if (state.flags.arrival === "named") {
      return [
        kicker("Prologue"),
        title("The Threshold"),
        speaker("mar", "Half a mask, and rain he has not bothered to notice"),
        prose(
          "He is laughing before you see his mouth. A black half-mask, a coat cut for a person who expects an audience. He offers the name Marcellus Quinn the way other men offer a light.",
        ),
        prose(
          "“You spoke to the rain,” he says. “The rain works for the city, and the city sells names before breakfast. Reckless.” The smile is a door of its own. “I adore it.”",
        ),
        prose(
          "He offers his arm, not quite touching you. “I was sent to meet whoever was reckless enough. Curious and unnamed — those were the instructions. I am, unfortunately, becoming bad at the second half. Don’t tell Lady Vale. She thinks admiration should be invoiced, and I am no longer sure I am billing her.”",
        ),
        prose("“What shall we call the thing you just did? I will remember the name you pick. That is no longer only the job.”"),
      ];
    }
    return [
      kicker("Prologue"),
      title("The Threshold"),
      speaker("seraphine", "She closes the door without touching it"),
      prose(
        "Lady Seraphine Vale is the first warm thing in the house, and the warmth is a decision. Burgundy to the floor, shoulders bare, a crown of small dark stones. The rain does not follow you in.",
      ),
      prose(
        "“Most guests knock because they are afraid the house has already chosen,” she says. “You knocked so I would watch. How flattering. How transparent.”",
      ),
      prose(
        "She lifts a glass. The wine looks like a held breath. “There was a man who opened every voice I warned him against. By morning the city had his name, and I had his handwriting in a drawer. I lock doors from my side now. It is not a philosophy. It is how I sleep.”",
      ),
      prose("“Tell me what you are, before it does the same to you.”"),
      ...(state.flags.pathFantasy
        ? [
            prose(
              `Her glass stops. “And do not offer me ${state.flags.pathFantasy} as if I had not already read it. ${state.flags.pathPromise}. Say whether you mean to keep that promise, or whether the mirror was a costume.”`,
            ),
          ]
        : []),
    ];
  },
  choices: (state) => {
    const who = primaryOf(state.flags.arrival) ?? "seraphine";
    return [
      {
        id: "truth",
        label: "Tell a careful truth.",
        hint: "You came because something of yours is already here.",
        echo: echo("truth", "A Careful Truth", "You did not decorate the reason you came."),
        flags: { reply: "truth" },
        bonds: [{ id: who, delta: { trust: 2, loyalty: 1 } }],
        next: "whisper",
      },
      {
        id: "lie",
        label: "Offer a beautiful lie.",
        hint: "Arrive already in costume. Let them admire the fit.",
        echo: echo("lie", "A Beautiful Lie", "You arrived already in costume."),
        flags: { reply: "lie" },
        bonds: [{ id: who, delta: { desire: 2, loyalty: -1, fear: 1 } }],
        next: "whisper",
      },
      {
        id: "question",
        label: "Ask what they mean to take.",
        hint: "Turn the blade around.",
        echo: echo("question", "The Blade Turned", "You asked what they meant to take."),
        flags: { reply: "question" },
        bonds: [{ id: who, delta: { trust: 1, fear: 2 } }],
        next: "whisper",
      },
    ];
  },
};

const whisper: Passage = {
  id: "whisper",
  chapter: "Prologue",
  title: "What the City Said",
  blocks: (state) => {
    const who = primaryOf(state.flags.arrival) ?? "seraphine";
    return [
      kicker("Prologue"),
      title("What the City Said"),
      prose("Between one breath and the next, the room thins."),
      hush("You left a light on. You told them not to open it. They opened it anyway."),
      prose(
        "For a moment there is a room with no windows, a key on a bare table, and a hand — not yours — closing over it. Then only the person who met you, and the rain, negotiating again.",
      ),
      prose(replyTo(who, state.flags)),
    ];
  },
  choices: (state) => {
    const who = primaryOf(state.flags.arrival) ?? "seraphine";
    return [
      {
        id: "seeker",
        label: "Follow the memory.",
        hint: "Some doors are only visible while you chase them.",
        echo: echo("seeker", "The Windowless Room", "You chased a memory that knew your hands."),
        flags: { memory: "seeker" },
        bonds: [
          { id: "cassian", delta: { fear: 2 } },
          ...(who === "cassian" ? [] : [{ id: who, delta: { trust: 1 } }]),
        ],
        next: "second",
      },
      {
        id: "warded",
        label: "Shut it out.",
        hint: "Not everything that knows your name may enter.",
        echo: echo("warded", "Warded", "You closed a door inside your own head."),
        flags: { memory: "warded" },
        bonds: [{ id: who, delta: { loyalty: 2, fear: -1 } }],
        next: "second",
      },
      {
        id: "asked",
        label: "Ask if they heard it.",
        hint: "Put the whisper between you.",
        echo: echo("asked", "Shared Whisper", "You let someone hear what the city said to you."),
        flags: { memory: "asked" },
        bonds: [{ id: who, delta: { trust: 2, fear: 1 } }],
        next: "second",
      },
    ];
  },
};

const second: Passage = {
  id: "second",
  chapter: "Chapter I",
  title: "Two Voices",
  blocks: (state) => {
    const primary = primaryOf(state.flags.arrival) ?? "seraphine";
    const other = state.flags.second ?? secondOf(state.flags) ?? "mar";
    const memory = state.flags.memory ?? "asked";
    const reaction = REACT[primary][other] ?? "Neither of them looks away from you.";
    return [
      kicker("Chapter I"),
      title("Two Voices"),
      prose(MEMORY_BRIDGE[memory]),
      speaker(other, CAST[other].title),
      prose(ENTRANCE[other][memory]),
      prose(overheard(other, state.flags)),
      speaker(primary),
      prose(reaction),
      prose(stillWithYou(primary, state.flags)),
      prose(
        "The room is suddenly too small for the number of people who want a piece of your arrival. None of them are pretending this is the first thing they have learned about you.",
      ),
    ];
  },
  choices: (state) => {
    const primary = primaryOf(state.flags.arrival) ?? "seraphine";
    const other = state.flags.second ?? secondOf(state.flags) ?? "mar";
    return [
      {
        id: "toward",
        label: `Turn to ${shortName(other)}.`,
        hint: "Let the first voice feel the turn.",
        echo: echo("toward", "Turned", "You faced the one who arrived second."),
        flags: { stance: "toward" },
        bonds: [
          { id: other, delta: { desire: 2, loyalty: 1 } },
          { id: primary, delta: { loyalty: -1, fear: 1 } },
        ],
        next: "bargain",
      },
      {
        id: "stay",
        label: `Stay beside ${shortName(primary)}.`,
        hint: "You were not finished.",
        echo: echo("stay", "Stayed", "You refused to abandon the first voice."),
        flags: { stance: "stay" },
        bonds: [
          { id: primary, delta: { loyalty: 2, desire: 1 } },
          { id: other, delta: { fear: 1 } },
        ],
        next: "bargain",
      },
      {
        id: "both",
        label: "Speak to both of them.",
        hint: "If they are going to circle you, make them do it where you can see their hands.",
        echo: echo("both", "In the Open", "You would not be a secret between them."),
        flags: { stance: "both" },
        bonds: [
          { id: primary, delta: { trust: 1, fear: 1 } },
          { id: other, delta: { trust: 1, fear: 1 } },
        ],
        next: "bargain",
      },
    ];
  },
};

const bargain: Passage = {
  id: "bargain",
  chapter: "Chapter I",
  title: "The Bargain",
  blocks: (state) => [
    kicker("Chapter I"),
    title("The Bargain"),
    prose(theTurn(state.flags)),
    speaker("seraphine", "What she keeps, she keeps where the city cannot invoice it"),
    prose(valeOffer(state.flags)),
    speaker("cassian", "A drawer he has not opened in a year"),
    prose(cassianOffer(state.flags)),
    speaker("mar", "Paid to turn you. Hoping, disastrously, to mean it"),
    prose(marOffer(state.flags)),
  ],
  choices: () => [
    {
      id: "vale",
      label: "Accept Lady Vale’s wing.",
      hint: "A locked door, and a secret as the key.",
      echo: echo("pact-vale", "Her Wing", "You accepted a door that locks from her side."),
      flags: { pact: "vale" },
      bonds: [
        { id: "seraphine", delta: { loyalty: 2, desire: 1 } },
        { id: "mar", delta: { loyalty: -1 } },
        { id: "cassian", delta: { fear: 1 } },
      ],
      next: "night",
    },
    {
      id: "archive",
      label: "Go to the archive.",
      hint: "Sit where pages change people.",
      echo: echo("pact-archive", "The Unused Chair", "You agreed to sit where pages change people."),
      flags: { pact: "archive" },
      bonds: [
        { id: "cassian", delta: { trust: 2, loyalty: 1 } },
        { id: "seraphine", delta: { loyalty: -1 } },
      ],
      next: "night",
    },
    {
      id: "court",
      label: "Take Mar’s arm.",
      hint: "Let the lower court borrow you.",
      echo: echo("pact-court", "On His Arm", "You let the lower court borrow you for a night."),
      flags: { pact: "court" },
      bonds: [
        { id: "mar", delta: { desire: 2, loyalty: 1 } },
        { id: "seraphine", delta: { fear: 1 } },
        { id: "cassian", delta: { trust: -1 } },
      ],
      next: "night",
    },
    {
      id: "unbound",
      label: "Stay, and belong to none of them.",
      hint: "The house still keeps you. It will not like the terms.",
      echo: echo("pact-unbound", "Unclaimed", "You stayed, and refused to be kept."),
      flags: { pact: "unbound" },
      bonds: [
        { id: "seraphine", delta: { loyalty: -1, fear: 1, trust: 1 } },
        { id: "cassian", delta: { loyalty: -1, fear: 1, trust: 1 } },
        { id: "mar", delta: { loyalty: -1, fear: 1, trust: 1 } },
      ],
      next: "night",
    },
  ],
};

const night: Passage = {
  id: "night",
  chapter: "Chapter I",
  title: "The Price",
  blocks: (state) => {
    if (state.flags.pact === "archive") {
      return [
        kicker("Chapter I"),
        title("The Unused Chair"),
        speaker("cassian", "The archive is colder than the rain"),
        prose(
          "Shelves go up farther than the candles agree to look. Cassian sets a single page on the table. The handwriting is yours. The sentence is not one you remember choosing.",
        ),
        letter("If they ask for your name, give them a lock instead."),
        prose("Under it, smaller, someone else’s hand: Returned only if they come looking. — C.T."),
        prose("He does not sit. He watches the page as if it might speak first."),
        prose(cassianPressure(state.flags)),
      ];
    }
    if (state.flags.pact === "court") {
      return [
        kicker("Chapter I"),
        title("The Lower Court"),
        speaker("mar", "Music, gold, and lies with good posture"),
        prose(
          "The lower court is a throat of music and dim gold. Mar keeps your hand in the crook of his arm and invents a name for you that is almost yours. People look. One of them — a woman with a rose seal at her wrist — flinches as if your real name has teeth.",
        ),
        prose(
          "He feels it. Of course he does. “There. House Vale’s pet mistake. She wasn’t supposed to recognize you yet. Which means someone sold your arrival before you knocked.”",
        ),
        prose("His thumb rests once against your wrist. Grateful. Calculating. Both, and he knows you know."),
        prose(marPressure(state.flags)),
      ];
    }
    if (state.flags.pact === "unbound") {
      return [
        kicker("Chapter I"),
        title("The Corridor"),
        prose(
          "You do not take a wing, a chair, or an arm. The corridor holds you anyway, long and listening. Three doors. Behind one, roses. Behind one, paper. Behind one, music leaking like a secret told too loudly.",
        ),
        prose("None of them open. All of them know you are there."),
        prose(unboundPressure(state.flags)),
        hush("Then choose a room that is not theirs."),
      ];
    }
    return [
      kicker("Chapter I"),
      title("Her Wing"),
      speaker("seraphine", "Roses persuaded to bloom in the dark"),
      prose(
        "Her wing is low light and flowers that opened because they were told to. She closes the door with her heel. The whisper stops so completely you feel the absence like a hand lifted from your throat.",
      ),
      prose("“A secret,” she says. “Not a performance. I can smell the difference.”"),
      prose(valePressure(state.flags)),
      prose("The crown of stones does not glitter so much as observe. She waits, and the waiting is the most intimate thing she has done all night."),
    ];
  },
  choices: (state) => {
    if (state.flags.pact === "archive") {
      return [
        {
          id: "accused",
          label: "Tell him you see his initials.",
          hint: "He signed the theft. Make him hear it.",
          echo: echo("accused", "The Initials", "You named the hand that took the page."),
          flags: { night: "accused" },
          bonds: [{ id: "cassian", delta: { trust: 2, fear: 2, loyalty: 1 } }],
          next: "dawn",
        },
        {
          id: "page-read",
          label: "Read it until the letters hurt.",
          hint: "Take the sentence back into your mouth.",
          echo: echo("page-read", "The Line", "You memorized a lock you did not remember writing."),
          flags: { night: "page-read" },
          bonds: [{ id: "cassian", delta: { trust: 2, fear: 2 } }],
          next: "dawn",
        },
        {
          id: "burned",
          label: "Burn the page.",
          hint: "You had the right. That is the worst part.",
          echo: echo("burned", "Ash", "You burned a page of yourself, and he let you."),
          flags: { night: "burned" },
          bonds: [{ id: "cassian", delta: { loyalty: -2, desire: 1, fear: 3, trust: 1 } }],
          next: "dawn",
        },
      ];
    }
    if (state.flags.pact === "court") {
      return [
        {
          id: "followed",
          label: "Follow the woman with the rose seal.",
          hint: "Leave his arm. Hunt the flinch.",
          echo: echo("followed", "The Flinch", "You followed the woman who knew your name too soon."),
          flags: { night: "followed" },
          bonds: [
            { id: "mar", delta: { loyalty: -2, desire: 1, fear: 1 } },
            { id: "seraphine", delta: { fear: 2 } },
          ],
          next: "dawn",
        },
        {
          id: "stayed-masked",
          label: "Stay on his arm and watch.",
          hint: "Learn who looks away.",
          echo: echo("stayed-masked", "His Story", "You let the court see you as his, a little longer."),
          flags: { night: "stayed-masked" },
          bonds: [{ id: "mar", delta: { desire: 2, loyalty: 2 } }],
          next: "dawn",
        },
        {
          id: "unmasked",
          label: "Take off the mask.",
          hint: "Be seen. Ruin the game he brought you to play.",
          echo: echo("unmasked", "Unmasked", "You let the lower court have your face."),
          flags: { night: "unmasked" },
          bonds: [{ id: "mar", delta: { desire: 2, fear: 3, trust: 2, loyalty: 1 } }],
          next: "dawn",
        },
      ];
    }
    if (state.flags.pact === "unbound") {
      return [
        {
          id: "opened-alone",
          label: "Enter the unlit room at the end of the hall.",
          hint: "A room that is not theirs.",
          echo: echo("opened-alone", "A Key to Nothing", "You took a key that opens nothing — yet."),
          flags: { night: "opened-alone" },
          bonds: [
            { id: "cassian", delta: { fear: 2 } },
            { id: "seraphine", delta: { loyalty: -1 } },
            { id: "mar", delta: { loyalty: -1 } },
          ],
          next: "dawn",
        },
        {
          id: "waited-alone",
          label: "Wait in the corridor until dawn.",
          hint: "Let the house come to you.",
          echo: echo("waited-alone", "The Patient Flame", "You let the house come to you, and it did."),
          flags: { night: "waited-alone" },
          bonds: [
            { id: "seraphine", delta: { desire: 1, loyalty: 1 } },
            { id: "cassian", delta: { trust: 1, loyalty: 1 } },
            { id: "mar", delta: { desire: 1, loyalty: 1 } },
          ],
          next: "dawn",
        },
        {
          id: "tested",
          label: "Knock on all three doors. Enter none.",
          hint: "Let them hear that you could have chosen.",
          echo: echo("tested", "Three Doors", "You let them know you could have chosen, and did not."),
          flags: { night: "tested" },
          bonds: [
            { id: "seraphine", delta: { fear: 2, trust: 1 } },
            { id: "cassian", delta: { fear: 2, trust: 1 } },
            { id: "mar", delta: { fear: 2, trust: 1 } },
          ],
          next: "dawn",
        },
      ];
    }
    return [
      {
        id: "secret-given",
        label: "Give her a true wound.",
        hint: "There is a room you asked them not to open. They opened it. You think you thanked them.",
        echo: echo("secret-given", "Given", "You put a real secret in her keeping."),
        flags: { night: "secret-given" },
        bonds: [{ id: "seraphine", delta: { trust: 3, desire: 1, loyalty: 2 } }],
        next: "dawn",
      },
      {
        id: "decoy",
        label: "Give her a decoy.",
        hint: "Tell her you are afraid of being known. It is too easy. She wanted a fact.",
        echo: echo("decoy", "The Decoy", "You paid her in a beautiful emptiness."),
        flags: { night: "decoy" },
        bonds: [{ id: "seraphine", delta: { desire: 2, fear: 2, loyalty: -1 } }],
        next: "dawn",
      },
      {
        id: "withheld",
        label: "Refuse at the last moment.",
        hint: "The price changed when you saw how carefully she asked.",
        echo: echo("withheld", "Withheld", "You would not pay her, and she smiled anyway."),
        flags: { night: "withheld" },
        bonds: [{ id: "seraphine", delta: { loyalty: -2, trust: 1, fear: 1 } }],
        next: "dawn",
      },
    ];
  },
};

const dawn: Passage = {
  id: "dawn",
  chapter: "Chapter I",
  title: "A Less Honest Dark",
  blocks: (state) => {
    const arrival = state.flags.arrival ?? "received";
    const pact = state.flags.pact ?? "unbound";
    return [
      kicker("Dawn"),
      title("A Less Honest Dark"),
      prose(
        "Morning in Veyloryth is only a less honest dark. The moon stays up out of spite, pale above the spires, and the rain finally agrees to leave.",
      ),
      prose(ARRIVAL_AFTERMATH[arrival]),
      prose(PACT_BRIDGE[pact]),
      hush(nightClose(state.flags.night)),
      prose("They do not ask you to repeat the night. They were listening the first time."),
      speaker("seraphine", "The lock, and the guest she means not to lose"),
      prose(spokenAtDawn("seraphine", state.flags)),
      speaker("cassian", "The margin, and the year he would not open it"),
      prose(spokenAtDawn("cassian", state.flags)),
      speaker("mar", "The errand, becoming real"),
      prose(spokenAtDawn("mar", state.flags)),
      prose(leanLine(state)),
      prose(
        "Two doors have been cut where the corridor used to end. Only one of them will know you. The other will take your hand and give nothing back.",
      ),
    ];
  },
  choices: (state) => {
    const earned = doorOf(state);
    const warm = earned === "garden";
    return [
      {
        id: "open-earned",
        label: warm ? "Open the door that is warm." : "Open the door that is watching.",
        hint: warm
          ? "The night leaned toward what you left open. This door will answer."
          : "The night leaned toward what you feared. This door will answer.",
        echo: echo(
          "cut-door",
          warm ? "The Garden Door" : "The Beast Door",
          warm
            ? "You opened the door your openness had already cut."
            : "You opened the door your fear had already cut.",
        ),
        next: "threshold",
      },
      {
        id: "try-other",
        label: warm ? "Try the door that is watching." : "Try the door that is warm.",
        hint: warm
          ? "You may set your hand on it. It already knows you are not its guest."
          : "You may set your hand on it. Warmth is not what you practiced.",
        echo: echo(
          "other-door",
          "The Door That Stayed Shut",
          "You tried the door the night did not cut for you. It remembered, and it refused.",
        ),
        next: "dawn",
      },
    ];
  },
};

const threshold: Passage = {
  id: "threshold",
  chapter: "Chapter I",
  title: "The Door That Remembered",
  blocks: (state) => {
    const door = state.flags.door ?? doorOf(state);
    if (door === "garden") {
      return [
        kicker("The door you cut"),
        title("The Garden Door"),
        plate(
          "/brand/garden.png",
          "A moonlit garden of black water, red lilies, and a castle beyond the falls.",
          "BEYOND THE LINTEL",
        ),
        prose(
          "The rose-iron gives. Smoke comes through first, pale as a held breath, and then it is a woman in white and gold. The dark does not survive her.",
        ),
        prose(
          "Beyond the lintel the moon is gone. There is a river, and orchards, and stone that has decided to float. She stands in the grass as if she has been waiting since before you had a name worth withholding.",
        ),
        hush("Every choice leaves an echo. This one left you a garden."),
        prose(
          "This is the door your night cut. The city will not cut you a kinder one, and it will not forget which hand opened it. The key does not stay in the lock. It falls inward, toward a hall that has been keeping other worlds.",
        ),
      ];
    }
    return [
      kicker("The door you cut"),
      title("The Beast Door"),
      plate(
        "/brand/hall.png",
        "A candlelit nave with a gold key floating in a rose-iron arch.",
        "THE NAVE WITH NO MORNING",
      ),
      prose(
        "The rose-iron gives onto a nave with no morning in it. The path is wet. The next arch is a throat. Smoke stays low, as if it does not want to be seen arriving.",
      ),
      prose(
        "What waits there is horned, and the only gold left is in its eyes. It knows the fear you practiced. It does not need the rest of your name.",
      ),
      hush("Every choice leaves an echo. This one left the door a beast."),
      prose(
        "This is the door your night cut. Closing your eyes will not persuade it to be the other one. The key breaks as it falls, and the pieces keep going, toward a hall that has been waiting for a hand willing to follow.",
      ),
    ];
  },
  choices: () => [
    {
      id: "follow-key",
      label: "Follow the key.",
      hint: "The worlds remember who opened them.",
      echo: echo("follow-key", "The Falling Key", "You followed the key out of the door you cut."),
      next: "archive",
    },
  ],
};

const archive: Passage = {
  id: "archive",
  chapter: "Chapter II",
  title: "The World Archive",
  blocks: (state) => {
    const beast = (state.flags.door ?? doorOf(state)) === "beast";
    return [
      kicker("Chapter II · Vorynithal"),
      title("The World Archive"),
      plate(
        "/worlds/vorynithal.png",
        "A shattered gold key hanging in an open door, with a moonlit city beyond.",
        beast ? "THE KEY, BROKEN AND STILL FALLING" : "VORYNITHAL, THE HALL BETWEEN",
      ),
      prose(
        beast
          ? "You come through carrying pieces. The hall catches them and hangs them in the air anyway, a key that remembers being whole. The floor is black glass. It gives back every world you have not entered yet."
          : "The garden does not end. It thins, until the orchards are only gold in the glass under your feet. A key hangs whole in the dark ahead of you, patient as a vow.",
      ),
      prose(
        "This place is called Vorynithal by the people who fail to leave it, and the World Archive by the people who intend to. A realm of desire, power, and consequence. Your choices shape worlds. Your story shapes you. There are no wrong choices. Only consequences.",
      ),
      plate(
        "/worlds/archive.png",
        "A black-and-gold rotunda of arched worlds, with a floating key at the center.",
        "THE WORLD ARCHIVE",
      ),
      prose(
        "Eight arches. Celestial Cathedral, where faith is devotion and desire is salvation. Drowned Moon Garden. Bloodlit City. Ember Shores. Crystal Spires. Frosthollow Manor. The Gilded Archive. The Locked Sanctum. Most of them are only light, and light is not an invitation.",
      ),
      prose(
        "The key in the center is already turning toward a ninth name the arches do not wear. Leyveil. Every secret there has a pulse. You may look at a world before it takes you. The hall will remember which one you faced.",
      ),
      plate(
        "/brand/world.webp",
        "A violet world cracked with gold light, ringed in a red nebula.",
        "A WORLD THAT REMEMBERS",
        "right",
      ),
      letter("I create the lock. You become the key."),
    ];
  },
  choices: () => [
    {
      id: "cathedral",
      label: "Face the Celestial Cathedral.",
      hint: "Where faith is devotion, and desire is salvation.",
      echo: echo(
        "cathedral",
        "Celestial Cathedral",
        "You faced the arch where desire is called salvation.",
      ),
      flags: { look: "cathedral" },
      bonds: [{ id: "seraphine", delta: { desire: 1, loyalty: 1 } }],
      next: "entry",
    },
    {
      id: "city",
      label: "Face the Bloodlit City.",
      hint: "A red moon, and streets that already know your fear.",
      echo: echo("bloodlit", "Bloodlit City", "You faced the city under the blood moon."),
      flags: { look: "city" },
      bonds: [{ id: "mar", delta: { desire: 1, fear: 1 } }],
      next: "entry",
    },
    {
      id: "sanctum",
      label: "Stand before the Locked Sanctum.",
      hint: "It will not open. It will remember that you asked.",
      echo: echo(
        "sanctum",
        "Locked Sanctum",
        "You stood at a sanctum that would not open, and it wrote your name anyway.",
      ),
      flags: { look: "sanctum" },
      bonds: [{ id: "cassian", delta: { trust: 1, fear: 1 } }],
      next: "entry",
    },
  ],
};

const entry: Passage = {
  id: "entry",
  chapter: "Chapter II",
  title: "The Unfinished Entry",
  blocks: (state) => {
    const faced =
      state.flags.look === "cathedral"
        ? "The cathedral is still only an arch you faced. It has not taken you."
        : state.flags.look === "city"
          ? "The blood moon is still only an arch you faced. It has not taken you."
          : "The sanctum is still shut. You asked, and it wrote nothing but the asking.";
    return [
      kicker("Chapter II · The Archive"),
      title("The Unfinished Entry"),
      plate(
        "/brand/world.webp",
        "A violet world cracked with gold light, ringed in a red nebula.",
        "A MARGIN WITH WEATHER",
        "right",
      ),
      prose(faced),
      prose(
        "Under the arch you faced, the archive has opened a page. Your echo is on the left. The right margin is blank, and the blank holds a thin moon, as if the paper had weather. A guest is already there, ink on one finger, a pear cut into eight even pieces. The spoons beside a too-sweet cup are in a row they will later deny is a system.",
      ),
      { kind: "speaker", name: "Lior Quill", aside: "A guest of the margin, not a name in the book" },
      prose(
        "“Don’t make me a statue that still eats,” Lior says, and eats one piece anyway. They tap the blank. “I wrote a line. You may hear it. Hearing it is not the same as keeping it. I would like to be remembered. I would not like to be finished.”",
      ),
      prose(
        "What they want remembered is small, and they say it without lowering their voice. “That I opened a door. Not which door. Not who I was when I did it.” They push the next piece of pear toward you. “Say what you want, before you touch the page. The night will keep the saying, and it will also keep whatever you do after.”",
      ),
    ];
  },
  choices: () => [
    {
      id: "wish-remember",
      label: "I want you remembered.",
      hint: "A stated wish. Not yet the writing.",
      echo: echo("wish-remember", "Said Remembered", "You said you wanted Lior remembered."),
      flags: { entryWish: "remember" },
      next: "entry-hand",
    },
    {
      id: "wish-unfinished",
      label: "I want you left unfinished.",
      hint: "A stated wish. Not yet the writing.",
      echo: echo("wish-unfinished", "Said Unfinished", "You said you wanted Lior left unfinished."),
      flags: { entryWish: "unfinished" },
      next: "entry-hand",
    },
    {
      id: "wish-us",
      label: "I want a record of us, not of you.",
      hint: "A stated wish. Not yet the writing.",
      echo: echo("wish-us", "Said the Meeting", "You said you wanted a record of the meeting, not of Lior."),
      flags: { entryWish: "us" },
      next: "entry-hand",
    },
  ],
};

function wishActLine(state: StoryState): string {
  const wish = state.flags.entryWish;
  const act = state.flags.entryAct;
  const said =
    wish === "remember"
      ? "You said you wanted them remembered."
      : wish === "unfinished"
        ? "You said you wanted them left unfinished."
        : "You said you wanted a record of the meeting, not of them.";
  const did =
    act === "spoke"
      ? "Then you spoke their sentence."
      : act === "blank"
        ? "Then you left the margin blank."
        : "Then you wrote a line of your own beside theirs.";
  const matched =
    (wish === "remember" && act === "spoke") ||
    (wish === "unfinished" && act === "blank") ||
    (wish === "us" && act === "beside");
  if (matched) return `${said} ${did} The night reports the match. It does not praise it.`;
  return `${said} ${did} Both lines will be kept. Neither one corrects the other.`;
}

const entryHand: Passage = {
  id: "entry-hand",
  chapter: "Chapter II",
  title: "The Unsigned Line",
  blocks: () => [
    kicker("Chapter II · The Archive"),
    title("The Unsigned Line"),
    prose(
      "Lior unfolds the draft. The line is short enough to memorize and light enough, they hope, to lift later. They have not signed it.",
    ),
    letter("I opened a door and kept the key."),
    prose(
      "“The house already owns a sentence near this one,” they say. “That is why the signature is still missing. You may put mine on the record, leave the moon where it is, or write your own line beside it. You may not sign my words as if they were yours.”",
    ),
    hush("There is no right hand for this. There is only the hand you use, and the order you used it in."),
  ],
  choices: () => [
    {
      id: "speak-line",
      label: "Speak their sentence into the archive.",
      hint: "Their words. Your voice. Then stop.",
      echo: echo("spoke-line", "Spoke the Line", "You spoke Lior’s sentence into the archive and stopped."),
      flags: { entryAct: "spoke" },
      next: "entry-after",
    },
    {
      id: "leave-blank",
      label: "Leave the margin blank.",
      hint: "Close the page. Do not record the line.",
      echo: echo("left-blank", "Left Blank", "You left Lior’s margin blank."),
      flags: { entryAct: "blank" },
      next: "entry-after",
    },
    {
      id: "write-beside",
      label: "Set your own line beside theirs.",
      hint: "We were here. The rest is not mine to close.",
      echo: echo(
        "wrote-beside",
        "Wrote Beside",
        "You wrote beside Lior: We were here. The rest is not mine to close.",
      ),
      flags: { entryAct: "beside" },
      next: "entry-after",
    },
  ],
};

const entryAfter: Passage = {
  id: "entry-after",
  chapter: "Chapter II",
  title: "What the Margin Kept",
  blocks: (state) => {
    const act = state.flags.entryAct;
    const now =
      act === "spoke"
        ? "The moon in the margin steadies. Lior laughs once, surprised that the line sounds like them. “You kept my wording. I had hoped you would, and I had hoped you wouldn’t.” They do not ask you to add a word."
        : act === "blank"
          ? "Lior is relieved, and then a little insulted, and then funny about sovereigns who refuse crowns. They look to see whether you laughed. You did not have to. They offer the piece of pear they had saved for after the decision."
          : "Lior reads your line twice. “A memory of us, not a definition of me. I can live in that. I may argue with the adjectives.” They do not touch their own unsigned draft.";
    const later =
      act === "spoke"
        ? "When their name is touched, the archive will repeat the sentence. They will be proud of it in company and restless when the page is only the two of you."
        : act === "blank"
          ? "Nothing in the archive finishes them. If someone asks who they were tonight, the page will say only that you were here and did not write."
          : "The archive holds two hands. Yours can be quoted without quoting them. They will defend your sentence in public and still ask, later, whether one word should change.";
    return [
      kicker("Chapter II · The Archive"),
      title("What the Margin Kept"),
      prose(now),
      prose(wishActLine(state)),
      prose(later),
      prose(
        "Leyveil is still ahead, and it will not wait forever. You may go on with this writing. You may also add a second line. The first will stay where you put it.",
      ),
    ];
  },
  choices: () => [
    {
      id: "go-on",
      label: "Go on to Leyveil with this writing.",
      hint: "The first echo stays. Nothing new is written over it.",
      echo: echo("went-on", "Went On", "You left the first writing in the order you made it and went on."),
      next: "leyveil",
    },
    {
      id: "second-writing",
      label: "Open a second writing.",
      hint: "You may choose differently. You may not erase the first.",
      echo: echo("opened-second", "Second Writing", "You opened a second writing and found the first still there."),
      next: "entry-revise",
    },
  ],
};

const entryRevise: Passage = {
  id: "entry-revise",
  chapter: "Chapter II",
  title: "The Second Writing",
  blocks: (state) => {
    const offer =
      state.flags.entryAct === "spoke"
        ? "You spoke their sentence. You may give it back. The archive will keep the night you spoke it, and it will keep the night you unsigned it."
        : state.flags.entryAct === "blank"
          ? "You left the margin blank. You may speak the line now. The blank will remain underneath the speaking."
          : "You wrote beside them. You may choose a different beside. You cannot throw out their unsigned draft, and you cannot throw out the first beside.";
    return [
      kicker("Chapter II · The Archive"),
      title("The Second Writing"),
      prose(offer),
      prose("Lior waits without coaching you. The pear is gone. The spoons are still in their denied row."),
    ];
  },
  choices: (state) => {
    const leave = {
      id: "leave-first",
      label: "Leave the first line standing.",
      hint: "You looked at a second writing and did not take it.",
      echo: echo(
        "left-first",
        "First Line Standing",
        "You opened the second writing and left the first line standing.",
      ),
      next: "leyveil",
    };
    if (state.flags.entryAct === "blank") {
      return [
        {
          id: "speak-later",
          label: "Speak the line you left unsigned.",
          hint: "The blank stays. The sentence joins it.",
          echo: echo(
            "spoke-later",
            "Spoken Later",
            "You left Lior unwritten, and then you chose to remember the line.",
          ),
          flags: { entryRevise: "remembered-late" },
          next: "leyveil",
        },
        leave,
      ];
    }
    if (state.flags.entryAct === "beside") {
      return [
        {
          id: "rewrite-beside",
          label: "Choose a different beside.",
          hint: "Only your line. Their draft is not yours to strike.",
          echo: echo(
            "rewrote-beside",
            "A Different Beside",
            "You wrote beside Lior, and then you chose a different beside.",
          ),
          flags: { entryRevise: "rewrote-beside" },
          next: "leyveil",
        },
        leave,
      ];
    }
    return [
      {
        id: "give-back",
        label: "Give the sentence back.",
        hint: "Unsign it. The speaking remains visible.",
        echo: echo(
          "gave-back",
          "Gave the Sentence Back",
          "You spoke Lior, and then you gave the sentence back.",
        ),
        flags: { entryRevise: "gave-back" },
        next: "leyveil",
      },
      leave,
    ];
  },
};

const leyveil: Passage = {
  id: "leyveil",
  chapter: "Chapter II",
  title: "Leyveil",
  blocks: (state) => {
    const look =
      state.flags.look === "cathedral"
        ? "You carry the cathedral’s sentence with you: desire, called salvation. Leyveil hears it and does not correct you."
        : state.flags.look === "city"
          ? "You carry the blood moon in the back of your mouth. Leyveil prefers its own moon, and it lets you keep the other one anyway."
          : "You asked a locked door its name and were refused. Leyveil, rudely, is already open.";
    return [
      kicker("Chapter II · Leyveil"),
      title("Every Secret Has a Pulse"),
      plate(
        "/brand/river.jpg",
        "A river of light winding through purple trees toward distant spires.",
        "THE ROAD OF LIGHT",
      ),
      film("/worlds/leyveil.mp4", "LEYVEIL"),
      prose("There are worlds you discover, and worlds that have been waiting for you."),
      prose(look),
      prose(
        "The road is a vein of gold between black spires. Two men stand under a moon that has agreed, for once, to be a witness. One wears black as if it were a verdict. One wears ivory and gold as if ivory could be a kindness. Between their hands a sigil burns, round as a vow, crossed like a wound.",
      ),
      { kind: "speaker", name: "Kishon", aside: "The name the mirror has been keeping" },
      prose(
        "The man in black does not look at you yet. Kishon. The city says it the way a pulse says a secret: because it cannot help it. He has been trying to be forgotten, and Leyveil has been refusing. He wants to be spoken, not filed. If you say him, he will have to turn.",
      ),
      { kind: "speaker", name: "Elian", aside: "Ivory, gold, and the hand that offers the mark" },
      prose(
        "Elian is the one already reaching. “Here, a single choice can change a life,” he says, and he is not performing it. “Some secrets change everything. I would like this one to be chosen, not inherited. Where one choice ignites a destiny, I would rather it be yours than the glass’s.”",
      ),
      prose(
        "Behind them a book lies open on red cloth, and three mirrors. One holds a road. One holds a masked figure. One holds two people about to be brave. The center glass cracks from the middle, as if the truth inside it had a pulse too strong for silver.",
      ),
      hush("Some stories are meant to be read. Others are waiting to be entered."),
    ];
  },
  choices: () => [
    {
      id: "enter-leyveil",
      label: "Step onto the road of light.",
      hint: "Leyveil does not open for a reader. It opens for a guest.",
      echo: echo("leyveil", "Leyveil", "You entered the world where every secret has a pulse."),
      next: "eclipse",
    },
  ],
};

const eclipse: Passage = {
  id: "eclipse",
  chapter: "Chapter II",
  title: "Eclipse of Vows",
  blocks: (state) => {
    const fromHouse =
      state.flags.night === "secret-given"
        ? "The mirror already knows you give true things away. It is interested in whether you will take one back."
        : state.flags.night === "burned"
          ? "The mirror smells ash on you. It is not afraid of your hands. Elian is."
          : state.flags.reply === "lie"
            ? "The mirror has no use for the costume. It keeps the face under it, and it has been keeping it longer than you have."
            : "The mirror has been waiting since the windowless room. It remembers the light you asked them not to open.";
    return [
      kicker("Chapter II · Eclipse of Vows"),
      title("Eclipse of Vows"),
      plate(
        "/brand/oval-mirror.png",
        "A gold oval mirror filled with purple smoke, a key waiting on black marble.",
        "BEFORE IT SHOWS YOU",
      ),
      plate(
        "/worlds/eclipse.png",
        "A man in a black coat stands in a cracked mirror under a moon, a gold feather burning beside him.",
        "THE MIRROR DOES NOT LIE",
        "top",
      ),
      hush("The mirror doesn’t lie. But it remembers everything you’ve tried to forget."),
      prose(fromHouse),
      prose(
        "Kishon stands with his back to you, inside the glass, rain on a road that leads to more of Leyveil. A feather burns in the air to his right. It is Elian’s. The ivory lord is not in the mirror. He is beside you, close enough that the vow could be a breath.",
      ),
      prose(
        "“Claim it, or leave it, or say him,” Elian says. “I will not choose for you. I have already chosen to be here when you do. He has been in that glass because someone loved him and then tried to make a secret of it. Secrets in Leyveil do not die. They pulse.”",
      ),
      ...(state.flags.emberUse
        ? [
            prose(
              state.flags.emberUse === "hold"
                ? "The heat already has a name. You held it. Elian saw you set the terms, and he does not confuse quiet with mildness."
                : state.flags.emberUse === "spend"
                  ? "The heat already has a name. You spent it where something could move. Elian saw the cost, and he did not look away to make it prettier."
                  : state.flags.emberUse === "give"
                    ? "The heat already has a name. You gave the moment to someone who was not afraid of you. Elian counts that as a choice, not as an absence of one."
                    : "You looked at the plainer word and refused the prettier name. The mirror has not forgotten either.",
            ),
          ]
        : []),
    ];
  },
  choices: (state) => {
    const vow = [
      {
        id: "feather",
        label: "Reach for the feather.",
        hint: "Claim the truth, no matter the cost.",
        echo: echo("feather", "The Feather", "You reached for the truth the mirror was keeping."),
        flags: { vow: "feather" as const },
        bonds: [
          { id: "cassian" as const, delta: { trust: 1, fear: 1 } },
          { id: "seraphine" as const, delta: { desire: 1 } },
        ],
        next: "vow",
      },
      {
        id: "shadow",
        label: "Turn away.",
        hint: "Some truths are safer in shadow.",
        echo: echo("shadow", "Turned from the Glass", "You left the mirror’s truth in shadow."),
        flags: { vow: "shadow" as const },
        bonds: [
          { id: "seraphine" as const, delta: { loyalty: 1, fear: 1 } },
          { id: "mar" as const, delta: { desire: 1 } },
        ],
        next: "vow",
      },
      {
        id: "name",
        label: "Speak his name.",
        hint: "Call him here. Confront what binds you.",
        echo: echo("kishon", "Kishon", "You spoke his name, and the mirror had to let him turn."),
        flags: { vow: "name" as const },
        bonds: [
          { id: "mar" as const, delta: { loyalty: 1, desire: 1 } },
          { id: "cassian" as const, delta: { fear: 1, trust: 1 } },
        ],
        next: "vow",
      },
    ];
    if (state.flags.emberUse) return vow;
    return [
      {
        id: "name-heat",
        label: "Let the mirror name the heat.",
        hint: "It has a plainer word, and a name it would rather write.",
        echo: echo("name-heat", "The Heat", "You asked the mirror to name the heat before you made the vow."),
        next: "ember",
      },
      ...vow,
    ];
  },
};

const ember: Passage = {
  id: "ember",
  chapter: "Chapter II",
  title: "The Emberveined",
  blocks: () => [
    kicker("Chapter II · The Mirror"),
    title("The Emberveined"),
    plate(
      "/worlds/eclipse.png",
      "A man in a black coat stands in a cracked mirror under a moon, a gold feather burning beside him.",
      "THE PLAINER WORD",
      "top",
    ),
    prose(
      "The mirror does not flatter you. It has a plainer word, and it says that word first. The Angry. Then it offers another name, if you want the heat to answer to you instead of spending you. The Emberveined.",
    ),
    hush("Strength, discipline, and meaningful control."),
    prose(
      "The gift is aim. You can hold heat still enough to use it. The hunger is for strength that answers to you, and for control that means something, not a louder room. The contradiction is that discipline can be anger in a cleaner coat. The shadow is the moment meaningful control starts choosing for someone who cannot leave. The invitation is narrower than the promise: move what you mean to move. Do not spend the heat on a person.",
    ),
    prose(
      "Elian does not take the name for you. Kishon, inside the glass, does not turn for it. The vow is still waiting. This is only what you do with the heat.",
    ),
  ],
  choices: () => [
    {
      id: "ember-hold",
      label: "Hold it. Set the terms. Do not raise your voice.",
      hint: "Discipline. The heat stays aimed.",
      echo: echo("ember-hold", "Held the Heat", "You held the heat and set the terms without raising your voice."),
      flags: { emberUse: "hold" },
      bonds: [{ id: "seraphine", delta: { trust: 1 } }],
      next: "eclipse",
    },
    {
      id: "ember-spend",
      label: "Spend it on the thing that needs to move.",
      hint: "Strength. Let them see the cost.",
      echo: echo("ember-spend", "Spent the Heat", "You spent the heat where something could move, and you let the cost show."),
      flags: { emberUse: "spend" },
      bonds: [{ id: "cassian", delta: { fear: 1 } }],
      next: "eclipse",
    },
    {
      id: "ember-give",
      label: "Give the moment to someone who is not afraid of you.",
      hint: "Control you do not keep.",
      echo: echo(
        "ember-give",
        "Gave the Moment",
        "You gave the heated moment to someone who was not afraid of you.",
      ),
      flags: { emberUse: "give" },
      bonds: [{ id: "mar", delta: { trust: 1 } }],
      next: "eclipse",
    },
    {
      id: "ember-unnamed",
      label: "Leave the heat unnamed.",
      hint: "You saw The Angry. You do not have to wear The Emberveined.",
      echo: echo("ember-unnamed", "Heat Unnamed", "You looked at the word Angry and refused the prettier name."),
      flags: { emberUse: "unnamed" },
      next: "eclipse",
    },
  ],
};

function vowClose(state: StoryState): string {
  if (state.flags.vow === "feather") {
    return "The feather is warm, and then it is only light on your fingers. The mirror gives up the picture it was hoarding: two men, black and ivory, a kiss the glass has been breaking around for longer than the night. Elian exhales as if you had returned something of his. Kishon does not turn. The truth is in your hand now. He can wait to be seen until you decide the cost was worth the face.";
  }
  if (state.flags.vow === "name") {
    return "You say it. Kishon. The mirror hates the syllable and lets him go anyway. He turns. The rain is on his coat and not on you. For a moment the glass shows what it has been guarding — his mouth, Elian’s, a kiss interrupted by your voice — and then the image breaks into gold, because a name spoken is a stronger lock than a secret kept. “You called me,” he says. He sounds ruined, and relieved, and unwilling to pretend he did not hear the order of it. Elian’s hand finds yours and does not take the credit.";
  }
  return "You turn away. The mirror keeps the kiss, the feather, the name. It is offended, and it is careful with what you refused, which is its own kind of devotion. Elian does not follow you with a plea. “Safer,” he says, “is still a choice. I will remember that you made it looking at him, not at the floor.” Kishon stays in the glass. Some mercies are only delays. Leyveil is patient about those.";
}

const vow: Passage = {
  id: "vow",
  chapter: "Chapter II",
  title: "What the Glass Kept",
  blocks: (state) => [
    kicker("Chapter II"),
    title("What the Glass Kept"),
    plate(
      "/brand/star-mirror.jpg",
      "An ornate gold mirror in a candlelit stone room, holding a moon and threads of light.",
      "WHAT THE GLASS KEPT",
    ),
    prose(vowClose(state)),
    prose(
      "Veyloryth feels the world open. Distance is a story houses tell. The three of them were listening the first time, and they are listening now.",
    ),
    speaker("seraphine", "Across a door she did not lock"),
    prose(
      state.flags.vow === "name"
        ? "“You spoke a name that was not mine,” she says, and the roses hear it. “Kishon. I will not pretend the syllable did not find me. Bring it home, or do not. I will know which.”"
        : state.flags.vow === "feather"
          ? "“You reached,” she says. “In a world that is not my wing. I felt the feather as if it had been cut from something I lock from my side. I am not angry. I am keeping the shape of the reach.”"
          : "“You turned from a mirror,” she says, almost proud. “I taught you nothing so useful by accident. Do not thank me. I am afraid the shadow fits you.”",
    ),
    speaker("cassian", "A margin, written in another world"),
    prose(
      state.flags.vow === "name"
        ? "“Kishon,” he says, as if testing the ink. “A name spoken is how a private thing becomes law. I wrote it down. I have not decided whether I should have. That indecision is yours as much as mine.”"
        : state.flags.vow === "feather"
          ? "“You took the truth out of the glass. Good. Truths left in mirrors become religions. I have numbered this one beside the page. Come tell me if the feather burned.”"
          : "“You left it in shadow.” He sounds tired, and kin to you. “I know that door. It is how a drawer stays shut for a year. I will not scold you for a cowardice I invented.”",
    ),
    speaker("mar", "The report he will not write"),
    prose(
      state.flags.vow === "name"
        ? "“You said him out loud.” The laugh does not arrive. “I will not sell that. The not-selling is going to ruin my rate, and I want you to remember that I chose the ruin where you could hear it.”"
        : state.flags.vow === "feather"
          ? "“You reached in front of a mirror for a thing that could ruin a man. Impressive. Unsteadying. I am not invoicing either feeling. Don’t ask me to. I’ll do it, and then I’ll hate the handwriting.”"
          : "“You turned away. Taste, the court would call it.” His voice drops. “I wanted to see the face you spared yourself. Unfortunate. Memorable. Mine to keep, since you wouldn’t.”",
    ),
    plate(
      "/brand/rose-key.jpg",
      "A gold key crowned with a rose, hanging in the dark.",
      "THE KEY THAT FELL",
    ),
    prose(
      "The key does not stay in your hand. It falls the way it fell out of the door you cut, and this time it lands on a book the arches did not bother to name. The year has been torn out of every page. What remains is a woman’s hand, and the heat where a name used to be.",
    ),
    letter("Welcome home, Veylorythian. Your story awaits. The worlds remember who opened them."),
  ],
  choices: () => [
    {
      id: "open-diary",
      label: "Open the diary the key fell on.",
      hint: "The year is torn out. Dates are doors.",
      echo: echo("torn-year", "The Torn Year", "You opened a diary that refused to tell you when."),
      next: "chronicle",
    },
  ],
};

const chronicle: Passage = {
  id: "chronicle",
  chapter: "Chapter III",
  title: "Demons & Saints",
  blocks: () => [
    kicker("Chapter III · Demons & Saints"),
    title("Chronicles of the Cursed Ones"),
    plate(
      "/brand/page.jpg",
      "A gilt frame around a black page, with a rose key at the top and fallen petals.",
      "THE YEAR TORN OUT",
      "center",
      "contain",
    ),
    prose(
      "The book opens on a name written as if the writer expected to be argued with. Juliet Midnight Rose. Half human, half demon. The pages call that a Darkling: a person the world would rather file under rumor, who has decided to be the rumor’s investigator instead.",
    ),
    prose(
      "She hunts what ordinary people must not be asked to believe. Demons. Witches. Places that eat a name and call the eating weather. Her magic costs. Her mind, used as a key, costs more. She does the work so her children can keep a morning that does not know the word for what hunted their mother. Bella is pressed into the paper hard enough to cut. Rose is written beside a road this entry has not reached.",
    ),
    prose(
      "The diary loves more than once and will not rank the loves. Richard. Jonathan. Husbands, wives, the nights that were chosen. None of them is a draft of the others. Where a third name should be, the ink is scratched until the paper is warm. Not Richard. Not Jonathan. Separation wounds the writer. Reunion burns. You are not told who. The curse that did this is not this case, and the diary is offended that you looked for the answer here.",
    ),
    hush("Years are omitted on purpose. Dates are doors. A missing page is how a mystery stays alive."),
    hush("The page is yours, though marked and weathered. You do not have to prove the healing. It will meet you where you are."),
    prose(
      "The page that offers itself is dated 11/12, and then a year that has been made into a lock: XX1X. Off the Gulf Coast, hundreds gone. The theories have found a shore. They are calling it an island.",
    ),
  ],
  choices: () => [
    {
      id: "read-island",
      label: "Read the island that was not an island.",
      hint: "Understanding a monster changes the judgment. It does not cancel it.",
      echo: echo("island-page", "11/12", "You turned to the entry the diary had left in plain sight."),
      next: "gulf",
    },
  ],
};

const gulf: Passage = {
  id: "gulf",
  chapter: "Chapter III",
  title: "The Island That Wasn’t an Island",
  blocks: () => [
    kicker("Diary · 11/12 / XX1X"),
    title("The Island That Wasn’t an Island"),
    { kind: "speaker", name: "Juliet Midnight Rose", aside: "A hand that expects to be reread by someone who loves her" },
    prose(
      "“Hundreds of people have vanished off the Gulf, and the theories have found a shore to stand on. They call it an island. I have watched the footage until the trees started watching back. Paradise, when it performs, is hungry.”",
    ),
    prose(
      "She packs as an investigator, not a pilgrim. Enough mind to speak with what should be silent. Enough spellcraft to be sorry afterward. The limit she will not spend is the children. Rose is ahead of her, with Richard. Bella is a reason written in the margin, not a passenger on this page. The diary leaves blank the manner of her leaving.",
    ),
    prose(
      "Home is not a safe place. It is still the place that should know she is going toward a lie with roots. Or she can be in the water before the curious hire boats. Or she can ask the Gulf what it is hiding, and pay for the answer with a mind that will not come back unused.",
    ),
  ],
  choices: () => [
    {
      id: "note",
      label: "Leave Richard the truth, then go.",
      hint: "Rose should not learn this from a theory with a view count.",
      echo: echo("richard-note", "The Note", "You had her tell Richard the truth before the Gulf could lie for her."),
      flags: { approach: "note" },
      bonds: [{ id: "seraphine", delta: { loyalty: 1, trust: 1 } }],
      next: "paradise",
    },
    {
      id: "speed",
      label: "Go before the theories become a pilgrimage.",
      hint: "Every hour the shore drinks, it learns a new guest.",
      echo: echo("gulf-speed", "Before the Pilgrimage", "You sent her to the Gulf before she warned the house."),
      flags: { approach: "speed" },
      bonds: [{ id: "mar", delta: { fear: 1, desire: 1 } }],
      next: "paradise",
    },
    {
      id: "water",
      label: "Ask the water what it is hiding.",
      hint: "A memory read by force is evidence. It is also a wound.",
      echo: echo("ask-water", "Asked the Water", "You had her open her mind to the Gulf before she trusted her feet."),
      flags: { approach: "water" },
      bonds: [{ id: "cassian", delta: { trust: 1, fear: 1 } }],
      next: "paradise",
    },
  ],
};

function paradiseOpen(state: StoryState): string {
  if (state.flags.approach === "note") {
    return "Richard has the truth in his hand before the coast does. It does not make the water kinder. It makes the lie she might have told him impossible, which is a kind of armor, and a kind of debt.";
  }
  if (state.flags.approach === "water") {
    return "The Gulf answers before the sand does, and the answer hurts. Something under the green is still a man. The man is tired of being geography. Juliet’s mind comes back with a bruise in it the shape of someone else’s grief.";
  }
  return "She does not write home. By the time the diary admits this, a boat of the curious is an hour behind her, and the shore has already learned their names from the way they laugh.";
}

const paradise: Passage = {
  id: "paradise",
  chapter: "Chapter III",
  title: "Paradise, Performing",
  blocks: (state) => [
    kicker("Diary · 11/12 / XX1X"),
    title("Paradise, Performing"),
    prose(paradiseOpen(state)),
    prose(
      "What the footage called an island is a fish that learned the shape of land and could not stop. Trees. Animals. A shore that smells like forgiveness. Under the roots the guests are not gone. They are conscious corpses, kept awake so the beast can go on being a place.",
    ),
    prose(
      "Juliet sets her mind against theirs. It costs, the way a lock costs the hand that forces it. A dead man who is not permitted to be dead tells her the rest, because understanding is the only kindness left that does not feed the spell.",
    ),
    prose(
      "Timothy. A Dustform, and a genius, fleeing a marriage he did not survive wanting. His lover was with him. Emily Williams came aboard the ship where they thought they had escaped her, burned the vessel, and died in the burning. The lover spent the last of the escape on Timothy and did not come with it. Alone, grieving, stranded, Timothy worked a survival spell from memory onto a fish. The spell failed into paradise. Anyone who stays is emptied, then kept, so the island can remain beautiful.",
    ),
    hush("Understanding a monster changes the judgment. It does not owe the monster mercy."),
    prose(
      "His remains are in the roots. The key the dead give her is simple and cruel: take him to the ocean where his love perished. Let the water have him. The land, if it is honest, will remember it was a fish.",
    ),
  ],
  choices: () => [
    {
      id: "ocean",
      label: "Carry him to the water where his love died.",
      hint: "The key is grief. Use it anyway.",
      echo: echo("ocean-key", "Where His Love Died", "You carried Timothy to the water and let the island stop being a place."),
      flags: { tide: "ocean" },
      bonds: [
        { id: "seraphine", delta: { loyalty: 1 } },
        { id: "cassian", delta: { trust: 1 } },
      ],
      next: "trench",
    },
    {
      id: "sink",
      label: "Sink it. Do not negotiate.",
      hint: "A paradise that eats people does not get a funeral.",
      echo: echo("sink-island", "No Funeral", "You sank the false paradise without giving its grief the last word."),
      flags: { tide: "sink" },
      bonds: [
        { id: "mar", delta: { fear: 1, loyalty: 1 } },
        { id: "cassian", delta: { fear: 1 } },
      ],
      next: "trench",
    },
    {
      id: "free",
      label: "Free the guests. Leave him in the roots.",
      hint: "A monster that grieves is still a monster.",
      echo: echo("guests-only", "The Guests First", "You freed the people the island was keeping, and left its maker where the spell had planted him."),
      flags: { tide: "free" },
      bonds: [
        { id: "seraphine", delta: { fear: 1 } },
        { id: "mar", delta: { loyalty: 1 } },
      ],
      next: "trench",
    },
  ],
};

function insideTheFish(state: StoryState): string {
  if (state.flags.tide === "ocean") {
    return "She digs him free of the roots. He is not heavy. Grief that has become geography rarely is. She puts him in the water with a stone, on the stretch of sea that took his lover and finally took Emily’s fire. The island weakens like a lie that has been named. Then it swallows her anyway. A spell this old does not die politely.";
  }
  if (state.flags.tide === "sink") {
    return "She does not carry him. She cuts the roots and drives the false shore toward depth, and the dead resent her for refusing their key even as they thank her for the speed. The island swallows her out of spite. Inside, she speaks the freeing spell without the grief they recommended. It works. It costs more, because she invented a lock instead of using the one that was offered.";
  }
  return "She will not drown him. The guests are the debt. The maker can stay a place. The diary does not flatter the sentence. The souls do not come loose from the outside, so she has to be swallowed to speak them free, and without his drowning the beast is stronger. The acid learns her name before she learns its.";
}

const trench: Passage = {
  id: "trench",
  chapter: "Chapter III",
  title: "Inside the Fish",
  blocks: (state) => [
    kicker("Diary · 11/12 / XX1X"),
    title("Inside the Fish"),
    prose(insideTheFish(state)),
    prose(
      "From the inside, depleted, ugly, and correct, she frees them. The conscious dead go out like lamps that were never asked to be lanterns. What is left of the island sinks, and keeps sinking, toward a trench deep enough to be a mercy or a prison. The diary will not say which. Juliet climbs into a boat that feels like a rumor of a boat and points it toward Richard, and toward Rose.",
    ),
    { kind: "speaker", name: "Lily", aside: "A love Juliet returned once, and will not counterfeit" },
    prose(
      "On the way, Lily finds her. Juliet once pulled her out of a trade that sold people to demons as if people were weather. There was one night, chosen, already over. Lily has kept it. Juliet has not, and will not pretend the night was a future. She wants Lily free: a love that can be returned, a family that is not a rescue.",
    ),
    prose(
      "The diary leaves the saying of it to you. A plain no. A kindness that does not flirt. Or a delay, which is a lie with better manners.",
    ),
  ],
  choices: () => [
    {
      id: "lily-truth",
      label: "Tell her the love is not returned.",
      hint: "Let her run. Clean hurt is still hurt.",
      echo: echo("lily-truth", "Not Returned", "You had Juliet say she does not love Lily, and Lily ran."),
      flags: { lily: "truth" },
      bonds: [
        { id: "seraphine", delta: { loyalty: 1 } },
        { id: "cassian", delta: { trust: 1 } },
      ],
      next: "margin",
    },
    {
      id: "lily-kind",
      label: "Send her toward a life that can answer.",
      hint: "You are free. I am not your home.",
      echo: echo("lily-kind", "Not a Rescue", "You had Juliet send Lily toward a love that could love her back."),
      flags: { lily: "kind" },
      bonds: [
        { id: "seraphine", delta: { loyalty: 1, desire: 1 } },
        { id: "mar", delta: { loyalty: 1 } },
      ],
      next: "margin",
    },
    {
      id: "lily-hope",
      label: "Let her leave with a maybe.",
      hint: "Not now. The diary will know you flinched.",
      echo: echo("lily-hope", "A Delayed No", "You let Lily hope. The diary has marked it as a lie."),
      flags: { lily: "hope" },
      bonds: [
        { id: "cassian", delta: { fear: 1 } },
        { id: "mar", delta: { desire: 1, fear: 1 } },
      ],
      next: "margin",
    },
  ],
};

function lilyClose(state: StoryState): string {
  if (state.flags.lily === "truth") {
    return "Juliet says it without a costume. She does not love her. The night was real and it is over, and a rescue is not a marriage. Lily runs. The hurt is clean, which is not the same as kind. Juliet does not follow. She is too emptied by the fish, and she will not spend the last of herself on a lie that would feel like gentleness.";
  }
  if (state.flags.lily === "kind") {
    return "“You are free,” Juliet says. “I am not your home. Let someone be.” She does not touch her. She does not offer the night again, even as comfort. Lily stays one breath longer than pride, then goes toward a life the diary has not written, which is the point. Juliet watches the road until it is only road.";
  }
  return "Juliet says not now. The words are polite and false, and both women hear the falsehood, and only one of them is hurt by hoping anyway. Lily leaves with a door still painted on the air. Juliet hates the handwriting before the ink is dry. The diary underlines the sentence and will not let you call it mercy.";
}

function marginSeraphine(state: StoryState): string {
  if (state.flags.tide === "ocean") {
    return "“You made her carry him,” she says. “Grief as a key. I have used worse, and I have hated myself in better rooms. Do not tell me it was only a story. I felt the stone.”";
  }
  if (state.flags.tide === "sink") {
    return "“No funeral,” she says, almost proud, and then not. “I lock doors. You sank one. Bring me the part you are not saying about the woman you sent away after.”";
  }
  return "“You left the hunger planted.” The roses go quiet, which is how she is afraid. “The guests are free. The shore still knows their names. I would have wanted the guests. I am angry with you for being me.”";
}

function marginCassian(state: StoryState): string {
  if (state.flags.lily === "hope") {
    return "“A maybe,” he says. “In the margin of a woman who investigates lies for a living. I have written that kind of sentence. It keeps a drawer shut. I thought you had watched me regret it.”";
  }
  if (state.flags.tide === "sink") {
    return "“You refused the key the dead offered and built another. It worked. It is in the file beside my page, the one I signed and hid. Come tell me what the acid asked you to pay. I will not pretend I don’t want the number.”";
  }
  return "“Timothy’s spell failed into a place. I know that error. A private thing, left alone, becomes law. You judged it. I have numbered the judgment. I have not decided if I am allowed to admire it.”";
}

function marginMar(state: StoryState): string {
  if (state.flags.lily === "truth") {
    return "“She would not sell the woman a feeling.” No laugh. “I heard it from a world away and it sounded like me on a night I am trying to survive. Don’t make a speech. I’ll ruin it by pricing the silence.”";
  }
  if (state.flags.tide === "free") {
    return "“You saved the guests and left the pretty monster its job. Taste, someone will call it. I wanted them unnamed by the island more than I wanted a moral. You managed half. I’ll remember which half.”";
  }
  return "“An island that keeps people as scenery.” His voice drops. “I have delivered people into rooms that did the same quietly. You put this one in a trench. I am not invoicing the relief. Remember that I didn’t.”";
}

const margin: Passage = {
  id: "margin",
  chapter: "Chapter III",
  title: "The Margin",
  blocks: (state) => [
    kicker("Chapter III · Demons & Saints"),
    title("The Margin"),
    prose(lilyClose(state)),
    prose(
      "The diary writes the judgment in Juliet’s hand, then in a second hand that is yours. It does not thank you. This date now opens onto what you chose. The scratched name warms the page and does not become readable. Whoever he is, he is not the island. The curse that binds them is not a puzzle this entry will solve.",
    ),
    prose(
      "Farther down, in a tighter hand, a locked room: Satanos. Not a species. A cult, with ranks, doctrine, and a rival inside it who wants Juliet and hates that she will not be had. The diary names the organization the way a woman names a door she still has to live beside. Then it stops. The apocalypse they are afraid of is not today’s weather. Today was a fish, a grief, and a woman who spent herself so other people could stop being scenery.",
    ),
    prose("Veyloryth feels the page turn. The three of them were not in the Gulf. They heard you author it."),
    speaker("seraphine", "Across a diary she did not lock"),
    prose(marginSeraphine(state)),
    speaker("cassian", "A case file in another century"),
    prose(marginCassian(state)),
    speaker("mar", "The report, still unwritten"),
    prose(marginMar(state)),
    letter("Dates are doors. This one remembers who judged it."),
  ],
  choices: () => [],
};

const PASSAGES: Record<string, Passage> = {
  door,
  greeting,
  whisper,
  second,
  bargain,
  night,
  dawn,
  threshold,
  archive,
  entry,
  "entry-hand": entryHand,
  "entry-after": entryAfter,
  "entry-revise": entryRevise,
  leyveil,
  eclipse,
  ember,
  vow,
  chronicle,
  gulf,
  paradise,
  trench,
  margin,
};

export function getPassage(id: string): Passage {
  return PASSAGES[id] ?? door;
}

export function present(save: { passageId: string; flags: Flags; bonds: StoryState["bonds"]; echoes: StoryState["echoes"]; met: CharacterId[] }) {
  const passage = getPassage(save.passageId);
  const state: StoryState = {
    flags: save.flags,
    bonds: save.bonds,
    echoes: save.echoes,
    met: save.met,
  };
  return {
    passage,
    blocks: passage.blocks(state),
    choices: passage.choices(state),
  };
}
