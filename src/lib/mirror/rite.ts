export type FaceKey =
  | "oath"
  | "hush"
  | "ember"
  | "morrow"
  | "thorn"
  | "fracture"
  | "unremembered"
  | "compass";

export type Axis = "tenderness" | "dominance" | "imagination" | "strategy" | "danger" | "protection";

export type Face = {
  key: FaceKey;
  original: string;
  fantasy: string;
  promise: string;
  oracle: string;
  gift: string;
  hunger: string;
  contradiction: string;
  shadow: string;
  invitation: string;
};

export const FACES: Record<FaceKey, Face> = {
  oath: {
    key: "oath",
    original: "The Betrayed",
    fantasy: "The Oathscarred",
    promise: "Justice without demanded revenge",
    oracle: "You keep the promise even when the person who made it does not.",
    gift: "You notice who has been left unprotected.",
    hunger: "You want the vow to mean what it said.",
    contradiction: "You trust loyalty, and you test it again after you already believe it.",
    shadow: "A kept wound can start calling itself a duty.",
    invitation: "Your strongest path is not collecting every broken oath. It is choosing which one you will still honor.",
  },
  hush: {
    key: "hush",
    original: "The Silent",
    fantasy: "The Hushborn",
    promise: "Voice without demanded confession",
    oracle: "You hear what is withheld, and you do not spend it.",
    gift: "You can sit with a person who is not ready to speak.",
    hunger: "You want the quiet to be chosen, not imposed.",
    contradiction: "You protect silence, and sometimes you are the one who will not say the thing.",
    shadow: "Withholding can become a second kind of lie.",
    invitation: "Your strongest path is not never speaking. It is knowing which sentence is yours to keep.",
  },
  ember: {
    key: "ember",
    original: "The Angry",
    fantasy: "The Emberveined",
    promise: "Strength, discipline, and meaningful control",
    oracle: "Heat is not the same thing as a verdict.",
    gift: "You can move when other people are still deciding whether they are allowed to.",
    hunger: "You want the force you carry to land where it was aimed.",
    contradiction: "You trust discipline, and you keep feeding the fire after the work is done.",
    shadow: "Control can become a room no one else is permitted to enter.",
    invitation: "Your strongest path is not putting the fire out. It is choosing what deserves to burn.",
  },
  morrow: {
    key: "morrow",
    original: "The Dreamless",
    fantasy: "The Tomorrowless",
    promise: "A future that is not a costume of the past",
    oracle: "You refuse a tomorrow that has already been written for you.",
    gift: "You can see the life that is missing from the plan.",
    hunger: "You want a day that has not been assigned.",
    contradiction: "You distrust dreams, and you keep making rooms for them.",
    shadow: "Refusing every future can become its own prophecy.",
    invitation: "Your strongest path is not predicting the morning. It is leaving one door unlatched.",
  },
  thorn: {
    key: "thorn",
    original: "The Hated",
    fantasy: "The Thorncrowned",
    promise: "Regard that does not ask you to be harmless",
    oracle: "You have been looked at as a problem. You did not become one to be convenient.",
    gift: "You can stay in the room without sanding yourself down first.",
    hunger: "You want to be chosen without being edited.",
    contradiction: "You refuse their verdict, and you still check the glass for it.",
    shadow: "A crown of thorns can be worn so long it starts to feel like a face.",
    invitation: "Your strongest path is not proving them wrong. It is deciding whose gaze you will answer.",
  },
  fracture: {
    key: "fracture",
    original: "The Broken",
    fantasy: "The Fracturebound",
    promise: "A crack that still conducts",
    oracle: "What split you did not end the current.",
    gift: "You can hold two truths without forcing them to agree.",
    hunger: "You want the break to be useful, not displayed.",
    contradiction: "You trust the mended place, and you press it to see if it gives.",
    shadow: "A fracture tended too carefully can become the whole map.",
    invitation: "Your strongest path is not hiding the line. It is knowing what you will still carry across it.",
  },
  unremembered: {
    key: "unremembered",
    original: "The Forgotten",
    fantasy: "The Unremembered",
    promise: "To be kept without being filed",
    oracle: "You want to be remembered without being defined forever.",
    gift: "You notice who is left out of the telling.",
    hunger: "You want a name that can still change.",
    contradiction: "You fear being erased, and you keep parts of yourself unnamed on purpose.",
    shadow: "Staying unwritten can become a way of never arriving.",
    invitation: "Your strongest path is not a final title. It is a sentence you are willing to let the house keep.",
  },
  compass: {
    key: "compass",
    original: "The Lost",
    fantasy: "The Compassless",
    promise: "Direction without a demanded destination",
    oracle: "You can walk before you know the name of the room.",
    gift: "You find paths that were not on the offered map.",
    hunger: "You want to move without being told you are late.",
    contradiction: "You trust wandering, and you keep a private mark so you can return.",
    shadow: "Being lost can become a permission to never choose.",
    invitation: "Your strongest path is not a compass. It is the next true step.",
  },
};

