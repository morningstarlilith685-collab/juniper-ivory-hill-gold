export type RiteKey =
  | "betrayed"
  | "silent"
  | "angry"
  | "dreamless"
  | "hated"
  | "broken"
  | "forgotten"
  | "lost";

export type RiteFace = {
  key: RiteKey;
  original: string;
  neutral: string;
  fantasy: string;
  promise: string;
  oracle: string;
};

export const RITE: Record<RiteKey, RiteFace> = {
  betrayed: {
    key: "betrayed",
    original: "The Betrayed",
    neutral: "Path of Accountability",
    fantasy: "The Oathscarred",
    promise: "Justice and trustworthy alliances",
    oracle: "A promise is not a chain. You may decide what justice looks like.",
  },
  silent: {
    key: "silent",
    original: "The Silent",
    neutral: "Path of Expression",
    fantasy: "The Hushborn",
    promise: "A voice that changes the outcome",
    oracle: "Your words can change this story, if you wish to share them.",
  },
  angry: {
    key: "angry",
    original: "The Angry",
    neutral: "Path of Discipline",
    fantasy: "The Emberveined",
    promise: "Strength, discipline, and meaningful control",
    oracle: "The next move belongs to you.",
  },
  dreamless: {
    key: "dreamless",
    original: "The Dreamless",
    neutral: "Path of Possibility",
    fantasy: "The Tomorrowless",
    promise: "Discovery, inspiration, and renewed possibility",
    oracle: "There is more than one future here. You may explore them.",
  },
  hated: {
    key: "hated",
    original: "The Hated",
    neutral: "Path of Regard",
    fantasy: "The Thorncrowned",
    promise: "Respect and acceptance without conditions",
    oracle: "You do not need to earn basic respect in this house.",
  },
  broken: {
    key: "broken",
    original: "The Broken",
    neutral: "Path of Repair",
    fantasy: "The Fracturebound",
    promise: "Rebuilding, patience, and second beginnings",
    oracle: "You may begin again, or simply rest here.",
  },
  forgotten: {
    key: "forgotten",
    original: "The Forgotten",
    neutral: "Path of Record",
    fantasy: "The Unremembered",
    promise: "Recognition and meaningful contributions",
    oracle: "Your contribution has a place here, if you want it recorded.",
  },
  lost: {
    key: "lost",
    original: "The Lost",
    neutral: "Path of Direction",
    fantasy: "The Compassless",
    promise: "Exploration and self-chosen paths",
    oracle: "I can show you the roads. The direction is yours.",
  },
};

export const RITE_KEYS = Object.keys(RITE) as RiteKey[];

export type RiteQuestion = {
  text: string;
  options: { text: string; key: RiteKey }[];
};

