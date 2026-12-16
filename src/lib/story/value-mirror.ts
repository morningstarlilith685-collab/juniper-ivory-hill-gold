export type ValueArchetype = {
  id: number;
  name: string;
  value: string;
  protective: string;
  shadow: string;
  reflection: string;
  gift: string;
  hunger: string;
  contradiction: string;
  shadowLine: string;
  invitation: string;
  route: string;
  trial: string;
  protectiveChoice: string;
  shadowChoice: string;
};

export type ValueQuestion = {
  title: string;
  prompt: string;
  options: { archetype: number; text: string }[];
};

export type ValueLeaning = "protective" | "shadow";

export type ValueRoute = {
  name: string;
  value: string;
  leaning: ValueLeaning;
  reflection: string;
  trialAnswer: string;
  faction: string;
};

export const VALUE_ARCHETYPES: ValueArchetype[] = [
  {
    id: 0,
    name: "Oathscarred",
    value: "Justice",
    protective: "The Last Vow",
    shadow: "The Red Reckoning",
    reflection: "A promise is not a chain. Choose what justice must protect.",
    gift: "You can tell a broken promise from an ordinary disappointment.",
    hunger: "You want the harm named, and you want a hand on what happens next.",
    contradiction: "You trust justice, and you keep checking the wound after the account is already clear.",
    shadowLine: "A witness can become a sentence. Justice held too long starts choosing who is allowed to heal.",
    invitation: "The strongest path is not punishing every break. It is knowing which promise still deserves a witness.",
    route: "A door marked by a broken oath opens. A witness asks you to decide what should happen next.",
    trial: "What should become of someone who breaks a sacred promise?",
    protectiveChoice: "Protect those affected and demand repair.",
    shadowChoice: "Seek punishment even if repair is possible.",
  },
  {
    id: 1,
    name: "Hushborn",
    value: "Voice",
    protective: "The Unsealed",
    shadow: "The Throatkeepers",
    reflection: "Your voice can make room for others, or become the only voice allowed.",
    gift: "You hear the sentence people had decided not to finish.",
    hunger: "You want a voice that arrives without being dragged out of anyone.",
    contradiction: "You make room for other people’s words more easily than you spend your own.",
    shadowLine: "The one who is always given the secret can start to believe they are owed every voice.",
    invitation: "Speak one true thing. Then leave the room able to hold someone else’s.",
    route: "The room of forbidden testimony opens. Someone has hidden a message in its walls.",
    trial: "You discover a dangerous secret. What do you do with it?",
    protectiveChoice: "Give those involved a safe way to speak.",
    shadowChoice: "Keep control of who is allowed to tell it.",
  },
  {
    id: 2,
    name: "Emberveined",
    value: "Agency",
    protective: "The Tempered Flame",
    shadow: "The Cinder Court",
    reflection: "Your fire can warm a refuge or consume everything around it.",
    gift: "You can move when a room has agreed to stay still.",
    hunger: "You want your strength to answer to you, not to the nearest fire.",
    contradiction: "You crave discipline, and you are insulted by any calm that was handed to you.",
    shadowLine: "Fire that will not stay beside what it opened is only appetite.",
    invitation: "Use the force that opens a door. Stay long enough to see what the heat did.",
    route: "The forge of embers opens. A guardian offers you a flame that answers your command.",
    trial: "A flame can destroy a barrier, but may consume the room. What do you choose?",
    protectiveChoice: "Use only the force needed to open a safe passage.",
    shadowChoice: "Burn the barrier regardless of what else is lost.",
  },
  {
    id: 3,
    name: "Tomorrowless",
    value: "Purpose",
    protective: "The Dawnmakers",
    shadow: "The Last Dusk",
    reflection: "Even a small dawn can be chosen. Hope need not be a promise.",
    gift: "You can tell a real tomorrow from a speech about one.",
    hunger: "You want a reason small enough to hold and large enough to return to.",
    contradiction: "You distrust hope, and you still look for the seed under the glass.",
    shadowLine: "Ending someone else’s hope so you cannot be disappointed is a kind of theft.",
    invitation: "Offer one achievable dawn. Do not promise the year.",
    route: "The garden of unfinished tomorrows opens. A single seed waits beneath a glass bell.",
    trial: "A village has stopped believing tomorrow can improve. What do you offer?",
    protectiveChoice: "A small achievable reason to try again.",
    shadowChoice: "End their hopes so they cannot be disappointed.",
  },
  {
    id: 4,
    name: "Thorncrowned",
    value: "Dignity",
    protective: "The Briar Kin",
    shadow: "The Scorn Ascendant",
    reflection: "A sanctuary need not reproduce the cruelty outside its gates.",
    gift: "You can feel when a room is trying to make dignity conditional.",
    hunger: "You want respect that does not have to be won by becoming smaller.",
    contradiction: "You refuse contempt, and you know exactly how to use it.",
    shadowLine: "Dignity that only opens inward becomes the same gate that shut you out.",
    invitation: "Build a door that would still let you in if you were not holding the key.",
    route: "The sanctuary of thorns opens. Its keeper asks whom you would invite inside.",
    trial: "A council that once excluded you offers you its throne. What do you do?",
    protectiveChoice: "Change its rules so no one is denied dignity.",
    shadowChoice: "Reserve its privileges for those who once stood with me.",
  },
  {
    id: 5,
    name: "Fracturebound",
    value: "Restoration",
    protective: "The Gentle Forge",
    shadow: "The Flawless Hand",
    reflection: "Restoration can honor what remains, rather than erase what came before.",
    gift: "You can see what is still useful in a thing that has already cracked.",
    hunger: "You want mending that does not pretend the break never happened.",
    contradiction: "You want to be whole, and you distrust any wholeness that erases the story.",
    shadowLine: "A flawless repair can be a way of saying the break, and the person, never counted.",
    invitation: "Mend it so the history shows. Let someone else decide if that is enough.",
    route: "The workshop of fractured things opens. A damaged relic still holds a light.",
    trial: "A damaged masterpiece can be repaired or remade. What do you choose?",
    protectiveChoice: "Keep its history visible while restoring its use.",
    shadowChoice: "Replace every imperfection, even its original character.",
  },
  {
    id: 6,
    name: "Unremembered",
    value: "Remembrance",
    protective: "The Namekeepers",
    shadow: "The Erasure Saints",
    reflection: "Memory can preserve a name without deciding who deserves to exist.",
    gift: "You notice the name a room has started to skip.",
    hunger: "You want proof that a life can be kept without being owned.",
    contradiction: "You want to be remembered, and you refuse to be defined forever by the remembering.",
    shadowLine: "Remembering can become ownership. A name kept in a pocket is not a life still walking.",
    invitation: "Keep one neglected story. Leave the next page unwritten on purpose.",
    route: "The archive of forgotten names opens. One blank page waits for your decision.",
    trial: "An archive has space for one more record. How do you decide?",
    protectiveChoice: "Preserve a neglected story without erasing another.",
    shadowChoice: "Remove the record of someone I believe never deserved remembrance.",
  },
  {
    id: 7,
    name: "Compassless",
    value: "Direction",
    protective: "The Lanternbound",
    shadow: "The Shepherds of Nowhere",
    reflection: "A lantern can illuminate a path without choosing another traveler’s destination.",
    gift: "You can stand at a crossroads without pretending you already know the road.",
    hunger: "You want a direction that is yours, not a shepherd’s.",
    contradiction: "You ask to be shown the way, and you bristle the moment someone chooses it for you.",
    shadowLine: "A lantern that insists on the road has stopped being a light and become a leash.",
    invitation: "Light the roads. Do not walk someone else’s feet.",
    route: "The crossroads opens. Eight roads lead into the dark, and a lantern waits.",
    trial: "A traveler asks you to choose their future for them. What do you do?",
    protectiveChoice: "Show possible roads and let them choose.",
    shadowChoice: "Choose their road and insist they follow it.",
  },
];

