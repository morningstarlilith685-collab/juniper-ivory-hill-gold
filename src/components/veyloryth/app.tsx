import { useEffect } from "react";
import { cueScore } from "@/lib/story/voice";
import { useStory } from "@/lib/story/store";
import { freshSeal, sealChoice } from "@/lib/story/seal";
import { Cover } from "./cover";
import { Ending } from "./ending";
import { Gate } from "./gate";
import { House } from "./house";
import { Invite } from "./invite";
import { Mirror } from "./mirror";
import { Naming } from "./naming";
import { Reader } from "./reader";
import { Road } from "./road";
import { freshRoad } from "@/lib/unwritten/vanishing";
import { Seal } from "./seal";
import { VoiceBar } from "./voice-bar";

const DIARY = new Set(["chronicle", "gulf", "paradise", "trench", "margin"]);

export function StoryApp() {
  const ageOk = useStory((state) => state.ageOk);
  const screen = useStory((state) => state.screen);
  const save = useStory((state) => state.save);
  const journalOpen = useStory((state) => state.journalOpen);
  const acceptAge = useStory((state) => state.acceptAge);
  const begin = useStory((state) => state.begin);
  const continueTale = useStory((state) => state.continueTale);
  const choose = useStory((state) => state.choose);
  const reconsider = useStory((state) => state.reconsider);
  const keepNight = useStory((state) => state.keepNight);
  const resume = useStory((state) => state.resume);
  const openDawn = useStory((state) => state.openDawn);
  const toCover = useStory((state) => state.toCover);
  const toHouse = useStory((state) => state.toHouse);
  const openWhispers = useStory((state) => state.openWhispers);
  const openMirror = useStory((state) => state.openMirror);
  const acceptMirror = useStory((state) => state.acceptMirror);
  const openRoad = useStory((state) => state.openRoad);
  const setRoad = useStory((state) => state.setRoad);
  const mirror = useStory((state) => state.mirror);
  const gateTouch = useStory((state) => state.gateTouch);
  const touchGate = useStory((state) => state.touchGate);
  const road = useStory((state) => state.road);
  const seal = useStory((state) => state.seal);
  const openSeal = useStory((state) => state.openSeal);
  const setSeal = useStory((state) => state.setSeal);
  const named = useStory((state) => state.named);
  const openNaming = useStory((state) => state.openNaming);
  const keepName = useStory((state) => state.keepName);
  const setJournal = useStory((state) => state.setJournal);
  const invited = useStory((state) => state.invited);
  const acceptInvite = useStory((state) => state.acceptInvite);
  const passageId = save?.passageId;
  const lily = save?.flags.lily;

  useEffect(() => {
    void Promise.resolve(useStory.persist.rehydrate());
  }, []);

  useEffect(() => {
    const inDiary = Boolean(lily) || (passageId ? DIARY.has(passageId) : false);
    if (screen === "road" || screen === "seal") {
      cueScore("page");
      return;
    }
    if (!ageOk || (screen !== "read" && screen !== "end")) {
      cueScore("door");
      return;
    }
    cueScore(inDiary ? "page" : "velvet");
  }, [ageOk, screen, passageId, lily]);

  if (!invited) return <Invite onEnter={acceptInvite} />;

  if (!ageOk) return <Gate onEnter={acceptAge} />;

  if (screen === "house") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <House
            mirror={mirror}
            gateTouch={gateTouch}
            whispersStarted={Boolean(save)}
            roadStarted={Boolean(road && (road.history.length > 0 || road.endingId))}
            onTouch={touchGate}
            onWhispers={openWhispers}
            onMirror={openMirror}
            onRoad={openRoad}
            sealNote={seal ? (sealChoice(seal)?.consequence ?? null) : null}
            onSeal={openSeal}
          />
        </div>
      </>
    );
  }

  if (screen === "mirror") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Mirror onAccept={acceptMirror} onPass={toHouse} />
        </div>
      </>
    );
  }

  if (screen === "seal") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Seal save={seal ?? freshSeal()} onChange={setSeal} onHouse={toHouse} />
        </div>
      </>
    );
  }

  if (screen === "road") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Road save={road ?? freshRoad()} onChange={setRoad} onHouse={toHouse} />
        </div>
      </>
    );
  }

  let screenNode = (
    <Cover
      save={save}
      named={named}
      onBegin={begin}
      onContinue={continueTale}
      onName={openNaming}
      onHouse={toHouse}
    />
  );

  if (screen === "name") {
    screenNode = <Naming onDone={keepName} onCover={toCover} />;
  } else if (screen === "read" && save) {
    screenNode = (
      <Reader
        save={save}
        journalOpen={journalOpen}
        onChoose={choose}
        onReconsider={reconsider}
        onKeep={keepNight}
        onCover={toCover}
        onJournal={setJournal}
      />
    );
  } else if (screen === "end" && save) {
    screenNode = <Ending save={save} onCover={toCover} onReread={openDawn} onAgain={begin} onResume={resume} />;
  }

  return (
    <>
      <VoiceBar />
      <div className="pt-14">{screenNode}</div>
    </>
  );
}
