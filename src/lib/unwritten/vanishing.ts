export type RoadNodeId = "gallery" | "cord" | "silas" | "door" | "cars" | "name" | "road";
export type Mark = "key" | "rose" | "thread" | "mirror" | "moon" | "candle";
export type EndingChoice = "name" | "wound" | "witness";
export type EchoKey = "devotion" | "truth" | "mercy" | "hunger" | "survival";

export type RoadEchoes = Record<EchoKey, number>;

export type RoadChoice = {
  id: string;
  label: string;
  detail: string;
  mark: Mark;
  effects: Partial<RoadEchoes>;
  silasTrust?: number;
  clues?: string[];
  consequence: string;
  next?: RoadNodeId;
  endingChoice?: EndingChoice;
};

export type RoadNode = {
  id: RoadNodeId;
  number: string;
  title: string;
  paragraphs: string[];
  prompt: string;
  autonomy?: string;
  choices: RoadChoice[];
};

export type RoadHistory = {
  nodeId: RoadNodeId;
  choiceId: string;
  consequence: string;
  echoes: RoadEchoes;
  clues: string[];
  silasTrust: number;
};

export type RoadSave = {
  nodeId: RoadNodeId;
  echoes: RoadEchoes;
  clues: string[];
  silasTrust: number;
  history: RoadHistory[];
  endingId: string | null;
  looked?: string[];
  aftermath?: boolean;
};

const zero = (): RoadEchoes => ({
  devotion: 0,
  truth: 0,
  mercy: 0,
  hunger: 0,
  survival: 0,
});

export function freshRoad(): RoadSave {
  return {
    nodeId: "gallery",
    echoes: zero(),
    clues: [],
    silasTrust: 0,
    history: [],
    endingId: null,
    looked: [],
    aftermath: false,
  };
}

