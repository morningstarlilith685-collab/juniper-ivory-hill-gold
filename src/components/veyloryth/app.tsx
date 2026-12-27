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
import { ValueMirror } from "./value-mirror";
import { VoiceBar } from "./voice-bar";
import { GlassChamber } from "./glass";
import { freshGlass, glassHouseLine } from "@/lib/story/glass";
import { NAMES, VEILED, type CallingId } from "@/lib/story/naming";
import { VALUE_ARCHETYPES } from "@/lib/story/value-mirror";
import { Worlds } from "./worlds";
import { Testament } from "./testament";
import { Origins } from "./origins";
import { Elyrven } from "./elyrven";
import { freshWorlds } from "@/lib/story/worlds";
import { freshOrigins } from "@/lib/story/origins";
import { elyrEchoes, freshElyr } from "@/lib/story/elyrven";

const DIARY = new Set(["chronicle", "gulf", "paradise", "trench", "margin"]);

function hungerLine(valueName: string | null, named: CallingId | null): string | null {
  if (valueName) {
    const face = VALUE_ARCHETYPES.find((item) => item.name === valueName);
    if (face) return face.hunger;
  }
  if (named === "veiled") return VEILED.hunger;
  if (named) return NAMES[named].hunger;
  return null;
}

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
  const worlds = useStory((state) => state.worlds);
  const openWorlds = useStory((state) => state.openWorlds);
  const setWorlds = useStory((state) => state.setWorlds);
  const valueRoute = useStory((state) => state.valueRoute);
  const openValues = useStory((state) => state.openValues);
  const acceptValue = useStory((state) => state.acceptValue);
  const named = useStory((state) => state.named);
  const openNaming = useStory((state) => state.openNaming);
  const keepName = useStory((state) => state.keepName);
  const setJournal = useStory((state) => state.setJournal);
  const glass = useStory((state) => state.glass);
  const openGlass = useStory((state) => state.openGlass);
  const setGlass = useStory((state) => state.setGlass);
  const invited = useStory((state) => state.invited);
  const acceptInvite = useStory((state) => state.acceptInvite);
  const openTestament = useStory((state) => state.openTestament);
  const setTestament = useStory((state) => state.setTestament);
  const testament = useStory((state) => state.testament);
  const origins = useStory((state) => state.origins);
  const openOrigins = useStory((state) => state.openOrigins);
  const touchOrigin = useStory((state) => state.touchOrigin);
  const revealOrigin = useStory((state) => state.revealOrigin);
  const setHeir = useStory((state) => state.setHeir);
  const hearVeiled = useStory((state) => state.hearVeiled);
  const elyr = useStory((state) => state.elyr);
  const openElyrven = useStory((state) => state.openElyrven);
  const meetElyrven = useStory((state) => state.meetElyrven);
  const renameElyrven = useStory((state) => state.renameElyrven);
  const hearElyrCreator = useStory((state) => state.hearElyrCreator);
  const hearElyrOwn = useStory((state) => state.hearElyrOwn);
  const passageId = save?.passageId;
  const lily = save?.flags.lily;

  useEffect(() => {
    void Promise.resolve(useStory.persist.rehydrate());
  }, []);

  useEffect(() => {
    const inDiary = Boolean(lily) || (passageId ? DIARY.has(passageId) : false);
    if (screen === "glass") {
      cueScore("door");
      return;
    }
    if (screen === "road" || screen === "seal") {
      cueScore("page");
      return;
    }
    if (!ageOk || (screen !== "read" && screen !== "end")) {
      cueScore("enter");
      return;
    }
    cueScore(inDiary ? "page" : "velvet");
  }, [ageOk, screen, passageId, lily]);

  if (!invited) {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Invite onEnter={acceptInvite} />
        </div>
      </>
    );
  }

  if (!ageOk) {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Gate onEnter={acceptAge} />
        </div>
      </>
    );
  }

  if (screen === "elyrven") {
    const memory = elyr ?? freshElyr();
    const mirrorName = mirror && typeof mirror === "object" ? mirror.fantasyName : null;
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Elyrven
            memory={memory}
            echoes={elyrEchoes({
              testament,
              heir: origins?.heir ?? null,
              opened: origins?.opened.length ?? 0,
              veiled: Boolean(origins?.veiled),
              nightStarted: Boolean(save),
              mirrorName,
            })}
            onMeet={meetElyrven}
            onRename={renameElyrven}
            onCreator={hearElyrCreator}
            onOwn={hearElyrOwn}
            onHouse={toHouse}
          />
        </div>
      </>
    );
  }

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
            worldsKept={Object.values(worlds?.chosen ?? {}).filter(Boolean).length}
            onWorlds={openWorlds}
            valueNote={
              valueRoute
                ? `${valueRoute.name} · ${valueRoute.faction}. ${valueRoute.reflection}`
                : null
            }
            onValues={openValues}
            glassNote={glassHouseLine(glass)}
            onGlass={openGlass}
            testamentNote={
              testament === "walk"
                ? "You walked the corridor with them."
                : testament === "margin"
                  ? "You stayed with the margin."
                  : testament === "glass"
                    ? "You looked in the mirror."
                    : null
            }
            onTestament={openTestament}
            onOrigins={openOrigins}
            onElyrven={openElyrven}
          />
        </div>
      </>
    );
  }

  if (screen === "origins") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Origins
            memory={origins ?? freshOrigins()}
            onOpen={touchOrigin}
            onSecret={revealOrigin}
            onHeir={setHeir}
            onVeiled={hearVeiled}
            onHouse={toHouse}
          />
        </div>
      </>
    );
  }

  if (screen === "testament") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Testament kept={testament} onChoose={setTestament} onHouse={toHouse} />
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

  if (screen === "values") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <ValueMirror onAccept={acceptValue} onHouse={toHouse} />
        </div>
      </>
    );
  }

  if (screen === "glass") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <GlassChamber
            save={glass ?? freshGlass()}
            hunger={hungerLine(valueRoute?.name ?? null, named)}
            onChange={setGlass}
            onHouse={toHouse}
          />
        </div>
      </>
    );
  }

  if (screen === "worlds") {
    return (
      <>
        <VoiceBar />
        <div className="pt-14">
          <Worlds save={worlds ?? freshWorlds()} onChange={setWorlds} onHouse={toHouse} />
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
