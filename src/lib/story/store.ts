import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyChoice } from "./engine";
import { present } from "./content";
import type { CallingId } from "./naming";
import { freshSave, type Save } from "./types";
import { freshRoad, type RoadSave } from "@/lib/unwritten/vanishing";
import { freshSeal, type SealSave } from "./seal";
import type { RiteRoute } from "./mirror-rite";

type Screen = "gate" | "house" | "cover" | "read" | "end" | "name" | "mirror" | "road" | "seal";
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
  welcomed: boolean;
  invited: boolean;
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
  touchGate: (id: Exclude<GateTouch, null>) => void;
  welcome: () => void;
  acceptInvite: () => void;
  openNaming: () => void;
  keepName: (id: CallingId) => void;
  setJournal: (open: boolean) => void;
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
      welcomed: false,
      invited: false,
      acceptAge: () => set({ ageOk: true, screen: "house" }),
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
      touchGate: (id) => set({ gateTouch: id }),
      welcome: () => set({ welcomed: true }),
      acceptInvite: () => set({ invited: true, welcomed: true }),
      openNaming: () => set({ screen: "name", journalOpen: false }),
      keepName: (id) => set({ named: id }),
      setJournal: (open) => set({ journalOpen: open }),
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
        welcomed: state.welcomed,
        invited: state.invited,
      }),
    },
  ),
);