export const ROAD_NODES: Record<RoadNodeId, RoadNode> = {
  gallery: {
    id: "gallery",
    number: "I",
    title: "The Empty Portrait",
    paragraphs: [
      "At 2:17 a.m., the Vesper Gallery sends you a photograph no one remembers taking. Curator Elian Vale stands beside a black canvas, one hand lifted as if warning the photographer to stay back.",
      "By the time you arrive, Elian is gone. His coffee still breathes steam. His coat holds the shape of his shoulders. The carpet is pressed where his shoes had been, but the photograph on your phone has changed. Now it shows only the space beside the canvas.",
      "The brass title beneath the frame reads THE VANISHING ROAD. The painting contains no road. Only a pale interruption where part of the world has been removed.",
    ],
    prompt: "The gallery phone begins to ring from inside Elian’s abandoned coat.",
    choices: [
      {
        id: "answer-phone",
        label: "Lift the receiver and say, “Elian, do not come closer.”",
        detail: "Give the voice a warning, not your name.",
        mark: "mirror",
        effects: { devotion: 1, truth: 1 },
        silasTrust: 1,
        clues: ["last-warning"],
        consequence: "A man whispers, “Do not let the road learn your name.” Then the line goes dead.",
        next: "cord",
      },
      {
        id: "study-frame",
        label: "Count the figures scratched under the brass.",
        detail: "Stop when the count will not stay at four.",
        mark: "candle",
        effects: { hunger: 1, truth: 1 },
        clues: ["negative-space"],
        consequence:
          "Under the wet varnish, you find the outline of five figures. Four face away. The fifth is watching you.",
        next: "cord",
      },
      {
        id: "open-archive",
        label: "Turn the fractured key already waiting in the archive lock.",
        detail: "The wet prints end there. The key is warm.",
        mark: "key",
        effects: { hunger: 2, survival: -1 },
        clues: ["fractured-key"],
        consequence:
          "The prints end beneath the archive door. In its lock waits a fractured black key, still warm from another hand.",
        next: "cord",
      },
    ],
  },
  cord: {
    id: "cord",
    number: "II",
    title: "The Cord in the Pocket",
    paragraphs: [
      "The phone is quiet. The coat is not empty. In the inner pocket: a red cord wound tight, a gallery key, and a note in block letters.",
      "The note says only: DO NOT LET IT LEARN A NAME.",
      "The cord is long enough for a wrist, a button, or the hook at the bottom of the frame. It is not long enough for all three.",
    ],
    prompt: "The cord can only be used once before Silas arrives. What do you do with it?",
    choices: [
      {
        id: "wind-wrist",
        label: "Wind the cord twice around your own wrist and tuck the end under.",
        detail: "You keep the tether. The note stays in the coat.",
        mark: "thread",
        effects: { survival: 1, devotion: 1 },
        clues: ["cord-wrist"],
        consequence: "The cord bites. You can still feel your pulse under it.",
        next: "silas",
      },
      {
        id: "take-note",
        label: "Leave the cord. Fold the note into your pocket, words inward.",
        detail: "Carry the warning. Do not carry the tie.",
        mark: "candle",
        effects: { truth: 2 },
        clues: ["name-warning"],
        consequence: "The paper is damp. The letters do not run.",
        next: "silas",
      },
      {
        id: "hook-frame",
        label: "Tie the cord to the frame’s lower hook and pull it taut.",
        detail: "Hold the painting to the wall. Leave your hands free.",
        mark: "key",
        effects: { hunger: 1, mercy: 1 },
        clues: ["cord-frame"],
        consequence: "The frame knocks once, as if something on the other side tested the knot.",
        next: "silas",
      },
    ],
  },
  silas: {
    id: "silas",
    number: "III",
    title: "The Man Who Remembers",
    paragraphs: [
      "Silas Orr enters without knocking. Rain shines on his dark coat, though the street outside is dry. He does not ask where Elian went. He looks at the empty space beside the canvas and says, “It has begun again.”",
      "Three years ago, his partner Adrian disappeared. The police found Adrian’s wallet, shoes, unfinished breakfast, and a bed still warm on one side. They found no missing-person report, because by morning, no one but Silas remembered Adrian had ever existed.",
      "Behind you, paint moves across the black canvas. A road grows beneath a moonless sky. Four distant figures walk away. One wears Elian’s coat. Another casts your shadow.",
    ],
    prompt: "Silas asks exactly what you touched before he arrived.",
    choices: [
      {
        id: "tell-silas",
        label: "Put the changed photograph in his hand.",
        detail: "Let him see the space where Elian was.",
        mark: "mirror",
        effects: { truth: 2, devotion: 1 },
        silasTrust: 2,
        clues: ["adrians-name"],
        consequence: "Silas believes you. That frightens him more than disbelief would have.",
        next: "door",
      },
      {
        id: "shield-silas",
        label: "Step between his chest and the wet canvas.",
        detail: "He does not get to look until you move.",
        mark: "rose",
        effects: { mercy: 2, survival: 1 },
        silasTrust: 1,
        consequence: "Silas lets you shield him for one heartbeat. Then he steps beside you, not behind you.",
        next: "door",
      },
      {
        id: "test-frame",
        label: "Set his fingers on the brass title.",
        detail: "Ask nothing. Let the frame answer him.",
        mark: "candle",
        effects: { hunger: 2, mercy: -1 },
        silasTrust: -2,
        clues: ["frame-whisper"],
        consequence:
          "He touches it because Adrian may be inside, not because you asked. The frame whispers your name in Elian’s voice.",
        next: "door",
      },
    ],
  },
  door: {
    id: "door",
    number: "IV",
    title: "A Door Behaves Like a Wound",
    autonomy: "Silas makes his own decision. You may influence him, but you do not control him.",
    paragraphs: [
      "The archive door opens before either of you reaches it. There is no archive beyond it now. Rain crosses an endless road and stops perfectly at the gallery floor.",
      "Silas’s phone lights with a message from Adrian’s disconnected number: YOU TOOK TOO LONG.",
      "You do not choose whether Silas crosses. He has spent three years being told that grief invented the man he loved. He steps through the doorway because the smallest chance of Adrian is worth more to him than certainty without Adrian.",
    ],
    prompt: "The road darkens around his ankles. You have seconds to decide how you follow.",
    choices: [
      {
        id: "cross-beside",
        label: "Match his left step with yours until the rain is on you both.",
        detail: "The road will have to take two, or neither.",
        mark: "moon",
        effects: { devotion: 2, hunger: 1 },
        silasTrust: 2,
        clues: ["shared-crossing"],
        consequence:
          "Silas does not thank you. He reaches for your hand once, briefly, when the gallery vanishes behind you.",
        next: "cars",
      },
      {
        id: "tie-thread",
        label: "Knot the red cord through his coat button.",
        detail: "Do it before his wrist is out of reach.",
        mark: "thread",
        effects: { mercy: 2, truth: 1 },
        silasTrust: 1,
        clues: ["red-tether"],
        consequence: "Silas crosses. The cord stretches through the doorway after him, bright as an open vein.",
        next: "cars",
      },
      {
        id: "lock-door",
        label: "Turn the archive key in the lock behind him.",
        detail: "Shut the gallery. He is already through.",
        mark: "key",
        effects: { survival: 2, mercy: 1 },
        silasTrust: -1,
        clues: ["broken-lock"],
        consequence: "The lock turns. The gallery disappears instead. The only remaining direction is forward.",
        next: "cars",
      },
    ],
  },
  cars: {
    id: "cars",
    number: "V",
    title: "What the Drivers Left",
    paragraphs: [
      "The road is lined with cars that still think their drivers are coming back. Engines idle. Doors stand open. No one sits behind a wheel.",
      "Silas does not stop. He is already walking toward the horizon, where the painting has grown larger than the weather. You have time for one thing, and for as many looks as you can bear.",
    ],
    prompt: "What do you carry when you follow him?",
    choices: [
      {
        id: "take-ring",
        label: "Lift the gold band from the driver’s seat and shut his door.",
        detail: "The seatbelt is still fastened. Take only the ring.",
        mark: "rose",
        effects: { mercy: 1, devotion: 1 },
        clues: ["wedding-ring"],
        consequence: "The ring is warm. The seat it left is not.",
        next: "name",
      },
      {
        id: "take-list",
        label: "Peel the grocery list off the glass and read the name before the rain does.",
        detail: "Milk. Bread. Then a name that is losing its last letter.",
        mark: "candle",
        effects: { truth: 2 },
        clues: ["grocery-list"],
        consequence: "Milk. Bread. A name at the bottom, half erased by rain.",
        next: "name",
      },
      {
        id: "leave-cars",
        label: "Shut the nearest door without taking anything, then catch his sleeve.",
        detail: "Do not rob the missing. Do not lose Silas.",
        mark: "moon",
        effects: { survival: 1, mercy: 1 },
        consequence: "You close one door, so the rain will not ruin the seat. Then you run.",
        next: "name",
      },
    ],
  },
  name: {
    id: "name",
    number: "VI",
    title: "The Letters That Stop",
    paragraphs: [
      "The painting is close enough to touch. Wet paint writes four letters and then refuses the rest.",
      "A. D. R. I.",
      "Silas makes a sound you have not heard from him. He knows the word. The road is waiting to see which mouth will finish it.",
    ],
    prompt: "The next stroke will belong to someone. Whose hand moves?",
    choices: [
      {
        id: "finish-adrian",
        label: "Finish it yourself. Say the rest of the name out loud.",
        detail: "Adrian. You give the road the syllable it stopped on.",
        mark: "candle",
        effects: { truth: 2, devotion: 1 },
        clues: ["spoke-adrian"],
        consequence: "The paint completes the name in your voice. Silas flinches, then nods.",
        next: "road",
      },
      {
        id: "cover-letters",
        label: "Cover A. D. R. I. with your palm before he can read it.",
        detail: "The road can wait. Silas does not have to see this yet.",
        mark: "rose",
        effects: { mercy: 2 },
        silasTrust: 1,
        consequence: "The letters press up against your skin, warm, like a pulse. He sees your hand, not the name.",
        next: "road",
      },
      {
        id: "ask-silas-finish",
        label: "Say, “You finish it. I will not put his name in the road’s mouth.”",
        detail: "The name stays his to give.",
        mark: "thread",
        effects: { devotion: 2 },
        silasTrust: 2,
        consequence: "Silas does not say it. He mouths it, once, to Adrian, not to the paint.",
        next: "road",
      },
    ],
  },
  road: {
    id: "road",
    number: "VII",
    title: "What the Road Requires",
    paragraphs: [
      "Behind you, the cars keep idling, as if the missing might still return for their seats. Ahead, the painting has become the horizon.",
      "At the horizon waits the painting, larger than a billboard. Adrian stands inside it with one hand pressed to the canvas. His face is unfinished. Behind him crowd Elian and dozens of figures the world has already stopped mourning.",
      "Words surface in the wet paint: GIVE THE ROAD A NAME, A WOUND, OR A WITNESS.",
    ],
    prompt: "Silas moves toward Adrian. The painting begins to erase the sound of his footsteps.",
    choices: [
      {
        id: "speak-name",
        label: "Say “Adrian,” and stop. Let Silas give the names he does not say in daylight.",
        detail: "You start the name. He has to finish it.",
        mark: "candle",
        effects: { devotion: 2, truth: 2 },
        silasTrust: 1,
        consequence: "The road learns what Silas refused to forget.",
        endingChoice: "name",
      },
      {
        id: "wound-canvas",
        label: "Draw the gallery key down the linen until the paint splits.",
        detail: "Cut a door. Do not step through it.",
        mark: "key",
        effects: { mercy: 2, survival: 2 },
        consequence: "The painting opens like a mouth forced to release its breath.",
        endingChoice: "wound",
      },
      {
        id: "enter-frame",
        label: "Set your palm against Adrian’s palm and step through.",
        detail: "Become the witness the paint asked for.",
        mark: "mirror",
        effects: { hunger: 2, devotion: 1, survival: -1 },
        consequence: "You cross the final border before Silas can stop you.",
        endingChoice: "witness",
      },
    ],
  },
};