export const RITE_QUESTIONS: RiteQuestion[] = [
  {
    text: "A sealed vault opens for one night. You may take only one object. Which do you examine first?",
    options: [
      { text: "A ledger of promises written in disappearing ink.", key: "betrayed" },
      { text: "A quill that writes in any language.", key: "silent" },
      { text: "A gauntlet that moves heavy stone.", key: "angry" },
      { text: "A seed that blooms in winter.", key: "dreamless" },
    ],
  },
  {
    text: "A theatre has been silent for a century. You have one evening to bring it to life. What do you do?",
    options: [
      { text: "Invite the audience to tell their own stories.", key: "forgotten" },
      { text: "Stage a play nobody has imagined before.", key: "dreamless" },
      { text: "Open the doors to everyone without question.", key: "hated" },
      { text: "Dedicate the performance to the unseen stagehands.", key: "forgotten" },
    ],
  },
  {
    text: "Four doors open onto equally safe adventures. Which do you enter?",
    options: [
      { text: "A training arena with tools to master.", key: "angry" },
      { text: "A laboratory where a new invention awaits.", key: "dreamless" },
      { text: "A masked ball that welcomes every kind of guest.", key: "hated" },
      { text: "A hall where past adventurers' deeds are remembered.", key: "forgotten" },
    ],
  },
  {
    text: "You find a letter addressed to you that was never sent. What do you do with it?",
    options: [
      { text: "Open it and decide whether the writer kept their word.", key: "betrayed" },
      { text: "Leave it sealed. Some things are better unspoken.", key: "silent" },
      { text: "Burn it so no one else can use it against anyone.", key: "angry" },
      { text: "Rewrite the ending and send it back.", key: "broken" },
    ],
  },
  {
    text: "A garden has gone to thorns. The owner asks for help. You...",
    options: [
      { text: "Clear a single path so something can still grow.", key: "broken" },
      { text: "Ask what the garden used to be before deciding.", key: "lost" },
      { text: "Plant something new that does not care about the old soil.", key: "dreamless" },
      { text: "Refuse to enter until the owner treats the land with care.", key: "hated" },
    ],
  },
  {
    text: "In a crowded room, someone speaks over you. You...",
    options: [
      { text: "Wait, then speak so the room must stop to hear.", key: "silent" },
      { text: "Continue as if they had not interrupted.", key: "angry" },
      { text: "Leave the room. Your presence was not required.", key: "hated" },
      { text: "Find the person who was also ignored and stand with them.", key: "forgotten" },
    ],
  },
  {
    text: "You are given a map with one road missing. What do you do?",
    options: [
      { text: "Walk until you find where the road should have been.", key: "lost" },
      { text: "Draw the missing road yourself.", key: "angry" },
      { text: "Ask the people who live there what they call that path.", key: "forgotten" },
      { text: "Travel without the map at all.", key: "lost" },
    ],
  },
  {
    text: "A promise was broken, but the breaker is now in need. You...",
    options: [
      { text: "Help them, then name what was owed.", key: "betrayed" },
      { text: "Help them without speaking of the past.", key: "silent" },
      { text: "Offer help only if they accept the consequences.", key: "angry" },
      { text: "Decide the old promise no longer binds either of you.", key: "broken" },
    ],
  },
  {
    text: "You discover a room full of unfinished stories. You...",
    options: [
      { text: "Choose one and finish it as you wish.", key: "dreamless" },
      { text: "Leave a note so the original writer can return.", key: "forgotten" },
      { text: "Begin a new story on the blankest page.", key: "lost" },
      { text: "Repair the binding of the oldest book.", key: "broken" },
    ],
  },
  {
    text: "Someone calls you by a name you no longer use. You...",
    options: [
      { text: "Correct them, once, clearly.", key: "silent" },
      { text: "Answer to it if it costs nothing.", key: "hated" },
      { text: "Ask why they still use it.", key: "betrayed" },
      { text: "Give them a new name to use instead.", key: "dreamless" },
    ],
  },
  {
    text: "A storm has washed away the only bridge. The others wait for someone to decide. You...",
    options: [
      { text: "Begin building with what remains.", key: "angry" },
      { text: "Look for another way around.", key: "lost" },
      { text: "Ask who has crossed before and how.", key: "forgotten" },
      { text: "Suggest everyone rest until the water falls.", key: "broken" },
    ],
  },
  {
    text: "You are offered a crown that remembers every ruler who wore it. You...",
    options: [
      { text: "Wear it only long enough to settle one injustice.", key: "betrayed" },
      { text: "Refuse it. Power should not need a face.", key: "silent" },
      { text: "Ask what the crown cost the last person who held it.", key: "hated" },
      { text: "Place it on the ground and see who picks it up.", key: "lost" },
    ],
  },
  {
    text: "A child asks you what you are. You answer...",
    options: [
      { text: "With the truest name you have.", key: "silent" },
      { text: "With a story instead of a title.", key: "dreamless" },
      { text: "That you are still deciding.", key: "lost" },
      { text: "That names matter less than what you do next.", key: "angry" },
    ],
  },
  {
    text: "You find your own reflection speaking first. It says...",
    options: [
      { text: "“You kept the promises they broke.”", key: "betrayed" },
      { text: "“You have not yet said what you need to say.”", key: "silent" },
      { text: "“You are allowed to want more than survival.”", key: "broken" },
      { text: "“No one here will pretend you do not exist.”", key: "forgotten" },
    ],
  },
  {
    text: "At the end of a long road, three gifts are offered. You take...",
    options: [
      { text: "The key to a door that has never been opened.", key: "dreamless" },
      { text: "The names of those who walked this road before you.", key: "forgotten" },
      { text: "A quiet place where nothing is asked of you.", key: "hated" },
      { text: "The chance to turn around and choose again.", key: "broken" },
    ],
  },
  {
    text: "The mirror asks one final question: what do you want the story to remember about you?",
    options: [
      { text: "That I kept my word when it cost me.", key: "betrayed" },
      { text: "That I spoke when silence would have been easier.", key: "silent" },
      { text: "That I protected what mattered.", key: "angry" },
      { text: "That I found my own way.", key: "lost" },
    ],
  },
];

export type RiteWeight = "harder" | "light" | "open";

export type RiteRoute = {
  chosenPath: RiteKey;
  fantasyName: string;
  neutralName: string;
  originalName: string;
  promise: string;
  weight: RiteWeight;
};

export function scoreRite(picks: number[]): { faces: RiteFace[]; tied: boolean } {
  const scores = Object.fromEntries(RITE_KEYS.map((key) => [key, 0])) as Record<RiteKey, number>;
  picks.forEach((pick, index) => {
    const key = RITE_QUESTIONS[index]?.options[pick]?.key;
    if (key) scores[key] += 1;
  });
  let max = 0;
  let winners: RiteKey[] = [];
  for (const key of RITE_KEYS) {
    if (scores[key] > max) {
      max = scores[key];
      winners = [key];
    } else if (scores[key] === max && scores[key] > 0) {
      winners.push(key);
    }
  }
  if (winners.length === 0) winners = ["lost"];
  return { faces: winners.map((key) => RITE[key]), tied: winners.length > 1 };
}

export function routeOf(face: RiteFace, weight: RiteWeight = "open"): RiteRoute {
  return {
    chosenPath: face.key,
    fantasyName: face.fantasy,
    neutralName: face.neutral,
    originalName: face.original,
    promise: face.promise,
    weight,
  };
}

export function downloadRoute(route: RiteRoute) {
  const payload = { ...route, timestamp: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "veyloryth-mirror-choice.json";
  link.click();
  URL.revokeObjectURL(url);
}
