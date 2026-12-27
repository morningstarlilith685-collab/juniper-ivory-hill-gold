import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyChoice } from "./engine";
import { present } from "./content";
import type { CallingId } from "./naming";
import { freshSave, type Save } from "./types";
import { freshRoad, type RoadSave } from "@/lib/unwritten/vanishing";
import { freshSeal, type SealSave } from "./seal";
import type { RiteRoute } from "./mirror-rite";
import { freshWorlds, type WorldsSave } from "./worlds";
import type { ValueRoute } from "./value-mirror";
import { freshGlass, type GlassSave } from "./glass";
import { freshOrigins, type HeirReply, type OriginMemory } from "./origins";
import { freshElyr, type ElyrMemory } from "./elyrven";

type Screen = "gate" | "house" | "cover" | "read" | "end" | "name" | "mirror" | "road" | "seal" | "worlds" | "values" | "glass" | "testament" | "origins" | "elyrven";
export type TestamentChoice = "walk" | "margin" | "glass";
export type MirrorPath = RiteRoute | "emberveined" | "unwritten" | null;
export type GateTouch = "key" | "rose" | "moon" | null;

function nightSave(mirror: MirrorPath): Save {
  const save = freshSave();
  if (mirror && typeof mirror === "object") {
    save.flags = { pathFantasy: mirror.fantasyName, pathPromise: mirror.promise };
  }
  return save;
}

type StoryStore = {
  ageOk: boolean;
  screen: Screen;
  save: Save | null;
  named: CallingId | null;
  journalOpen: boolean;
  mirror: MirrorPath;
  gateTouch: GateTouch;
  road: RoadSave | null;
  seal: SealSave | null;
  worlds: WorldsSave;
  valueRoute: ValueRoute | null;
  glass: GlassSave | null;
  welcomed: boolean;
  invited: boolean;
  testament: TestamentChoice | null;
  origins: OriginMemory;
  elyr: ElyrMemory;
  acceptAge: () => void;
  begin: () => void;
  continueTale: () => void;
  choose: (id: string) => void;
  reconsider: () => void;
  keepNight: () => void;
  resume: () => void;
  openDawn: () => void;
  toCover: () => void;
  toHouse: () => void;
  openWhispers: () => void;
  openMirror: () => void;
  acceptMirror: (route: RiteRoute) => void;
  remainUnwritten: () => void;
  openRoad: () => void;
  setRoad: (road: RoadSave) => void;
  openSeal: () => void;
  setSeal: (seal: SealSave) => void;
  openWorlds: () => void;
  setWorlds: (worlds: WorldsSave) => void;
  openValues: () => void;
  acceptValue: (route: ValueRoute) => void;
  openGlass: () => void;
  setGlass: (glass: GlassSave) => void;
  touchGate: (id: Exclude<GateTouch, null>) => void;
  welcome: () => void;
  acceptInvite: () => void;
  openNaming: () => void;
  keepName: (id: CallingId) => void;
  setJournal: (open: boolean) => void;
  openTestament: () => void;
  setTestament: (id: TestamentChoice) => void;
  openOrigins: () => void;
  touchOrigin: (id: string) => void;
  revealOrigin: (id: string) => void;
  setHeir: (id: HeirReply) => void;
  hearVeiled: () => void;
  openElyrven: () => void;
  meetElyrven: (call: string | null) => void;
  renameElyrven: (call: string | null) => void;
  hearElyrCreator: () => void;
  hearElyrOwn: () => void;
};