export const VALUE_QUESTIONS: ValueQuestion[] = [
  {
    title: "The Gift",
    prompt: "A sealed door offers one gift. You may keep it, or use it for someone else. What draws your hand?",
    options: [
      { archetype: 0, text: "The power to hold a broken promise to account." },
      { archetype: 1, text: "A voice that can reach even those no one hears." },
      { archetype: 2, text: "The strength to act when nobody else will." },
      { archetype: 3, text: "A reason to believe in a future not yet written." },
    ],
  },
  {
    title: "The Forgotten Gallery",
    prompt: "Four paintings wait in a room where nothing has a name. You can restore only one tonight.",
    options: [
      { archetype: 4, text: "A portrait of a person denied a place at the table." },
      { archetype: 5, text: "A shattered painting whose hidden colors still survive." },
      { archetype: 6, text: "A family portrait that everyone has forgotten." },
      { archetype: 7, text: "A map leading a wanderer toward a place of their choosing." },
    ],
  },
  {
    title: "The Empty Throne",
    prompt: "A kingdom has offered you its crown. What is the first change you would make?",
    options: [
      { archetype: 0, text: "Create a fair way to challenge abuses of power." },
      { archetype: 4, text: "Open its gates to people once excluded." },
      { archetype: 1, text: "Let silenced citizens tell their own stories." },
      { archetype: 6, text: "Remember the ordinary people who built it." },
    ],
  },
  {
    title: "The Unlived Life",
    prompt: "A strange book shows four futures you could lose. Which would you fight hardest to keep?",
    options: [
      { archetype: 2, text: "A life in which I can make my own decisions." },
      { archetype: 3, text: "A life with something meaningful still ahead." },
      { archetype: 5, text: "A life where I am free to rebuild after a mistake." },
      { archetype: 7, text: "A life where I discover a direction that feels like mine." },
    ],
  },
  {
    title: "The Broken Promise",
    prompt: "An ally betrays the trust of your fictional character. What matters most before you take another step?",
    options: [
      { archetype: 0, text: "Accountability for the promise they broke." },
      { archetype: 2, text: "Regaining control over my own next move." },
      { archetype: 4, text: "Refusing to accept a loss of dignity." },
      { archetype: 5, text: "Making something worth keeping from what remains." },
    ],
  },
  {
    title: "The Letter",
    prompt: "Someone writes to you after visiting a world you helped create. Which line would mean most?",
    options: [
      { archetype: 1, text: "I finally found the courage to speak." },
      { archetype: 3, text: "I found a reason to look toward tomorrow." },
      { archetype: 6, text: "I finally felt that my existence mattered." },
      { archetype: 7, text: "I found a path I could choose for myself." },
    ],
  },
  {
    title: "The Price",
    prompt: "The Mirror offers you a great reward, but asks you to surrender something important. Which would you protect?",
    options: [
      { archetype: 0, text: "My ability to seek fairness when wronged." },
      { archetype: 3, text: "My ability to imagine a meaningful future." },
      { archetype: 4, text: "My right to respect myself and others." },
      { archetype: 7, text: "My freedom to choose where I go next." },
    ],
  },
  {
    title: "The Last Door",
    prompt: "Four doors are closing. You can hold only one open. What do you choose to preserve?",
    options: [
      { archetype: 1, text: "A place where difficult truths can be spoken." },
      { archetype: 2, text: "A place where people can act without being controlled." },
      { archetype: 5, text: "A place where people can begin again." },
      { archetype: 6, text: "A place where nobody’s story is treated as disposable." },
    ],
  },
];