export const ROAD_ENDINGS: Record<
  string,
  { title: string; seal: string; paragraphs: string[]; finalLine: string }
> = {
  remembered: {
    title: "The Remembered Man",
    seal: "DEVOTION REMEMBERED",
    paragraphs: [
      "You speak Adrian’s name until it becomes heavier than the road. Silas adds every private name he ever used for him.",
      "The canvas tears. Adrian falls into Silas’s arms, alive and remembering. Elian does not return. Neither do the others. The road accepted one name and kept the rest.",
      "Adrian looks past Silas and stares directly at you. “There were five of us near the door,” he says. “You only see four.”",
    ],
    finalLine: "Somewhere behind the closed gallery wall, a fifth set of footsteps begins to follow yours.",
  },
  stranger: {
    title: "The Returned Stranger",
    seal: "A NAME WITHOUT A MEMORY",
    paragraphs: [
      "You give the road Adrian’s name, but a name is not the same as a life. The canvas releases him unfinished.",
      "Silas remembers every day they shared. Adrian remembers none of them. He studies Silas with the polite fear one offers a stranger who knows too much.",
      "As you leave, Adrian calls you by a name you never gave him. The gallery lights go dark one by one.",
    ],
    finalLine: "The road returned a body. It kept the love that made the body matter.",
  },
  severed: {
    title: "The Mercy of an Empty Frame",
    seal: "THE ROAD IS CLOSED",
    paragraphs: [
      "You cut through paint, linen, and something beneath both. Every abandoned engine stops at once. The gallery door returns around you.",
      "The frame is empty. Adrian remains gone. Silas stands beside you, alive, with the red cord burned black around his wrist. He understands what you saved and what it cost him.",
      "By dawn, the city remembers Elian existed. It still cannot remember where he went.",
    ],
    finalLine: "The road is closed. Tonight, every mirror in the gallery reflects it anyway.",
  },
  taken: {
    title: "What the Frame Kept",
    seal: "SURVIVAL HAS A SHADOW",
    paragraphs: [
      "You wound the canvas, but there is no tether strong enough to pull Silas back. The road folds around him before the cut is complete.",
      "The gallery returns. Adrian’s belongings remain in Silas’s apartment. Silas’s coat remains on the road. By morning, you are the only person who remembers either man.",
      "On the repaired canvas, two figures walk side by side beneath a moonless sky. One turns as if he can still feel you watching.",
    ],
    finalLine: "You saved the door from opening wider. The door kept everyone who taught you why it mattered.",
  },
  fifthFigure: {
    title: "The Fifth Figure",
    seal: "THE WITNESS ENTERS",
    paragraphs: [
      "You step through the canvas. The road is not empty. It is crowded with people living in the negative space of the world, unremembered, unfinished, waiting for someone to look directly at them.",
      "Silas reaches for you from the other side. The surface seals between your fingers. Behind him, the gallery begins removing every trace that you were ever there.",
      "Elian takes your hand. “It needed a witness who entered willingly,” he says. “Now it can leave.”",
    ],
    finalLine: "Outside the frame, the first road appears where no road existed yesterday.",
  },
};