export const useStory = create<StoryStore>()(
  persist(
    (set, get) => ({
      ageOk: false,
      screen: "gate",
      save: null,
      named: null,
      journalOpen: false,
      mirror: null,
      gateTouch: null,
      road: null,
      seal: null,
      worlds: freshWorlds(),
      valueRoute: null,
      glass: null,
      welcomed: false,
      invited: false,
      testament: null,
      origins: freshOrigins(),
      elyr: freshElyr(),
      acceptAge: () => set({ ageOk: true, screen: get().elyr?.met ? "house" : "elyrven" }),
      begin: () =>
        set({
          screen: "read",
          journalOpen: false,
          save: nightSave(get().mirror),
        }),
      continueTale: () => {
        const save = get().save;
        if (!save) {
          set({ screen: "read", journalOpen: false, save: nightSave(get().mirror) });
          return;
        }
        set({ screen: save.finished ? "end" : "read", journalOpen: false });
      },
      choose: (id) => {
        const save = get().save;
        if (!save) return;
        const choice = present(save).choices.find((item) => item.id === id);
        if (!choice) return;
        if (
          choice.next === save.passageId &&
          save.echoes.some((echo) => echo.id === choice.echo.id)
        ) {
          return;
        }
        set({ save: applyChoice(save, choice), screen: "read" });
      },
      reconsider: () => {
        const save = get().save;
        if (!save || save.history.length === 0) return;
        const prev = save.history[save.history.length - 1];
        set({
          screen: "read",
          save: {
            ...prev,
            history: save.history.slice(0, -1),
            finished: false,
          },
        });
      },
      keepNight: () => {
        const save = get().save;
        if (!save) return;
        set({ screen: "end", save: { ...save, finished: true }, journalOpen: false });
      },
      resume: () => {
        const save = get().save;
        if (!save) return;
        set({ screen: "read", journalOpen: false, save: { ...save, finished: false } });
      },
      openDawn: () => set({ screen: "read", journalOpen: false }),
      toCover: () => set({ screen: "cover", journalOpen: false }),
      toHouse: () => set({ screen: "house", journalOpen: false }),
      openWhispers: () => {
        const save = get().save;
        if (!save) {
          set({ screen: "read", journalOpen: false, save: nightSave(get().mirror) });
          return;
        }
        set({ screen: save.finished ? "end" : "read", journalOpen: false });
      },
      openMirror: () => set({ screen: "mirror" }),
      acceptMirror: (route) => set({ mirror: route }),
      remainUnwritten: () => set({ mirror: "unwritten", screen: "house" }),
      openRoad: () =>
        set({
          screen: "road",
          road: get().road ?? freshRoad(),
        }),
      setRoad: (road) => set({ road, screen: "road" }),
      openSeal: () => set({ screen: "seal", seal: get().seal ?? freshSeal() }),
      setSeal: (seal) => set({ seal, screen: "seal" }),
      openWorlds: () => set({ screen: "worlds", worlds: get().worlds ?? freshWorlds() }),
      setWorlds: (worlds) => set({ worlds, screen: "worlds" }),
      openValues: () => set({ screen: "values" }),
      acceptValue: (route) => set({ valueRoute: route }),
      openGlass: () => set({ screen: "glass", glass: get().glass ?? freshGlass() }),
      setGlass: (glass) => set({ glass, screen: "glass" }),
      touchGate: (id) => set({ gateTouch: id }),
      welcome: () => set({ welcomed: true }),
      acceptInvite: () => set({ invited: true, welcomed: true }),
      openNaming: () => set({ screen: "name", journalOpen: false }),
      keepName: (id) => set({ named: id }),
      setJournal: (open) => set({ journalOpen: open }),
      openTestament: () => set({ screen: "testament" }),
      setTestament: (id) => set({ testament: id, screen: "testament" }),
      openOrigins: () => set({ screen: "origins" }),
      touchOrigin: (id) => {
        const origins = get().origins ?? freshOrigins();
        if (origins.opened.includes(id)) return;
        set({ origins: { ...origins, opened: [...origins.opened, id] } });
      },
      revealOrigin: (id) => {
        const origins = get().origins ?? freshOrigins();
        if (origins.secrets.includes(id)) return;
        set({ origins: { ...origins, secrets: [...origins.secrets, id] } });
      },
      setHeir: (id) => {
        const origins = get().origins ?? freshOrigins();
        set({ origins: { ...origins, heir: id } });
      },
      hearVeiled: () => {
        const origins = get().origins ?? freshOrigins();
        set({ origins: { ...origins, veiled: true } });
      },
      openElyrven: () => set({ screen: "elyrven" }),
      meetElyrven: (call) => {
        const elyr = get().elyr ?? freshElyr();
        set({ elyr: { ...elyr, met: true, call }, screen: "house" });
      },
      renameElyrven: (call) => {
        const elyr = get().elyr ?? freshElyr();
        set({ elyr: { ...elyr, met: true, call } });
      },
      hearElyrCreator: () => {
        const elyr = get().elyr ?? freshElyr();
        set({ elyr: { ...elyr, heardCreator: true } });
      },
      hearElyrOwn: () => {
        const elyr = get().elyr ?? freshElyr();
        set({ elyr: { ...elyr, heardOwn: true } });
      },
    }),
    {
      name: "veyloryth-whispers-v1",
      skipHydration: true,
      partialize: (state) => ({
        ageOk: state.ageOk,
        screen: state.screen,
        save: state.save,
        named: state.named,
        mirror: state.mirror,
        gateTouch: state.gateTouch,
        road: state.road,
        seal: state.seal,
        worlds: state.worlds,
        valueRoute: state.valueRoute,
        glass: state.glass,
        welcomed: state.welcomed,
        invited: state.invited,
        testament: state.testament,
        origins: state.origins,
        elyr: state.elyr,
      }),
    },
  ),
);