export const VEILED = {
  fantasy: "The Veiled One",
  original: "Uncategorized",
  promise: "Opposite wants, held without being called a mistake",
  oracle: "Your answers should have produced one result. They didn't.",
  line: "You resist simple categories. You can want opposite things without experiencing them as contradictions.",
  gift: "You can want two true things at once and still act.",
  hunger: "You want a name that does not flatten you.",
  contradiction: "The nearer names were both honest. Neither was sufficient.",
  shadow: "Refusing every category can become a way of refusing to be known.",
  invitation: "Your strongest path is not a secret third personality. It is permission to keep the tension and still choose.",
};

const AXIS: Record<FaceKey, Axis> = {
  oath: "protection",
  hush: "tenderness",
  ember: "dominance",
  morrow: "imagination",
  thorn: "danger",
  fracture: "tenderness",
  unremembered: "strategy",
  compass: "imagination",
};

type Option = { text: string; face: FaceKey };

function opt(face: FaceKey, text: string): Option {
  return { face, text };
}

export const QUESTIONS: { prompt: string; options: [Option, Option, Option, Option] }[] = [
  {
    prompt: "A letter arrives with your name written twice. The second is still wet.",
    options: [
      opt("oath", "I keep the first name and set the second aside until I know who wrote it."),
      opt("hush", "I leave the letter closed. The room does not get to hear me decide."),
      opt("ember", "I answer before the ink dries. Waiting is its own kind of refusal."),
      opt("morrow", "I put it where morning will have to step over it."),
    ],
  },
  {
    prompt: "Someone at the threshold says they were sent to dislike you.",
    options: [
      opt("thorn", "I let them in and do not become smaller for the visit."),
      opt("fracture", "I ask which part they were told to hate, and I keep the rest."),
      opt("unremembered", "I give them no name they can carry back."),
      opt("compass", "I leave by a stair they were not shown."),
    ],
  },
  {
    prompt: "A locked door has your initial scratched under the keyhole.",
    options: [
      opt("hush", "I listen. If the room wanted speech, it would not be locked."),
      opt("ember", "I try the key I already have. Permission can come after."),
      opt("morrow", "I mark it as a door for a day I have not agreed to yet."),
      opt("thorn", "I stay in front of it until the house stops treating me as a problem."),
    ],
  },
  {
    prompt: "Two men are arguing over a promise you overheard. Neither has asked you.",
    options: [
      opt("fracture", "I say the part that is true and the part that is broken, and I do not pick a winner."),
      opt("unremembered", "I keep the promise out of the record. Some sentences should not be filed."),
      opt("compass", "I walk them to a third room and let the argument lose its audience."),
      opt("oath", "I repeat the promise exactly, including the clause they are trying to forget."),
    ],
  },
  {
    prompt: "The candle on the table flares when you sit. No one else looks up.",
    options: [
      opt("ember", "I move the flame closer. I would rather see the faces."),
      opt("morrow", "I let it burn down. Tomorrow is not required to look like tonight."),
      opt("thorn", "I stay seated. Their discomfort is not an instruction."),
      opt("fracture", "I cup it so it does not die, and I do not pretend it was steady."),
    ],
  },
  {
    prompt: "A book on the shelf has no title. The margin has your handwriting.",
    options: [
      opt("unremembered", "I read it and refuse to sign the end."),
      opt("compass", "I follow the margin until it leaves the page."),
      opt("oath", "I find the sentence I once meant, and I decide whether I still mean it."),
      opt("hush", "I close it. Not every private line needs a witness."),
    ],
  },
  {
    prompt: "You are offered a future in exchange for the version of you that still changes.",
    options: [
      opt("morrow", "I decline the future. A costume of certainty is not a life."),
      opt("thorn", "I take nothing that requires me to be easier to love."),
      opt("fracture", "I take the part that mends, and I leave the part that would erase the crack."),
      opt("unremembered", "I take no name they can use after I have gone."),
    ],
  },
  {
    prompt: "The corridor splits. One way is lit. The other has a thread tied to the rail.",
    options: [
      opt("compass", "I take the thread. Maps are for people who already know the house."),
      opt("oath", "I take the lit way, because someone is waiting and I said I would come."),
      opt("hush", "I stop at the split and let the quieter path announce itself."),
      opt("ember", "I choose before fear can dress itself up as caution."),
    ],
  },
  {
    prompt: "A hand is offered across the table. It is warm. It is also a claim.",
    options: [
      opt("oath", "I take it only if the claim can be spoken aloud."),
      opt("hush", "I set my hand beside it, not in it. Near is not the same as owned."),
      opt("ember", "I take it, and I am the one who decides when it ends."),
      opt("morrow", "I leave it for a later hour that has not been bargained."),
    ],
  },
  {
    prompt: "Someone you care for asks you to be less noticeable tonight.",
    options: [
      opt("thorn", "I refuse. Being loved is not a request to disappear."),
      opt("fracture", "I lower my voice and keep the part of me they find difficult."),
      opt("unremembered", "I step out of the story they are telling about me."),
      opt("compass", "I go where the room is not performing, and I wait to see who follows."),
    ],
  },
  {
    prompt: "The mirror shows the face you use in public. The glass behind it is warmer.",
    options: [
      opt("hush", "I do not ask the warmer glass to explain itself."),
      opt("ember", "I speak to the warmer glass first. The public face can wait."),
      opt("morrow", "I turn the mirror so it faces tomorrow, not the room."),
      opt("thorn", "I look until the glass stops flattering the easier version."),
    ],
  },
  {
    prompt: "A secret is placed in your pocket by a person who then pretends it was yours.",
    options: [
      opt("fracture", "I return it in two pieces: what is true, and what they hoped I would carry."),
      opt("unremembered", "I carry it without attaching my name, and I do not spend it."),
      opt("compass", "I take it somewhere the original bargain cannot follow."),
      opt("oath", "I will not keep a promise I did not make. I put it back in their hand."),
    ],
  },
  {
    prompt: "The house asks what you came here to do. It will remember the verb.",
    options: [
      opt("ember", "I came to change the temperature of the room."),
      opt("morrow", "I came to leave a day that was not on the list."),
      opt("thorn", "I came to be seen without being corrected."),
      opt("fracture", "I came to set down what is already split, and not to pretend it is whole."),
    ],
  },
  {
    prompt: "You find a key, a rose, and a blank card. You may take one.",
    options: [
      opt("unremembered", "The blank card. A name can be written later, or not."),
      opt("compass", "None of them. The finding was already a direction."),
      opt("oath", "The key. Someone meant it for a door, and a door is a promise."),
      opt("hush", "The rose. It does not require me to explain why I kept it."),
    ],
  },
  {
    prompt: "A voice behind the door says your oldest want out loud.",
    options: [
      opt("morrow", "I do not answer. Wanting is not a contract with the past."),
      opt("thorn", "I answer with the want they hoped I would be ashamed of."),
      opt("fracture", "I answer with both wants, and I do not apologize for the seam."),
      opt("unremembered", "I answer with a want I have not let anyone file yet."),
    ],
  },
  {
    prompt: "At the end of the corridor, you may leave a mark or leave nothing.",
    options: [
      opt("compass", "I leave a mark only I will recognize, then I go on."),
      opt("oath", "I leave the mark I said I would, even if no one is there to see it."),
      opt("hush", "I leave nothing. Absence can be a courtesy."),
      opt("ember", "I leave a mark that the next person cannot pretend not to see."),
    ],
  },
];