export type RoomLook = { id: string; label: string; found: string };

export const ROOM_LOOKS: Record<RoadNodeId, RoomLook[]> = {
  gallery: [
    {
      id: "phone-photo",
      label: "The photograph",
      found: "Elian was in it. He is not in it now. The phone did not ask your permission to forget him.",
    },
    {
      id: "elian-coat",
      label: "The coat",
      found: "It still holds his shoulders. The pocket holds a gallery key, and a red cord wound tight enough to hurt.",
    },
    {
      id: "brass-title",
      label: "The brass title",
      found: "THE VANISHING ROAD. Under the letters, scratched and then polished over: five figures. Someone tried to make it four.",
    },
  ],
  cord: [
    {
      id: "cord-itself",
      label: "The red cord",
      found: "Silk, dyed, and stronger than it looks. One end is frayed where a knot was cut, not untied.",
    },
    {
      id: "the-note",
      label: "The note",
      found: "DO NOT LET IT LEARN A NAME. The ‘it’ is not underlined. The writer thought you would know.",
    },
    {
      id: "gallery-key",
      label: "The gallery key",
      found: "Smaller than the fractured key in the archive door. This one is for a case, or a frame.",
    },
  ],
  silas: [
    {
      id: "silas-rain",
      label: "The rain on his coat",
      found: "The street outside is dry. The water on him is paint-smelling. He came through somewhere that is already raining.",
    },
    {
      id: "canvas-road",
      label: "The road growing in the paint",
      found: "It lengthens while you watch. One figure wears Elian’s coat. One of the shadows matches your shoes.",
    },
    {
      id: "adrian-empty",
      label: "The space where Adrian is not",
      found: "Silas looks at that space the way a person looks at a chair that should not be empty. He does not perform the grief. He is tired of being the only archive.",
    },
  ],
  door: [
    {
      id: "phone-message",
      label: "Adrian’s message",
      found: "YOU TOOK TOO LONG. The number under it has no service. The words arrived anyway.",
    },
    {
      id: "rain-line",
      label: "Where the rain stops",
      found: "It ends in a straight line on the gallery floor, as if the weather respects a frame.",
    },
    {
      id: "silas-feet",
      label: "Silas’s feet",
      found: "He has already decided. You can see it in the way his weight is forward. You were never going to choose this part for him.",
    },
  ],
  cars: [
    {
      id: "open-door",
      label: "A driver’s door",
      found: "The seatbelt is fastened. Whoever left did not unbuckle. They were removed from a life that was still holding them.",
    },
    {
      id: "windshield",
      label: "The grocery list",
      found: "Milk. Bread. A name. The last word is only a stroke of ink, as if the writer was interrupted mid-letter.",
    },
    {
      id: "ring-seat",
      label: "The ring on the seat",
      found: "Gold, and too small to be a mistake. It has not rolled into the footwell. Something set it down.",
    },
  ],
  name: [
    {
      id: "four-letters",
      label: "The four letters",
      found: "A. D. R. I. The next stroke is started, a curve, then abandoned. The paint is still wet enough to take a finger.",
    },
    {
      id: "silas-mouth",
      label: "Silas’s mouth",
      found: "He has already shaped the name. He has not given it air. He is waiting to see if you will.",
    },
    {
      id: "paint-wait",
      label: "The wet paint",
      found: "It leans toward the nearer mouth. Yours, if you speak. His, if you don’t.",
    },
  ],
  road: [
    {
      id: "adrian-hand",
      label: "Adrian’s hand on the canvas",
      found: "He is pushing from the inside. The paint gives, then closes. He can see Silas. He cannot quite see you.",
    },
    {
      id: "crowd",
      label: "The crowd behind him",
      found: "You count four, then five, then you lose the number. Some of them wave. None of them have finished faces.",
    },
    {
      id: "wet-words",
      label: "The words in the paint",
      found: "GIVE THE ROAD A NAME, A WOUND, OR A WITNESS. A fourth word was started and crossed out. It might have been MERCY.",
    },
  ],
};

