export type GlassId = "key" | "rose" | "ring" | "pane";

export type GlassAct = "lift" | "breath" | "palm";

export type GlassNote = {
  id: string;
  title: string;
  body: string;
};

export type GlassSave = {
  visits: Record<GlassId, number>;
  notes: GlassNote[];
  act: GlassAct | null;
  reconsideredFrom: GlassAct | null;
  refusedHunger: boolean;
};

type GlassObject = {
  id: GlassId;
  label: string;
  short: string;
  where: string;
  top?: string;
  left?: string;
  first: string;
  second: string;
};

export const GLASS_OBJECTS: GlassObject[] = [
  {
    id: "key",
    label: "The silver key",
    short: "Key",
    where: "Under the glass, in the center of the dark",
    top: "58%",
    left: "48%",
    first: "The bit is cut like a sentence. It has not turned in any door you know.",
    second: "Look again. A reflection in the metal is already holding it. Your hand is still at your side.",
  },
  {
    id: "rose",
    label: "The rose on the bow",
    short: "Rose",
    where: "Caught in the gold, leaning toward the bit",
    top: "34%",
    left: "62%",
    first: "One petal is bent toward the key, as if it leaned and stayed.",
    second: "The bend is a thumb-crease. Someone kept a place. They did not sign it.",
  },
  {
    id: "ring",
    label: "The ring at the top",
    short: "Ring",
    where: "Large enough for a finger, too cold to be a handle",
    top: "16%",
    left: "50%",
    first: "The ring would fit a hand. It does not offer itself as a handle.",
    second: "Turn it in your mind. It does not face a door. It faces you.",
  },
  {
    id: "pane",
    label: "The pane you cannot see",
    short: "Glass",
    where: "Between your breath and the metal",
    first: "There is a pane. You only know because your breath does not reach the key.",
    second: "The pane is warmer on your side. What holds the key is not a lock. It is a pause. Under your breath, faint: Still I choose what chooses me.",
  },
];

const AFTER_KEY: Record<GlassAct, string> = {
  lift: "The place under the glass is empty. The cold has moved to your hand.",
  breath: "The key is where it was. A circle of fog does not spell your name.",
  palm: "The bit faces the other way. You did not turn it. The room did.",
};

export const GLASS_ACTS: {
  id: GlassAct;
  label: string;
  hint: string;
  now: string;
  later: string;
  takeBack: string;
}[] = [
  {
    id: "lift",
    label: "Lift the glass and take the key",
    hint: "Leave this room with a hand already full.",
    now: "The pane comes up without a sound. The key is colder than the room. Somewhere in the house, a door answers as if it had been waiting for a weight.",
    later: "You took the silver key. The nights open as if you arrived with a hand already full.",
    takeBack: "Set the key back under the glass",
  },
  {
    id: "breath",
    label: "Leave your breath on the glass and write no name",
    hint: "Be remembered as a presence, not a title.",
    now: "A circle of fog. Inside it, nothing. The key does not move. The room treats the blank as a sentence it is willing to keep.",
    later: "You left a breath and no name. The house remembers that someone stood here, and it will not say who.",
    takeBack: "Wipe the fog away",
  },
  {
    id: "palm",
    label: "Press your palm to the glass and leave the key",
    hint: "Refuse it without breaking the room.",
    now: "The key turns once, by itself, and stops. The pane is warm under your hand. Something here is relieved, and a little insulted.",
    later: "You refused the key without breaking the glass. The house is quieter about you than it meant to be.",
    takeBack: "Lift your hand",
  },
];

export function freshGlass(): GlassSave {
  return {
    visits: { key: 0, rose: 0, ring: 0, pane: 0 },
    notes: [],
    act: null,
    reconsideredFrom: null,
    refusedHunger: false,
  };
}

export function glassObject(id: GlassId): GlassObject {
  const found = GLASS_OBJECTS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown glass object ${id}`);
  return found;
}

export function glassAct(id: GlassAct) {
  const found = GLASS_ACTS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown glass act ${id}`);
  return found;
}

export function readyToChoose(save: GlassSave): boolean {
  const others = save.visits.rose + save.visits.ring + save.visits.pane;
  return save.visits.key >= 2 && others >= 1;
}

export function stillNeeded(save: GlassSave): string | null {
  if (save.act) return null;
  if (save.visits.key === 0) return "The key is still only a picture. Look at it.";
  if (save.visits.key === 1) return "Look at the key again. It is not the same object twice.";
  if (!readyToChoose(save)) return "Look at one other thing before you decide. A choice made blind is only a mood.";
  return null;
}

function upsert(notes: GlassNote[], note: GlassNote): GlassNote[] {
  const rest = notes.filter((item) => item.id !== note.id);
  return [note, ...rest];
}

export function lookAt(save: GlassSave, id: GlassId): GlassSave {
  const object = glassObject(id);
  const visits = { ...save.visits, [id]: save.visits[id] + 1 };
  const next: GlassSave = { ...save, visits };
  const body =
    id === "key" && save.act
      ? AFTER_KEY[save.act]
      : visits[id] === 1
        ? object.first
        : object.second;
  next.notes = upsert(save.notes, { id, title: object.label, body });
  return next;
}

export function chooseAct(save: GlassSave, id: GlassAct): GlassSave {
  if (!readyToChoose(save) || save.act) return save;
  const act = glassAct(id);
  return {
    ...save,
    act: id,
    reconsideredFrom: null,
    notes: upsert(save.notes, { id: `act-${id}`, title: act.label, body: act.now }),
  };
}

export function reconsiderAct(save: GlassSave): GlassSave {
  if (!save.act) return save;
  const previous = save.act;
  const act = glassAct(previous);
  return {
    ...save,
    act: null,
    reconsideredFrom: previous,
    notes: upsert(save.notes, {
      id: "reconsider",
      title: act.takeBack,
      body: "You changed what your hand did. The house keeps the change, not a verdict. You may choose differently.",
    }),
  };
}

export function refuseHunger(save: GlassSave): GlassSave {
  return {
    ...save,
    refusedHunger: true,
    notes: upsert(save.notes, {
      id: "hunger",
      title: "Not what you came for",
      body: "You refused the room’s guess. It does not get to keep the guess.",
    }),
  };
}

export function glassHouseLine(save: GlassSave | null): string | null {
  if (!save) return null;
  if (save.act) return glassAct(save.act).later;
  if (save.reconsideredFrom) {
    return "You changed what you did under the glass. The first act is not the one the house is keeping.";
  }
  if (readyToChoose(save)) return "You have looked twice and not yet chosen. The key is still waiting.";
  if (Object.values(save.visits).some((count) => count > 0)) {
    return "You started looking. The key has not been decided.";
  }
  return null;
}