export type Scores = Record<FaceKey, number>;
export type Axes = Record<Axis, number>;

const FACE_KEYS = Object.keys(FACES) as FaceKey[];

export function emptyScores(): Scores {
  return {
    oath: 0,
    hush: 0,
    ember: 0,
    morrow: 0,
    thorn: 0,
    fracture: 0,
    unremembered: 0,
    compass: 0,
  };
}

function emptyAxes(): Axes {
  return { tenderness: 0, dominance: 0, imagination: 0, strategy: 0, danger: 0, protection: 0 };
}

export type Judgment = {
  scores: Scores;
  top: FaceKey;
  second: FaceKey;
  veiled: boolean;
  margin: number;
};

export function judge(picks: number[]): Judgment {
  const scores = emptyScores();
  const axes = emptyAxes();
  const last: Partial<Record<FaceKey, number>> = {};
  picks.forEach((choice, index) => {
    const face = QUESTIONS[index]?.options[choice]?.face;
    if (!face) return;
    scores[face] += 1;
    axes[AXIS[face]] += 1;
    last[face] = index;
  });
  const ranked = [...FACE_KEYS].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    return (last[b] ?? -1) - (last[a] ?? -1);
  });
  const top = ranked[0] ?? "oath";
  const second = ranked[1] ?? "hush";
  const margin = scores[top] - scores[second];
  const contradiction =
    (axes.tenderness >= 3 && axes.dominance >= 3) ||
    (axes.imagination >= 3 && axes.strategy >= 3) ||
    (axes.danger >= 3 && axes.protection >= 3);
  return { scores, top, second, veiled: contradiction && margin <= 1, margin };
}

export type ChosenRoute = {
  chosenPath: string;
  fantasyName: string;
  originalName: string;
  promise: string;
  timestamp: string;
};

export function routeFor(face: FaceKey | "veiled"): ChosenRoute {
  if (face === "veiled") {
    return {
      chosenPath: "veiled",
      fantasyName: VEILED.fantasy,
      originalName: VEILED.original,
      promise: VEILED.promise,
      timestamp: new Date().toISOString(),
    };
  }
  const found = FACES[face];
  return {
    chosenPath: found.key,
    fantasyName: found.fantasy,
    originalName: found.original,
    promise: found.promise,
    timestamp: new Date().toISOString(),
  };
}