export function lookAt(save: RoadSave, id: string): RoadSave {
  const looked = save.looked ?? [];
  if (looked.includes(id)) return save;
  return { ...save, looked: [...looked, id] };
}

export function noticed(save: RoadSave): string | null {
  const looked = save.looked ?? [];
  if (save.nodeId === "silas" && (save.clues.includes("cord-wrist") || (save.looked ?? []).includes("cord-itself"))) {
    return "Silas sees the red cord. He does not ask where you found it. He says, “Elian tied that when he was afraid of being moved.”";
  }
  if (save.nodeId === "name" && save.clues.includes("name-warning")) {
    return "The note is still in your pocket. DO NOT LET IT LEARN A NAME. The letters on the paint are trying to become one.";
  }
  if (save.nodeId === "silas" && looked.includes("phone-photo")) {
    return "Silas sees the changed photograph in your hand. He does not ask how a picture forgets a man. He already knows.";
  }
  if (save.nodeId === "door" && looked.includes("elian-coat")) {
    return "You still have the red cord from his coat. It is long enough to reach a wrist, if you decide a person should be tied to a place.";
  }
  if (save.nodeId === "road" && looked.includes("adrian-hand")) {
    return "You already watched Adrian push. When Silas calls his name, you know the paint heard it.";
  }
  return null;
}

