import type { CharacterId, Choice, Save, Snapshot } from "./types";
import { primaryOf, secondOf, shift } from "./types";
import { doorOf } from "./content";

const BASELINE = { trust: 2, desire: 2, loyalty: 2, fear: 1 };

function meetIds(flags: Save["flags"], choice: Choice): CharacterId[] {
  const ids = new Set<CharacterId>();
  const primary = primaryOf(flags.arrival);
  if (primary) ids.add(primary);
  if (flags.second) ids.add(flags.second);
  for (const bond of choice.bonds ?? []) ids.add(bond.id);
  if (choice.next === "bargain" || choice.next === "night" || choice.next === "dawn") {
    ids.add("seraphine");
    ids.add("cassian");
    ids.add("mar");
  }
  return [...ids];
}

export function applyChoice(save: Save, choice: Choice): Save {
  const snapshot: Snapshot = {
    passageId: save.passageId,
    flags: save.flags,
    bonds: save.bonds,
    echoes: save.echoes,
    met: save.met,
  };

  let flags = { ...save.flags, ...choice.flags };
  const second = secondOf(flags);
  if (second) flags = { ...flags, second };

  let bonds = save.bonds;
  const met = [...save.met];
  for (const id of meetIds(flags, choice)) {
    if (!met.includes(id)) {
      met.push(id);
      bonds = { ...bonds, [id]: { ...BASELINE } };
    }
  }
  for (const bond of choice.bonds ?? []) {
    bonds = shift(bonds, bond.id, bond.delta);
  }

  if (choice.next === "threshold") {
    flags = { ...flags, door: doorOf({ flags, bonds }) };
  }

  const echoes = save.echoes.some((echo) => echo.id === choice.echo.id)
    ? save.echoes
    : [...save.echoes, choice.echo];

  return {
    passageId: choice.next,
    flags,
    bonds,
    echoes,
    met,
    history: [...save.history, snapshot],
    finished: false,
  };
}
