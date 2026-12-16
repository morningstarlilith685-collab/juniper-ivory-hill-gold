export type CharacterId = "seraphine" | "cassian" | "mar";

export type Stat = "trust" | "desire" | "loyalty" | "fear";

export type Bonds = Record<CharacterId, Record<Stat, number>>;

export type Echo = {
  id: string;
  title: string;
  line: string;
};

export type Arrival = "received" | "uninvited" | "named";
export type Reply = "truth" | "lie" | "question";
export type Memory = "seeker" | "warded" | "asked";
export type Stance = "toward" | "stay" | "both";
export type DoorId = "garden" | "beast";
export type Pact = "vale" | "archive" | "court" | "unbound";
export type ArchiveLook = "cathedral" | "city" | "sanctum";
export type Vow = "feather" | "shadow" | "name";
export type IslandApproach = "note" | "speed" | "water";
export type Tide = "ocean" | "sink" | "free";
export type LilyChoice = "truth" | "kind" | "hope";
export type EntryWish = "remember" | "unfinished" | "us";
export type EntryAct = "spoke" | "blank" | "beside";
export type EntryRevise = "gave-back" | "remembered-late" | "rewrote-beside";
export type EmberUse = "hold" | "spend" | "give" | "unnamed";

export type Flags = {
  arrival?: Arrival;
  reply?: Reply;
  memory?: Memory;
  stance?: Stance;
  second?: CharacterId;
  pact?: Pact;
  night?: string;
  door?: DoorId;
  look?: ArchiveLook;
  vow?: Vow;
  approach?: IslandApproach;
  tide?: Tide;
  lily?: LilyChoice;
  entryWish?: EntryWish;
  entryAct?: EntryAct;
  entryRevise?: EntryRevise;
  emberUse?: EmberUse;
  pathFantasy?: string;
  pathPromise?: string;
};

export type StoryState = {
  flags: Flags;
  bonds: Bonds;
  echoes: Echo[];
  met: CharacterId[];
};

export type Block =
  | { kind: "kicker"; text: string }
  | { kind: "title"; text: string }
  | { kind: "speaker"; name: string; aside?: string }
  | { kind: "prose"; text: string }
  | { kind: "whisper"; text: string }
  | { kind: "letter"; text: string }
  | { kind: "plate"; src: string; alt: string; caption?: string; focus?: "top" | "center" | "right"; fit?: "cover" | "contain" }
  | { kind: "film"; src: string; caption?: string };

export type BondDelta = {
  id: CharacterId;
  delta: Partial<Record<Stat, number>>;
};

export type Choice = {
  id: string;
  label: string;
  hint: string;
  echo: Echo;
  flags?: Partial<Flags>;
  bonds?: BondDelta[];
  next: string;
};

export type Passage = {
  id: string;
  chapter: string;
  title: string;
  blocks: (state: StoryState) => Block[];
  choices: (state: StoryState) => Choice[];
};

export type Snapshot = {
  passageId: string;
  flags: Flags;
  bonds: Bonds;
  echoes: Echo[];
  met: CharacterId[];
};

export type Save = Snapshot & {
  history: Snapshot[];
  finished: boolean;
};

export const STATS: Stat[] = ["trust", "desire", "loyalty", "fear"];

export const CAST: Record<
  CharacterId,
  {
    name: string;
    title: string;
    line: string;
    want: string;
    subject: string;
    object: string;
    portrait: string;
  }
> = {
  seraphine: {
    name: "Lady Seraphine Vale",
    title: "Locks the door from her side",
    line: "Warmth, worn like a decision. The city once kept a name she loved and left her only the handwriting.",
    want: "One true secret, kept where no invoice can reach it.",
    subject: "She",
    object: "her",
    portrait: "/cast/a0.webp",
  },
  cassian: {
    name: "Cassian Thorne",
    title: "Archivist of what he stole",
    line: "Ink to the wrist. He numbered your past, hid the page, and has not been brave enough to open the drawer.",
    want: "To stop being the only one who knows he signed the margin.",
    subject: "He",
    object: "him",
    portrait: "/cast/a1.webp",
  },
  mar: {
    name: "Marcellus Quinn",
    title: "Sent to deliver you unnamed",
    line: "He laughs first. The knife arrives as a compliment, and the laugh is starting to mean what he was not paid for.",
    want: "One night he can mean, even though the court is paying him not to.",
    subject: "He",
    object: "him",
    portrait: "/cast/a3.webp",
  },
};

export const NIGHT_STEPS = [
  "door",
  "greeting",
  "whisper",
  "second",
  "bargain",
  "night",
  "dawn",
  "threshold",
  "archive",
  "entry",
  "entry-hand",
  "entry-after",
  "entry-revise",
  "leyveil",
  "eclipse",
  "ember",
  "vow",
  "chronicle",
  "gulf",
  "paradise",
  "trench",
  "margin",
] as const;

export function emptyBonds(): Bonds {
  const zero = { trust: 0, desire: 0, loyalty: 0, fear: 0 };
  return {
    seraphine: { ...zero },
    cassian: { ...zero },
    mar: { ...zero },
  };
}

export function freshSave(): Save {
  return {
    passageId: "door",
    flags: {},
    bonds: emptyBonds(),
    echoes: [],
    met: [],
    history: [],
    finished: false,
  };
}

function clamp(n: number): number {
  return Math.max(0, Math.min(10, n));
}

export function shift(
  bonds: Bonds,
  id: CharacterId,
  delta: Partial<Record<Stat, number>>,
): Bonds {
  const current = bonds[id];
  const next = { ...current };
  for (const stat of STATS) {
    if (delta[stat] == null) continue;
    next[stat] = clamp(current[stat] + (delta[stat] ?? 0));
  }
  return { ...bonds, [id]: next };
}

export function primaryOf(arrival: Arrival | undefined): CharacterId | null {
  if (arrival === "received") return "seraphine";
  if (arrival === "uninvited") return "cassian";
  if (arrival === "named") return "mar";
  return null;
}

const THIRD: Record<CharacterId, CharacterId> = {
  seraphine: "mar",
  cassian: "seraphine",
  mar: "cassian",
};

export function secondOf(flags: Flags): CharacterId | null {
  const primary = primaryOf(flags.arrival);
  if (!primary || !flags.memory) return null;
  const preferred: Record<Memory, CharacterId> = {
    seeker: "cassian",
    warded: "seraphine",
    asked: "mar",
  };
  const want = preferred[flags.memory];
  if (want !== primary) return want;
  return THIRD[primary];
}

export function progressOf(id: string): number {
  const index = NIGHT_STEPS.indexOf(id as (typeof NIGHT_STEPS)[number]);
  if (index < 0) return 0;
  return (index + 1) / NIGHT_STEPS.length;
}