export function tallyValues(answers: number[]): number[] {
  const scores = Array.from({ length: VALUE_ARCHETYPES.length }, () => 0);
  for (const id of answers) {
    if (scores[id] !== undefined) scores[id] += 1;
  }
  return scores;
}

export function leadingIds(scores: number[]): number[] {
  const max = Math.max(...scores);
  return scores.flatMap((score, id) => (score === max ? [id] : []));
}

export function archetypeById(id: number): ValueArchetype {
  const found = VALUE_ARCHETYPES.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown archetype ${id}`);
  return found;
}

export function routeOf(face: ValueArchetype, leaning: ValueLeaning): ValueRoute {
  return {
    name: face.name,
    value: face.value,
    leaning,
    reflection: face.reflection,
    trialAnswer: leaning === "protective" ? face.protectiveChoice : face.shadowChoice,
    faction: leaning === "protective" ? face.protective : face.shadow,
  };
}

export function downloadValueRoute(route: ValueRoute) {
  const payload = {
    chosenPath: route.leaning,
    name: route.name,
    value: route.value,
    faction: route.faction,
    reflection: route.reflection,
    trialAnswer: route.trialAnswer,
    note: "Fictional choice path. Individual answers are not included. Faction names are proposed.",
    timestamp: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "veyloryth-eight-doors.json";
  link.click();
  URL.revokeObjectURL(url);
}