export function aftermathLooks(endingId: string): RoomLook[] {
  if (endingId === "remembered") {
    return [
      {
        id: "after-silas",
        label: "Silas and Adrian",
        found: "They are holding each other as if the room might take one of them back. Silas looks at you once. It is thanks, and it is fear of the fifth set of steps.",
      },
      {
        id: "after-steps",
        label: "The footsteps behind the wall",
        found: "They stop when you turn. They start when you speak. The gallery is keeping a person it has not admitted.",
      },
      {
        id: "after-coat",
        label: "Elian’s coat",
        found: "Still here. Still warm. The man who wore it is not among the ones the road returned.",
      },
    ];
  }
  if (endingId === "stranger") {
    return [
      {
        id: "after-adrian",
        label: "Adrian’s face",
        found: "Polite. Unfinished. He thanks you for the name and does not know why it should matter.",
      },
      {
        id: "after-hands",
        label: "Silas’s hands",
        found: "He does not know where to put them. He remembers a life the man in front of him did not live.",
      },
      {
        id: "after-lights",
        label: "The gallery lights",
        found: "They go out from the far end toward you. Darkness is not the threat. Being the last light is.",
      },
    ];
  }
  if (endingId === "severed") {
    return [
      {
        id: "after-cord",
        label: "The burned cord",
        found: "Black around his wrist. He does not take it off. It is the proof that you tried to keep him.",
      },
      {
        id: "after-frame",
        label: "The empty frame",
        found: "Nothing moves in it. That is the mercy, and it is also the cost. Adrian is not a picture. He is an absence with edges.",
      },
      {
        id: "after-mirror",
        label: "A mirror in the hall",
        found: "The road is still in the glass. You closed the door. The mirror did not agree.",
      },
    ];
  }
  if (endingId === "taken") {
    return [
      {
        id: "after-coat-road",
        label: "Silas’s coat",
        found: "It lies where the road folded. You can see it. You cannot pick it up. The floor will not give it to a person who stayed.",
      },
      {
        id: "after-canvas",
        label: "The repaired canvas",
        found: "Two figures, side by side. One turns. You know the turn. You are the only one in the city who does.",
      },
      {
        id: "after-name",
        label: "Your own name",
        found: "The city still has it. That is not comfort. It means the road was willing to take them and leave the witness.",
      },
    ];
  }
  return [
    {
      id: "after-hand",
      label: "Elian’s hand",
      found: "He does not pull. He waits until you close your fingers. From this side, the gallery is a picture of a room you used to stand in.",
    },
    {
      id: "after-glass",
      label: "The glass",
      found: "Silas’s palm is on the other side. You match it. The paint is cold. His hand is not.",
    },
    {
      id: "after-new-road",
      label: "The road outside",
      found: "It is appearing where a street was. People will walk it tomorrow and not know it was painted tonight.",
    },
  ];
}

