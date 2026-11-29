import type { CharacterId } from "./types";

export type FactionId = "vale" | "court" | "archive";
export type Knowledge = "name" | "withheld" | "none";
export type SealNode = "letter" | "answer" | "knowledge" | "later";
export type Disclosure = "conceal" | "reveal";

export type SealChoice = {
  id: string;
  mark: "rose" | "moon" | "candle";
  label: string;
  detail: string;
  disclosure: Disclosure;
  heard: Record<FactionId, Knowledge>;
  trust: Record<CharacterId, number>;
  response: string;
  responseFrom: string;
  consequence: string;
};

export type SealSave = {
  nodeId: SealNode;
  choiceId: string | null;
  history: string[];
};

export const SEAL_CHOICES: SealChoice[] = [
  {
    id: "rose-room",
    mark: "rose",
    label: "Break the seal in the rose room and speak the name to Seraphine only.",
    detail: "Shut the door. The stair does not get the word.",
    disclosure: "reveal",
    heard: { vale: "name", court: "none", archive: "none" },
    trust: { seraphine: 2, cassian: -1, mar: 0 },
    responseFrom: "Lady Seraphine Vale",
    response:
      "She closes the door with her heel. “Now it is mine. The Court paid to hear it. They will not.” She does not write it down. She adds a key to the ring she wears against her skin.",
    consequence:
      "The next time you are greeted, she touches that key and does not explain it. The Court has invented a name it never heard. Cassian has filed the invention as false, because he was not given the true one.",
  },
  {
    id: "stair",
    mark: "moon",
    label: "Read the name on the stair, where the listener the Court pays is standing.",
    detail: "Marcellus is that listener. He will have to report it.",
    disclosure: "reveal",
    heard: { vale: "none", court: "name", archive: "none" },
    trust: { seraphine: -1, cassian: 0, mar: -1 },
    responseFrom: "Marcellus Quinn",
    response:
      "He stops smiling. “You spent it where I am paid to listen. I will have to report the name. I did not want the job to include you.” He writes it once, for the Court, and will not say it again in the house.",
    consequence:
      "The next greeting has a Court card on the tray. It quotes the name. Marcellus will not meet your eye. Seraphine has not been told, and she can tell.",
  },
  {
    id: "sleeve",
    mark: "candle",
    label: "Leave the seal whole. Tell Cassian you will not spend the name.",
    detail: "Conceal it. Let the Archive record the refusal, not the word.",
    disclosure: "conceal",
    heard: { vale: "none", court: "none", archive: "withheld" },
    trust: { seraphine: -1, cassian: 2, mar: 1 },
    responseFrom: "Cassian Thorne",
    response:
      "He does not reach for the letter. “Then I will catalog the refusal, not the name.” His trust is in the fact that you told him you were hiding it. Lady Vale, who wanted the secret, is not in this room to be given it.",
    consequence:
      "No faction has the name. By morning the Court is circulating a false one. Cassian has already marked it false, because you let him share the refusal. Seraphine is still waiting for a secret you did not give.",
  },
];

const ORDER: SealNode[] = ["letter", "answer", "knowledge", "later"];

export function freshSeal(): SealSave {
  return { nodeId: "letter", choiceId: null, history: [] };
}

export function sealChoice(save: SealSave): SealChoice | null {
  return SEAL_CHOICES.find((item) => item.id === save.choiceId) ?? null;
}

export function chooseSeal(save: SealSave, id: string): SealSave {
  if (!SEAL_CHOICES.some((item) => item.id === id)) return save;
  return { nodeId: "answer", choiceId: id, history: [...save.history, save.nodeId] };
}

export function advanceSeal(save: SealSave): SealSave {
  const index = ORDER.indexOf(save.nodeId);
  const next = ORDER[index + 1];
  if (!next) return save;
  return { ...save, nodeId: next, history: [...save.history, save.nodeId] };
}

export function reconsiderSeal(save: SealSave): SealSave {
  const prev = save.history[save.history.length - 1];
  if (!prev) return save;
  const nodeId = prev as SealNode;
  return {
    nodeId,
    choiceId: nodeId === "letter" ? null : save.choiceId,
    history: save.history.slice(0, -1),
  };
}

export const FACTION_LABEL: Record<FactionId, string> = {
  vale: "Vale",
  court: "The Court",
  archive: "The Archive",
};

export function knowledgeLine(value: Knowledge): string {
  if (value === "name") return "Knows the name";
  if (value === "withheld") return "Knows a name is being kept";
  return "Does not know";
}
