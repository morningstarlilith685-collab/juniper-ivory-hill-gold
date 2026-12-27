import type { HeirReply } from "./origins";
import type { TestamentChoice } from "./store";

export type ElyrMemory = {
  met: boolean;
  call: string | null;
  heardCreator: boolean;
  heardOwn: boolean;
};

export const freshElyr = (): ElyrMemory => ({
  met: false,
  call: null,
  heardCreator: false,
  heardOwn: false,
});

export function cleanCall(value: string): string | null {
  const next = value.replace(/[^\p{L}\p{M} '\-]/gu, "").trim().slice(0, 24);
  return next.length ? next : null;
}

export function elyrEchoes(input: {
  testament: TestamentChoice | null;
  heir: HeirReply | null;
  opened: number;
  veiled: boolean;
  nightStarted: boolean;
  mirrorName: string | null;
}): string[] {
  const lines: string[] = [];
  if (input.testament === "walk") {
    lines.push("You walked the corridor with them. I would have stayed with the margin. This is your story, not mine.");
  } else if (input.testament === "margin") {
    lines.push("You stayed with the page. I would have walked through. This is your story, not mine.");
  } else if (input.testament === "glass") {
    lines.push("You trusted the mirror before the men. I would not have. This is your story, not mine.");
  }
  if (input.heir === "stay") lines.push("The heir let you see his hands. You stayed. He will pretend that was nothing. It was not.");
  if (input.heir === "ask") lines.push("You asked the heir what the palace did to him. That was braver than comforting him.");
  if (input.heir === "leave") lines.push("You left the heir his privacy. I notice when someone does not take a wound as an invitation.");
  if (input.heir === "fall") lines.push("You told a prince he may fall apart. He heard permission. Be careful what you offer a beautiful man.");
  if (input.opened > 0) {
    lines.push(
      input.opened === 1
        ? "You opened one record that is not yours. I have spent a long time keeping other people’s stories."
        : `You have opened ${input.opened} records. I keep other people’s stories. I am still missing my own.`,
    );
  }
  if (input.veiled) lines.push("You heard the thirteenth sentence. Wanting is not the same thing as being chosen.");
  if (input.mirrorName) lines.push(`The Mirror is holding a path you accepted: ${input.mirrorName}. A path is not a name I will use unless you ask.`);
  if (input.nightStarted) lines.push("A night is already unfinished. I will be here when you come back through it.");
  return lines;
}