export function roadAside(save: RoadSave): string | null {
  if (save.nodeId === "door") {
    if (save.silasTrust >= 2) {
      return "Before crossing, Silas gives you the truth he has guarded for three years: Adrian vanished the night Silas asked him to leave. He has never known whether the road answered anger or regret.";
    }
    if (save.silasTrust <= -1) {
      return "Silas conceals something before crossing. You see the decision happen behind his eyes. Whatever truth he keeps, he trusts the road with it more than he trusts you.";
    }
  }
  if (save.nodeId === "road") {
    if (save.clues.includes("wedding-ring")) {
      return "The ring is still in your pocket. The road has not taken it. It only takes people.";
    }
    if (save.clues.includes("grocery-list")) {
      return "The list has a name at the bottom. Rain has taken the rest of the letters. Silas will not look at it. He is afraid it might be Adrian’s hand.";
    }
    if (save.clues.includes("red-tether")) {
      return "The red cord remains tied between you and Silas. Every time Adrian moves inside the painting, the thread pulls toward him.";
    }
    if (save.clues.includes("shared-crossing")) {
      return "Your shadows have fused at the edges. When Silas moves, yours follows him a fraction too late.";
    }
    if (save.clues.includes("broken-lock")) {
      return "Behind you there is no door, no gallery, and no city. Only more road. Containment has become escape.";
    }
  }
  return null;
}

function addEcho(base: RoadEchoes, effects: Partial<RoadEchoes>): RoadEchoes {
  const next = { ...base };
  for (const key of Object.keys(effects) as EchoKey[]) {
    next[key] += effects[key] ?? 0;
  }
  return next;
}

function resolveEnding(save: RoadSave, endingChoice: EndingChoice): string {
  if (endingChoice === "name") {
    return save.echoes.devotion + save.echoes.truth >= 7 ? "remembered" : "stranger";
  }
  if (endingChoice === "wound") {
    return save.clues.includes("red-tether") || save.echoes.mercy >= 5 ? "severed" : "taken";
  }
  return "fifthFigure";
}

export function applyRoad(save: RoadSave, choiceId: string): RoadSave {
  const node = ROAD_NODES[save.nodeId];
  const choice = node.choices.find((item) => item.id === choiceId);
  if (!choice) return save;
  const echoes = addEcho(save.echoes, choice.effects);
  const clues = [...save.clues];
  for (const clue of choice.clues ?? []) {
    if (!clues.includes(clue)) clues.push(clue);
  }
  const nextSave: RoadSave = {
    nodeId: choice.next ?? save.nodeId,
    echoes,
    clues,
    silasTrust: save.silasTrust + (choice.silasTrust ?? 0),
    history: [
      ...save.history,
      {
        nodeId: save.nodeId,
        choiceId,
        consequence: choice.consequence,
        echoes: save.echoes,
        clues: save.clues,
        silasTrust: save.silasTrust,
      },
    ],
    endingId: choice.endingChoice ? resolveEnding({ ...save, echoes, clues }, choice.endingChoice) : null,
  };
  return nextSave;
}

export function reconsiderRoad(save: RoadSave): RoadSave {
  const prev = save.history[save.history.length - 1];
  if (!prev) return save;
  return {
    nodeId: prev.nodeId,
    echoes: prev.echoes,
    clues: prev.clues,
    silasTrust: prev.silasTrust,
    history: save.history.slice(0, -1),
    endingId: null,
    looked: save.looked,
    aftermath: false,
  };
}
