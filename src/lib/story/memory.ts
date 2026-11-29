import type { CharacterId, Flags, Reply } from "./types";
import { CAST, primaryOf } from "./types";

function shortName(id: CharacterId): string {
  if (id === "seraphine") return "Lady Vale";
  if (id === "cassian") return "Cassian";
  return "Mar";
}

function earlyHold(id: CharacterId, flags: Flags): string {
  const reply = flags.reply;
  if (id === "seraphine") {
    if (flags.arrival === "received" && reply === "truth") {
      return "You knocked so she would watch, then told her a careful truth, and she believed it — a rarity she has already decided to keep.";
    }
    if (flags.arrival === "received" && reply === "lie") {
      return "You knocked so she would watch, then offered a beautiful lie; she kept the costume and refused the story.";
    }
    if (flags.arrival === "received" && reply === "question") {
      return "You knocked so she would watch, then asked what she meant to take — the question she has wanted since the city rewrote a guest she loved.";
    }
    if (flags.arrival === "received") {
      return "You knocked so she would see you do it, and she did, already choosing which part of you she will lock from her side.";
    }
    if (flags.arrival === "uninvited" && reply === "truth") {
      return "You opened her door without her, and she heard that the careful truth was spent on the archivist, which she filed beside the insult.";
    }
    if (flags.arrival === "uninvited" && reply === "lie") {
      return "You opened her door without her, and she smelled the lie you told him from her own wing.";
    }
    if (flags.arrival === "uninvited" && reply === "question") {
      return "You opened her door without her, and she heard you ask him what he meant to take — a question she would have preferred.";
    }
    if (flags.arrival === "uninvited") {
      return "You opened her door without waiting, and she has not forgiven the elegance of it.";
    }
    if (flags.arrival === "named" && reply === "lie") {
      return "You gave the rain your voice before you gave it to her, and she smelled the costume from another room.";
    }
    if (flags.arrival === "named" && reply === "truth") {
      return "You gave the rain your voice, and she heard that the careful truth went to the court, not to her.";
    }
    if (flags.arrival === "named" && reply === "question") {
      return "You gave the rain your voice, and she heard you turn a blade on Marcellus before she could be asked anything at all.";
    }
    if (flags.arrival === "named") {
      return "You gave your voice to the rain before you gave it to her, and she heard the city take the first copy.";
    }
    return "She is keeping a place for you the way she keeps keys: against the skin, where an invoice cannot reach.";
  }

  if (id === "cassian") {
    if (flags.arrival === "uninvited" && reply === "truth") {
      return "You opened a door that did not ask, then refused to decorate the reason, and he has been waiting a year for a guest who would not perform.";
    }
    if (flags.arrival === "uninvited" && reply === "lie") {
      return "You opened his door and arrived in costume; he numbered the lie before he numbered you, and hated how neatly it filed.";
    }
    if (flags.arrival === "uninvited" && reply === "question") {
      return "You opened his door and asked what he meant to take, and he almost answered — the initials on the page are why he did not.";
    }
    if (flags.arrival === "uninvited") {
      return "You did not wait to be received; the lock has your handwriting, and so does a drawer he has not opened in a year.";
    }
    if (reply === "truth") {
      return "He was not the one you told, but he heard the careful truth, and truths are how he knows which drawer to open.";
    }
    if (reply === "lie") {
      return "He heard the beautiful lie from the other wing; it filed neatly, and he resents how well he files what he wishes were messier.";
    }
    if (reply === "question") {
      return "He heard you ask what would be taken, and he has been the answer to that question before.";
    }
    if (flags.arrival) {
      return "He was not at the door, which has never stopped him from having the minutes already numbered.";
    }
    return "He knows the shape of a sentence you have not remembered yet, and he signed the margin anyway.";
  }

  if (flags.arrival === "named" && reply === "truth") {
    return "You spoke your name to the rain and then declined to dress the reason, and the curiosity he was sent to collect has started looking like a person.";
  }
  if (flags.arrival === "named" && reply === "lie") {
    return "You gave the city your voice and then a beautiful lie; he adores the costume and has not reported how much of the adoring is still the job.";
  }
  if (flags.arrival === "named" && reply === "question") {
    return "You asked what he meant to take, out loud, in a city that sells names before breakfast, and the laugh he used for cover did not survive the question.";
  }
  if (flags.arrival === "named") {
    return "You gave the rain your voice; he was sent to meet whoever was reckless enough, and you have already broken the order to remain unnamed.";
  }
  if (reply === "lie") {
    return "He arrived laughing, which is how he hides that he was sent, and he is already pricing the costume you wore for someone else.";
  }
  if (reply === "truth") {
    return "The court told him you led with a careful truth, and he is offended by how badly he wants a ledger for something he cannot sell.";
  }
  if (reply === "question") {
    return "He heard you turn the blade around before he could offer his arm, and he likes a guest who will not be delivered quietly.";
  }
  return "He smiled like a man on an errand, the errand was you, and the smile is becoming inconvenient.";
}

function memoryNote(id: CharacterId, flags: Flags): string {
  const memory = flags.memory;
  if (!memory) return "";
  const witnessed = primaryOf(flags.arrival) === id;

  if (id === "seraphine") {
    if (memory === "warded") {
      return witnessed
        ? "You shut a voice out in front of her, which is why she has not written you off as a guest who lasts a week."
        : "She was told you shut a voice out of your own head, and she has decided, grudgingly, that you might last.";
    }
    if (memory === "seeker") {
      return witnessed
        ? "You chased a room she had not given you, and she is calling the chase ambition, for now, rather than theft."
        : "She heard you went hunting a sealed room, and she dislikes other people invoicing her guests for tours.";
    }
    return witnessed
      ? "You asked her, aloud, whether she had heard the city, and she now shares a knife she would rather have held alone."
      : "You let the whisper out loud for someone else, and she felt the knife leave her hand.";
  }

  if (id === "cassian") {
    if (memory === "seeker") {
      return witnessed
        ? "You followed the windowless room after he said don’t, and he was speaking to himself as much as to you."
        : "He felt the sealed room open a finger’s width, and he knows it was your hands on the memory.";
    }
    if (memory === "warded") {
      return witnessed
        ? "You closed the voice in front of him; he called it a mercy and told you not to be proud, because pride opens the drawer he guards."
        : "He was told you warded yourself, and he has filed the mercy where he keeps the few he respects.";
    }
    return witnessed
      ? "You repeated the whisper where he could hear it, and he now has a witness, which is how his private thefts become law."
      : "Someone told him the whisper was spoken aloud, and he has already notarized the fact that you allowed a witness.";
  }

  if (memory === "asked") {
    return witnessed
      ? "You let the whisper out where he could price it, and then he comforted you anyway, which is the part he did not invoice."
      : "He heard secondhand that you shared the city’s sentence, and he is angry the market got it before he did.";
  }
  if (memory === "seeker") {
    return witnessed
      ? "You went hunting a memory in front of him, and the laugh he used for cover did not hide that he hated watching you take the bait."
      : "He laughed when he heard you had chased a memory, and the laugh arrived late, which is how he sounds when he is afraid for someone.";
  }
  return witnessed
    ? "You shut a door inside yourself where he could see it, and he warned you that the city uses people who think they closed one — he does not usually warn."
    : "He was told you warded a door inside your own head, and he has decided the warning he would have given is now a debt.";
}

function stanceNote(id: CharacterId, flags: Flags): string {
  const primary = primaryOf(flags.arrival);
  const second = flags.second;
  if (!flags.stance || !primary || !second) return "";

  if (id === "seraphine") {
    if (flags.stance === "stay" && primary === "seraphine") {
      return "When the second voice arrived you stayed beside her, and she is trying not to be grateful in a way you could spend.";
    }
    if (flags.stance === "toward" && primary === "seraphine") {
      return "You turned from her in her own hall, and she let you see that she noticed.";
    }
    if (flags.stance === "toward" && second === "seraphine") {
      return "You turned to her when you did not have to, and she is unused to being chosen at all.";
    }
    if (flags.stance === "stay" && second === "seraphine") {
      return "You did not turn to her, and the smile she gave the room arrived a fraction late.";
    }
    if (flags.stance === "both") {
      return "You would not be a secret between them, which she calls discourtesy and means as praise.";
    }
    return "She was not in the room when you chose a side; the roses told her, and she is precise about the slight.";
  }

  if (id === "cassian") {
    if (flags.stance === "stay" && primary === "cassian") {
      return "You stayed by the ledger, and for him that was a confession he did not have to beg for.";
    }
    if (flags.stance === "toward" && primary === "cassian") {
      return "You turned from the page toward a warmer voice, and he will still be there when it cools — he wants you to know he clocked the turn.";
    }
    if (flags.stance === "toward" && second === "cassian") {
      return "You faced him when a softer room was on offer, and he is trying, badly, to be worth the cold.";
    }
    if (flags.stance === "stay" && second === "cassian") {
      return "You did not turn to him, and he has already written the omission down as if it were a date.";
    }
    if (flags.stance === "both") {
      return "You spoke to both of them in the open, and he respects a witness more than a favorite.";
    }
    return "He read the turn in the margins before anyone reported it, and being left out of the choosing has not stopped him keeping it.";
  }

  if (flags.stance === "stay" && primary === "mar") {
    return "You stayed on the side of his laugh; he did not thank you, he only stood closer, and the closeness is the tell.";
  }
  if (flags.stance === "toward" && primary === "mar") {
    return "You looked past him at the second voice; he called it taste so he would not have to call it a cut.";
  }
  if (flags.stance === "toward" && second === "mar") {
    return "You turned toward the mask in front of someone who does not like to share, and he is going to be unbearable about it, and a little afraid.";
  }
  if (flags.stance === "stay" && second === "mar") {
    return "You did not turn to him, and he laughed on time, which is how he hides a miss.";
  }
  if (flags.stance === "both") {
    return "You refused to let him perform you into a secret, and the laugh did not quite survive it.";
  }
  return "He was not invited to the choosing; he heard it in the music anyway and has decided the omission was personal.";
}

function lateHold(id: CharacterId, flags: Flags): string {
  const night = flags.night;
  const pact = flags.pact;

  if (id === "seraphine") {
    if (night === "secret-given") {
      return "You put a true wound in her keeping — the room you asked them not to open — and she wears it where no one else is allowed to read it.";
    }
    if (night === "decoy") {
      return "The secret you paid her was empty; she polished it out of manners and has already labeled a drawer for the real one.";
    }
    if (night === "withheld") {
      return "You would not pay her, she smiled, and the key she had made does not open the door you think it does.";
    }
    if (night === "followed") {
      return "You hunted the woman who wore her rose, and she was not ready to be recognized; she will not pretend the flinch was only the court’s.";
    }
    if (night === "accused") {
      return "By morning she knew you had named his initials, and she is unsettled that you will accuse a man and still not give her anything of yours.";
    }
    if (night === "page-read") {
      return "She heard you memorized a lock instead of a name, and she understands the tactic too well to be comfortable.";
    }
    if (night === "burned") {
      return "She smelled ash on you and knew whose page it had been, and she has not decided whether to admire the nerve or fear it.";
    }
    if (night === "stayed-masked") {
      return "You let the lower court see you as his for a night, and she felt the loan; she does not lend.";
    }
    if (night === "unmasked") {
      return "You took the mask off in his court, and by morning she had heard three versions of your face, none of them given to her first.";
    }
    if (night === "opened-alone") {
      return "You took a key that opens nothing in her house; she knows the lock it does open, and she is not ready to say so.";
    }
    if (night === "waited-alone") {
      return "You made her come to you in the corridor, and when she said the house would not stay patient, she was speaking about herself.";
    }
    if (night === "tested") {
      return "You knocked on her door and did not enter; she heard the knock, and she will remember the refusal more tenderly than a visit.";
    }
    if (pact === "vale") {
      return "You accepted her wing, and she has already decided that whatever you give her will not be written down.";
    }
    if (pact === "archive") {
      return "You sat in his chair instead of her wing, and she felt a loyalty she did not request and will not return.";
    }
    if (pact === "court") {
      return "You left on Marcellus’s arm, and she has decided the lower court borrowed something she meant to lock.";
    }
    if (pact === "unbound") {
      return "You refused every claim, including hers, and in her house that clarity is a kind of kiss she did not ask to receive.";
    }
    return "";
  }

  if (id === "cassian") {
    if (night === "accused") {
      return "You named his initials aloud, and he still cannot tell whether handing the page back was mercy or a second theft.";
    }
    if (night === "page-read") {
      return "You read the line until it hurt — give them a lock instead of your name — and he will not pretend he did not hear you choose the sentence he was too much of a coward to say.";
    }
    if (night === "burned") {
      return "You burned the page; he looked relieved before he looked ruined, because he wanted the sentence in a mouth and let you give it to ash anyway.";
    }
    if (night === "secret-given") {
      return "He knows you gave her a true wound, and he is afraid the secret will be safer with her than the page ever was with him.";
    }
    if (night === "decoy") {
      return "He could tell from the corridor that the secret was empty, and he has noted that you will pay a beautiful woman in nothing when you are frightened.";
    }
    if (night === "withheld") {
      return "You refused her at the last moment; he respects the no, and he has written it beside his own year of refusing to open a drawer.";
    }
    if (night === "followed") {
      return "You left the mask to hunt a rose seal, and he has already cross-referenced the seal with a theft he hoped you would not find first.";
    }
    if (night === "stayed-masked") {
      return "You stayed a borrowed story, and he has underlined borrowed twice, because borrowed is how pages leave his archive.";
    }
    if (night === "unmasked") {
      return "You let the court have your face, and he is angry in the precise way of a man who wanted to be the one you trusted with it.";
    }
    if (night === "opened-alone") {
      return "You took a key that opens nothing in this house, and he went the color of unread paper because he knows the lock.";
    }
    if (night === "waited-alone") {
      return "You waited, and he was one of the three who came; he will remember that you did not make any of them the price of your staying.";
    }
    if (night === "tested") {
      return "You knocked on all three doors and entered none, and he has filed you under dangerous guest, with a smaller note in his own hand: still looking.";
    }
    if (pact === "archive") {
      return "You agreed to sit where pages change people, and he is watching your hands, not your face, because the city edits faces and he is tired of helping.";
    }
    if (pact === "vale") {
      return "You took her wing instead of the unused chair, and he left the page out until the candles failed.";
    }
    if (pact === "court") {
      return "You went with the mask, and he has amended the list to say you were borrowed.";
    }
    if (pact === "unbound") {
      return "You belonged to none of them, which he respects and fears in the same ink, because an unclaimed guest is how locks become legends.";
    }
    return "";
  }

  if (night === "unmasked") {
    return "You took the mask off; he brought you to be useful and unnamed, you were seen instead, and wanting you was not in the instructions.";
  }
  if (night === "followed") {
    return "You left his arm to hunt the rose seal, he let you, and that permission was the tell he was not supposed to give.";
  }
  if (night === "stayed-masked") {
    return "You stayed his story, and he has not written the report, because the report would have to admit how much of the night he meant.";
  }
  if (night === "secret-given") {
    return "He heard you gave her something real, and the jealousy surprised him more than the information did.";
  }
  if (night === "decoy") {
    return "He knows you paid her in a beautiful emptiness, and he is professionally impressed and privately disappointed.";
  }
  if (night === "withheld") {
    return "You refused her, and he is delighted in a way he will later recognize as relief that you can say no to a lock.";
  }
  if (night === "accused") {
    return "You accused the archivist by name, and Mar has put that courage somewhere he usually keeps blackmail, and is not using it.";
  }
  if (night === "page-read") {
    return "You memorized a lock instead of a name, and he has started to wonder whether the story he is paid to tell is the smaller one.";
  }
  if (night === "burned") {
    return "You burned a page of yourself where the clerk could see, and Mar has gone quiet in the way he does when a plan meets a person.";
  }
  if (night === "opened-alone") {
    return "You took a key and no one’s arm, and he is insulted and a little in awe, which he will describe later as taste.";
  }
  if (night === "waited-alone") {
    return "You made all three of them come to you, and he arrived still trying to look as if the waiting had been his idea.";
  }
  if (night === "tested") {
    return "You knocked on his door and did not enter, and he heard it; the laugh he prepared never got used.";
  }
  if (pact === "court") {
    return "You took his arm knowing the court borrows what it praises, and he felt you know, and has not decided whether to be grateful or careful.";
  }
  if (pact === "vale") {
    return "You chose her lock over his arm, and he will tell the court you were spoken for, and will not mention the fury and the relief arrived together.";
  }
  if (pact === "archive") {
    return "You went to the archive, and he is angry that what he actually wanted was you somewhere he could not sell.";
  }
  if (pact === "unbound") {
    return "You refused his arm along with the rest, and the respect has professionally ruined him.";
  }
  return "";
}

function worldHold(id: CharacterId, flags: Flags): string {
  if (!flags.look && !flags.vow) return "";
  const arch =
    flags.look === "cathedral"
      ? "the cathedral where desire is called salvation"
      : flags.look === "city"
        ? "the city under the blood moon"
        : flags.look === "sanctum"
          ? "the sanctum that would not open"
          : "the hall between worlds";
  if (!flags.vow) {
    if (id === "seraphine") return `She felt you stop before ${arch}. She is not ready to share you with a second house.`;
    if (id === "cassian") return `He has already written down that you faced ${arch}. A new world, to him, is only a new drawer.`;
    return `He heard you were looking at ${arch}. He wants the story, and he is angry that he wants it for himself.`;
  }
  if (id === "seraphine") {
    if (flags.vow === "feather") {
      return `You reached for a feather in ${arch}. She felt it as if it had been pulled from a wing she locks from her side.`;
    }
    if (flags.vow === "name") {
      return "You spoke the name Kishon where she could hear it. She will not pretend the syllable did not find her.";
    }
    return `You turned from a mirror in ${arch}. She approves of the shadow, and she hates that you may have learned it from her.`;
  }
  if (id === "cassian") {
    if (flags.vow === "feather") {
      return "You took a truth the mirror was keeping. He numbered it beside the page he still has not earned the right to open.";
    }
    if (flags.vow === "name") {
      return "You spoke Kishon aloud. He wrote the name before he decided whether a name spoken is a mercy or a law.";
    }
    return "You left a truth in shadow. He knows that trick. It is how his drawer stayed shut for a year.";
  }
  if (flags.vow === "feather") {
    return "You reached, in front of a mirror, for a thing that could ruin a man. He is impressed, and unsteady, and he will not invoice either feeling.";
  }
  if (flags.vow === "name") {
    return "You said Kishon. He will not sell the name. The not-selling is the most expensive thing he has done tonight.";
  }
  return "You turned away from the glass. He called it taste. He wanted, inconveniently, to see the face you spared yourself.";
}

function diaryHold(id: CharacterId, flags: Flags): string {
  if (!flags.tide) return "";
  const home =
    flags.approach === "note"
      ? "You made her warn Richard, and Rose, before the Gulf could lie for her."
      : flags.approach === "speed"
        ? "You sent her out before the house was told."
        : flags.approach === "water"
          ? "You spent her mind on the water before you trusted her feet."
          : "";
  if (id === "seraphine") {
    const act =
      flags.tide === "ocean"
        ? "She felt you make a woman carry a grieving monster to the sea that took his love, and then let the sea finish the work. Mercy and murder arrived as the same hand."
        : flags.tide === "sink"
          ? "You sank a paradise and refused it a funeral. She is not shocked. She is watching how little you hesitated."
          : "You freed the guests and left the hunger in the roots. She wanted the living saved. She is angry the shore still knows how to be beautiful.";
    const after =
      flags.lily === "truth"
        ? "She heard Juliet say the love was not returned. Clean hurt. She keeps those."
        : flags.lily === "hope"
          ? "You let Lily leave on a maybe. Seraphine knows a delayed no, and she does not admire it."
          : flags.lily === "kind"
            ? "You had Juliet send Lily toward a life that could answer her. A refusal that still wishes the refused person well. She respects it."
            : "";
    return [act, home, after].filter(Boolean).join(" ");
  }
  if (id === "cassian") {
    const act =
      flags.tide === "ocean"
        ? "He has numbered the failed spell: a fish, a grief, a paradise that was a mistake with roots. You used the dead man’s key. He approves of evidence, and he is afraid of how neatly it killed."
        : flags.tide === "sink"
          ? "You closed the case without the key the dead offered. He has filed it under inventions, beside the drawer he still will not open."
          : "You freed the conscious dead and left the maker planted. He has written ‘incomplete’ in a hand that wishes it were braver.";
    const after =
      flags.lily === "hope"
        ? "The maybe you allowed Lily is a lie in a margin. He knows that genre. He invented it."
        : flags.lily === "truth"
          ? "Juliet told the truth and let the woman run. He wrote the sentence down before he decided whether truth was a mercy."
          : flags.lily === "kind"
            ? "You would not let the diary flirt with a future Juliet does not feel. He finds the restraint expensive, and correct."
            : "";
    return [act, home, after].filter(Boolean).join(" ");
  }
  const act =
    flags.tide === "ocean"
      ? "You gave a monster the dignity of the place his love died, and then you drowned what was left. He cannot invoice the feeling. He has tried."
      : flags.tide === "sink"
        ? "You would not negotiate with a shore that eats people. He respects the refusal. It sounds like a rate he was once paid to have."
        : "You saved the guests and left the beast its beauty. He wanted the story. He is angry that he also wanted the people to stay people.";
  const after =
    flags.lily === "truth"
      ? "Juliet would not sell Lily a love she does not feel. The not-selling rhymes with a choice he made about a name, and he knows you heard the rhyme."
      : flags.lily === "hope"
        ? "You let Lily hope. He calls it professional. He hates that the word still fits in his mouth."
        : flags.lily === "kind"
          ? "You sent Lily toward a family that is not a rescue. He is quieter about that than he meant to be."
          : "";
  return [act, home, after].filter(Boolean).join(" ");
}

function entryHold(id: CharacterId, flags: Flags): string {
  if (!flags.entryAct) return "";
  if (id === "seraphine") {
    const act =
      flags.entryAct === "spoke"
        ? "You spoke Lior Quill’s unsigned line into the archive. She felt a secret she could lock, and she has not locked it."
        : flags.entryAct === "blank"
          ? "You left Lior’s margin blank. She noticed a lock you did not turn."
          : "You set your own sentence beside Lior’s and did not take their wording. The secret stayed theirs, which she can respect.";
    const again =
      flags.entryRevise === "gave-back"
        ? " You gave the line back. She kept both moments."
        : flags.entryRevise === "remembered-late"
          ? " You spoke it later. She has the blank and the speaking, in that order."
          : flags.entryRevise === "rewrote-beside"
            ? " You wrote a second beside. She has not thrown out the first."
            : "";
    return act + again;
  }
  if (id === "cassian") {
    const act =
      flags.entryAct === "spoke"
        ? "You put Lior’s line on the record. He has not numbered it. He is trying to leave a margin unnumbered on purpose."
        : flags.entryAct === "blank"
          ? "You left Lior unwritten. He has filed the absence, which is not the same as filing the person."
          : "You signed a line of your own beside Lior’s draft. He can quote you without quoting them.";
    const again =
      flags.entryRevise === "gave-back"
        ? " You unsigned it. The spoken line is still in the order."
        : flags.entryRevise === "remembered-late"
          ? " You spoke the line on a later page. The blank remains underneath."
          : flags.entryRevise === "rewrote-beside"
            ? " You replaced your beside. The first beside is still visible."
            : "";
    return act + again;
  }
  const act =
    flags.entryAct === "spoke"
      ? "You kept Lior’s wording. He will not sell it. He also will not pretend the keeping was free of consequence."
      : flags.entryAct === "blank"
        ? "You did not finish Lior. He wanted the story, and he is letting the blank stand without invoicing it."
        : "You wrote the meeting and not the person. He can mean that story without putting a price on their sentence.";
  const again =
    flags.entryRevise === "gave-back"
      ? " You gave the sentence back. He heard the order and left it in that order."
      : flags.entryRevise === "remembered-late"
        ? " You remembered the line later. He has both, and he has not called either one the true you."
        : flags.entryRevise === "rewrote-beside"
          ? " You chose a different beside. He kept the first one where you can see it."
          : "";
  return act + again;
}

function emberHold(id: CharacterId, flags: Flags): string {
  if (!flags.emberUse) return "";
  if (id === "seraphine") {
    if (flags.emberUse === "hold") {
      return "You let the mirror name the heat The Emberveined, and you held it. She knows discipline. She is watching whether it is a lock.";
    }
    if (flags.emberUse === "spend") {
      return "You spent the heat where something could move. She felt the cost. She has not called it cruelty, and she has not called it virtue.";
    }
    if (flags.emberUse === "give") {
      return "You gave the heated moment to someone who was not afraid of you. She is not sure whether that was strength. She knows it was chosen.";
    }
    return "The mirror offered you The Angry, and the prettier name. You refused both as a title. She keeps the refusal.";
  }
  if (id === "cassian") {
    if (flags.emberUse === "hold") {
      return "He wrote that you held the heat and did not raise your voice. He has not written that you are an angry person. He wrote the action.";
    }
    if (flags.emberUse === "spend") {
      return "You spent the heat in front of the glass. He numbered the cost. He did not number a temperament.";
    }
    if (flags.emberUse === "give") {
      return "You handed the moment on. He has the order: the heat was named, then it was given. He will not collapse those into one fact.";
    }
    return "You looked at the word the mirror had for the heat and left it unsigned. He approves of an unnamed margin more than he meant to.";
  }
  if (flags.emberUse === "hold") {
    return "You kept the heat and called the terms. He will not invoice the temper. He noticed you did not spend it on a person.";
  }
  if (flags.emberUse === "spend") {
    return "You spent the heat where a thing could move. He wanted the story of the cost. He is not selling the story of your character.";
  }
  if (flags.emberUse === "give") {
    return "You gave the moment away. He trusts that more than a performance of control, and he has not said so twice.";
  }
  return "You refused The Emberveined. He heard the plainer word and let it stay plain.";
}

/** What this person is holding, in the order you gave it to them. */
export function remembers(id: CharacterId, flags: Flags): string {
  return [
    earlyHold(id, flags),
    memoryNote(id, flags),
    stanceNote(id, flags),
    lateHold(id, flags),
    entryHold(id, flags),
    worldHold(id, flags),
    emberHold(id, flags),
    diaryHold(id, flags),
  ]
    .filter(Boolean)
    .join(" ");
}

export function spokenAtDawn(id: CharacterId, flags: Flags): string {
  if (id === "seraphine") return valeAloud(flags);
  if (id === "cassian") return cassianAloud(flags);
  return marAloud(flags);
}

function valeAloud(flags: Flags): string {
  if (flags.night === "secret-given") {
    return "“You gave me a true wound. I have not written it down. If the city asks, I will hand it a key that opens nothing, and I will keep you. I watched how you arrived. I will not let either of us pretend the order was different.”";
  }
  if (flags.night === "decoy") {
    return "“The secret was empty. I polished it, because I am polite. Bring the real one, or I will start to love you less carefully. I can still smell the first thing you tried to sell me.”";
  }
  if (flags.night === "withheld") {
    return "“You would not pay. I smiled. The key I had made does not open the door you think. I will offer it as a joke. We will both remember it isn’t one.”";
  }
  if (flags.night === "followed") {
    return "“You hunted my rose. I was not ready to be seen by you, and you saw me anyway. Do not apologize. I will remember the recognition longer than I will remember the chase.”";
  }
  if (flags.pact === "archive") {
    return "“You sat in his chair instead of my wing. I felt the choice. I am keeping a locked room for you anyway. Do not make me the only one who admits I offered.”";
  }
  if (flags.pact === "court") {
    return "“You left on his arm. I watched the exact moment you decided I could wait. Come back before the story he told becomes the only copy of you.”";
  }
  if (flags.pact === "unbound") {
    return "“You refused me. In this house that is a kind of kiss. I have not decided whether to be insulted or devoted, and I will remember the refusal while I decide.”";
  }
  if (flags.arrival === "received" && flags.reply === "truth") {
    return "“You knocked so I would watch, and then you told me the truth. I am unused to guests who do both. I will not forget the order.”";
  }
  if (flags.memory === "warded") {
    return "“You shut a voice out. That is why I have not written you off. Week-long guests open every door. You didn’t. I wanted you to know I was keeping score in your favor.”";
  }
  return "“I watched your hands the way a locksmith watches a key she did not cut. I intend to. A man I loved was rewritten by morning. I am not losing the next one without a fight I will admit to.”";
}

function cassianAloud(flags: Flags): string {
  if (flags.night === "accused") {
    return "“You named my initials. Good. I took the page because a mouth was not safe for it, and I have not decided if giving it back was mercy. I will remember that you made me hear my own crime in your voice.”";
  }
  if (flags.night === "page-read") {
    return "“You read it until it hurt. Give them a lock instead of your name. I was too much of a coward to say that aloud. You were not. That courage is on the record now, in my hand and in yours.”";
  }
  if (flags.night === "burned") {
    return "“You burned it. I looked relieved before I looked ruined. I wanted the sentence back in a mouth, not in ash, and I let you anyway. We are both going to have to live with the order of that.”";
  }
  if (flags.night === "opened-alone") {
    return "“The key in your palm opens nothing here. I saw it, and you saw me see it. I know the lock. When you are ready to ask, ask. I will not pretend I was only passing in the corridor.”";
  }
  if (flags.pact && flags.pact !== "archive") {
    return "“You did not sit with me. I left the page out until the candles gave up. I have not opened that drawer in a year. I was hoping you would make me, and I will remember that you didn’t.”";
  }
  if (flags.arrival === "uninvited" && flags.reply === "truth") {
    return "“You opened a door that did not ask, and then you told the truth. I have been waiting for someone who would not perform. Do not make me wait again. I am worse at honesty the second time.”";
  }
  if (flags.memory === "seeker") {
    return "“You followed the windowless room after I said don’t. I was speaking to myself. I heard you go anyway. That is already a kind of trust, and I am bad at those, so I am saying it while I still can.”";
  }
  return "“I know the shape of a sentence you have not remembered yet. I signed the margin. If you come looking, I will not pretend I was only the archivist.”";
}

function marAloud(flags: Flags): string {
  if (flags.night === "unmasked") {
    return "“You took the mask off. I brought you to be useful and unnamed. You were seen. Wanting you was not in the instructions, and I am keeping the revision where they cannot edit it back.”";
  }
  if (flags.night === "followed") {
    return "“You left my arm. I let you. That was the tell, and you heard it. I was meant to deliver you curious, not to care where you hunted. I care. Unfortunate, for my employers. Memorable, for me.”";
  }
  if (flags.night === "stayed-masked") {
    return "“You stayed my story. I am paid to turn guests. I have not written the report, because the report would have to say how much of tonight I meant, and I want you to be the one who knows that first.”";
  }
  if (flags.pact && flags.pact !== "court") {
    return "“You didn’t take my arm. I’ll tell the court you were unavailable. I won’t tell them I was relieved and furious and a little in love with the refusal. I’m telling you. Remember which version is the true one.”";
  }
  if (flags.arrival === "named" && flags.reply === "truth") {
    return "“You gave the rain your name and then told me the truth. I have been trying to borrow a quieter one for you all night, and you keep being yourself. It’s ruining the errand. Leave it ruined.”";
  }
  if (flags.arrival === "named") {
    return "“You spoke to the rain before you spoke to me. The court bought that first copy. You keep being yourself anyway. It’s a problem I don’t want solved, and I will be unbearable if you forget I said so.”";
  }
  return "“I smiled like a man on an errand. The errand was you. The smile is real now, which is professionally disastrous, and I would like you to remember that I admitted it while I still had the nerve.”";
}

const REPLIES: Record<CharacterId, Record<Reply, string>> = {
  seraphine: {
    truth:
      "She does not fill the silence. “You did not decorate it. I will remember that when the rest of the night tries to make you into a story.”",
    lie: "Her smile arrives a half-second late. “A beautiful lie. I have worn better, and I have buried worse. The city heard the costume. I heard the person who needed one. Both of those will still be true at dawn.”",
    question:
      "“There,” she says softly. “You asked what I meant to take. Most guests wait until I have already taken it. I will remember that you did not wait.”",
  },
  cassian: {
    truth:
      "He does not look away from your hands. “A careful truth. I have signed worse margins for less honesty. Do not waste it unless you mean to come looking for the rest.”",
    lie: "He turns a page he does not need to turn. “Filed. Lies are tidy. You are not, which is the part I am going to keep, whether you meant to give it to me or not.”",
    question:
      "“You asked what would be taken.” The ink on his wrist is old. He looks at it anyway. “I have been the answer before. I would prefer, tonight, not to be again. I will remember that you asked before I confessed.”",
  },
  mar: {
    truth:
      "The grin falters, which on him is rarer than kindness. “A careful truth, to me. I don’t have a ledger for those. Don’t tell the court. It would ruin my rate, and it would prove I was listening with my own ears.”",
    lie: "He laughs, delighted and a little hurt. “Already in costume. The court will adore you. I was hoping, selfishly, for one thing that wasn’t for sale. I’ll remember the hope. It’s unprofessional.”",
    question:
      "“You asked what I mean to take.” The mask tilts. “A night. A name I can borrow. And, if I am sloppy, the moment I start meaning it. You asked in time. I won’t pretend I didn’t hear the timing.”",
  },
};

export function replyTo(id: CharacterId, flags: Flags): string {
  return REPLIES[id][flags.reply ?? "truth"];
}

const OVERHEARD: Record<CharacterId, Record<Reply, string>> = {
  seraphine: {
    truth:
      "“A careful truth, I’m told, and not to me.” She looks at you, not at the person who received it. “I don’t mind the address. I mind that I already believe you. That will be inconvenient for both of us.”",
    lie: "“A beautiful lie has been reported to me.” The warmth stays in her voice, which is how she sounds when she is angry. “I can admire a costume from another wing. I will still ask who was underneath it, and I will remember if you refuse.”",
    question:
      "“You asked what they meant to take.” She almost smiles. “I have wanted to be asked that since a guest of mine was rewritten by morning. You spent the question elsewhere. I heard it anyway.”",
  },
  cassian: {
    truth:
      "“You told the truth to someone else,” he says. “Mask or lady, it doesn’t matter. Truths are how I know which drawer to open. I have already numbered yours. Do not look surprised. I was always going to.”",
    lie: "“A beautiful lie, I’m told.” He does not sound impressed. “It will file neatly, which is not a kindness. When you are ready to say the unlovely version, the margin is waiting, and I will know if the second telling contradicts the first.”",
    question:
      "“You asked what would be taken before anyone volunteered it.” He nods once, as if notarizing the nerve. “Good. The last person who waited was rewritten. I would prefer not to archive you that way.”",
  },
  mar: {
    truth:
      "“Oh, a careful truth, and I missed it.” He presses a hand over his heart, only half mocking. “Tragic. The walls charge interest. Next one you tell, tell it where I can be ruined by it properly.”",
    lie: "“You arrived in costume. Delightful. The city has already bought a ticket.” His voice drops, and for a moment he is not performing. “I can tell the difference. I wish I couldn’t. I’ll remember which version you give me next.”",
    question:
      "“You asked what they meant to take. Bold, for a first night.” He starts the smile he uses when he is pricing something, then doesn’t. “Ask me again later, when I have decided whether the honest answer would get me dismissed.”",
  },
};

export function overheard(id: CharacterId, flags: Flags): string {
  return OVERHEARD[id][flags.reply ?? "truth"];
}

export function stillWithYou(id: CharacterId, flags: Flags): string {
  const reply = flags.reply ?? "truth";
  if (id === "seraphine") {
    if (reply === "truth") {
      return "She does not repeat your careful truth in front of the newcomer. The secrecy is the intimacy, and she looks at you so you will feel her keeping it.";
    }
    if (reply === "lie") {
      return "“We will discuss the costume later,” she murmurs, only for you. “I have not forgotten which sentences were silk.”";
    }
    return "“You asked me what I take,” she says, under the other voice. “I am still answering. They do not get that part.”";
  }
  if (id === "cassian") {
    if (reply === "truth") {
      return "He does not make you repeat the truth for an audience. “That one stays where you put it,” he says quietly. “I am not a man who spends a confidence to win a room.”";
    }
    if (reply === "lie") {
      return "“Your fiction can wait,” he says, low. “I kept the version you meant me to keep. I also kept the tremor under it. Both are on the record.”";
    }
    return "“You asked what I would take. I have not answered in front of them. Do not confuse my silence with a poor memory.”";
  }
  if (reply === "truth") {
    return "Mar’s mask tips toward you, not toward the intruder. “You told me the true thing. I’m not spending it on them. I’m many kinds of disloyal. Not that kind. Not tonight.”";
  }
  if (reply === "lie") {
    return "“Save the second costume,” he says, almost against your ear. “I liked the first one. I liked the moment you hoped I wouldn’t. I haven’t forgotten which was which.”";
  }
  return "“You asked me what I’d take,” he says, bright and private at once. “I’m still adding it up. They can wait. I was here first, and I am vain enough to remember that you knew it.”";
}

export function theTurn(flags: Flags): string {
  const primary = primaryOf(flags.arrival);
  const other = flags.second;
  if (!primary || !other || !flags.stance) {
    return "Dawn is still a rumor. The house, having shown you two of its mouths, offers a bargain in three voices. You may answer only one.";
  }
  const otherName = shortName(other);
  let lead: string;
  if (flags.stance === "both") {
    lead =
      "You spoke to both of them, and the room lost its choreography. They are standing closer to you than to each other, which is its own confession, and they know you saw it.";
  } else if (flags.stance === "stay" && primary === "seraphine") {
    lead =
      "You stayed in Seraphine’s gravity. She is gracious about the second voice in the way of a woman who has already decided the night is hers, and who will remember that you agreed.";
  } else if (flags.stance === "stay" && primary === "cassian") {
    lead =
      "You stayed by the ledger. Cassian’s shoulders drop a fraction — for him, a confession. “I am worse at this when I have to watch you leave,” he says, and then pretends he did not.";
  } else if (flags.stance === "stay") {
    lead =
      "You stayed on the side of the laugh. Mar does not thank you. He only stands closer, as if closeness could still be mistaken for the job. It can’t, not after you chose it.";
  } else if (primary === "seraphine") {
    lead = `Seraphine’s glass stills. You turned toward ${otherName} in her hall, and she lets you see that she noticed. She does not look at ${CAST[other].object}. Looking would admit the room has changed. She has already admitted it to herself.`;
  } else if (primary === "cassian") {
    lead = `Cassian closes the ledger on his own finger. You turned toward ${otherName}. “I will not compete with a warmer room,” he says. “I will still be here when it cools. Remember that I did not beg.”`;
  } else {
    lead = `Mar’s laugh thins. You looked past him at ${otherName}. “The court calls that taste,” he says. The smile does not reach the uncovered half of his face. “I call it a small, precise cut. I will remember the hand that made it.”`;
  }
  return `${lead} Dawn is still a rumor. What follows is not a reward. It is the price of having been seen, in the order you allowed it.`;
}

export function valeOffer(flags: Flags): string {
  if (flags.reply === "lie") {
    return "“Stay in my wing. You have already paid this house in costume once. I will keep the whispers on the far side of the door, and by morning you will give me a secret that is not a performance. I learned the smell of those the night the city rewrote a man I loved and left me his handwriting.”";
  }
  if (flags.memory === "warded") {
    return "“You shut a voice out. Good. Stay, and I will keep the rest of them off you. In the morning, one true secret. I keep what lasts. I am tired of collecting guests who don’t, and I would like you to be the proof that I can.”";
  }
  if (flags.arrival === "received" && flags.reply === "truth") {
    return "“Stay. You already told me a careful truth, and I have not spent it. In my wing the whispers stop. By morning I will ask for the one that still hurts. I keep those better than the city deserves.”";
  }
  if (flags.stance === "toward" && flags.arrival === "received") {
    return "“You turned from me, and I am still offering the wing. Notice that. I will keep the whispers out. By morning you will owe me one true thing, which is the only tenderness I trust myself with.”";
  }
  return "“Stay in my wing. I had a guest who opened every voice. By morning the city had his name and I had a drawer of his handwriting. I lock my door from my side. Give me one true secret to put where an invoice cannot follow, and let me prove I can keep a person.”";
}

export function cassianOffer(flags: Flags): string {
  if (flags.memory === "seeker") {
    return "“There is a chair in the archive no one survives unchanged. You already went looking, so do not pretend the page will be light. Sit with me until dawn. I will return one page of what was taken from you. I signed the margin because I was afraid of a sentence in a mouth. I am asking you to make me braver than I was.”";
  }
  if (flags.arrival === "uninvited") {
    return "“You opened the door yourself. That is the first honest thing the lock has seen this month. Sit in the unused chair until dawn. There is a page in your hand that I took. I have not been brave enough to open the drawer in a year. Come and make me.”";
  }
  if (flags.reply === "lie") {
    return "“Sit with me until dawn, and leave the costume at the archive door. Paper can tell. I will return one page of what was taken from you. I would like, for once, not to be the only one who knows I signed for the loss.”";
  }
  return "“There is a chair in the archive no one survives unchanged. Sit with me until dawn. I will return one page of what was taken from you. I will not promise you like the handwriting. I am tired of being the only witness to my own theft.”";
}

export function marOffer(flags: Flags): string {
  if (flags.arrival === "named") {
    return "“You already gave the rain a voice. Let me show you who bought it. My arm, one night, masks optional. I was paid to deliver you unnamed. I would like, disastrously, to mean the story I tell instead.”";
  }
  if (flags.memory === "asked") {
    return "“You let one voice out. Let me show you the market it landed in. Be mine for one night — only on the arm, only in the story — and whoever flinches at your real name is a person you should not forget. I am paid to turn you. I am asking you to watch me fail at keeping it merely professional.”";
  }
  if (flags.reply === "lie") {
    return "“You’re already in costume. The lower court will think that is a gift. Be on my arm and we’ll see who flinches when it slips. I laugh first so no one hears me want anything. Do not count on the laugh. I haven’t, not since you opened your mouth.”";
  }
  return "“Lower court. Masks optional, lies supposedly mandatory. Be mine for one night — only on the arm — and whoever flinches at your name is someone you should not forget. I was sent to keep you unnamed. I am no longer sure I am willing, and I would like that uncertainty to matter to you.”";
}

export function valePressure(flags: Flags): string {
  if (flags.reply === "lie" && flags.arrival === "received") {
    return "“You paid me in costume at the door,” she says. “Do not do it again. I can smell a performance. I have buried better ones. A man I loved opened every voice, and by morning I had his handwriting and not his name. Give me something I can lock.”";
  }
  if (flags.reply === "truth" && flags.arrival === "received") {
    return "“You already gave me a careful truth. I kept it. I am asking for the one that still has blood on it — the room you told them not to open. I will remember which one you choose, and so will you.”";
  }
  if (flags.reply === "question" && flags.arrival === "received") {
    return "“You asked what I meant to take. This is the answer. I lost a guest to a city that invoices memory. I lock doors from my side so I do not lose the next one. The price is a true thing. I will know if it isn’t.”";
  }
  if (flags.stance === "toward" && flags.arrival === "received") {
    return "“You turned from me in my own hall,” she says, almost soft. “I am still offering the lock. Do not make me say that the offer is a wound. I felt the turn. I have not mislaid it.”";
  }
  if (flags.stance === "stay" && flags.arrival === "received") {
    return "“You stayed when the second voice arrived. I felt it. I am trying not to be grateful in a way you could spend. The secret, now. Make it worthy of the staying.”";
  }
  if (flags.memory === "warded") {
    return "“You shut a voice out of your own head. That is the only reason this room is a kindness and not a cabinet. Don’t spoil it with a decoy. I have room for one true thing, and I have cleared it in front of you.”";
  }
  if (flags.arrival !== "received") {
    return "“You did not knock for me,” she says. “I am offering the wing anyway. Let me keep one true thing, or tell me you would rather be rewritten the way he was. I will remember either answer. I would prefer the one that lets me sleep.”";
  }
  return "“A guest I loved opened every voice the city offered. I lock doors from my side now. Give me something worth the lock, and I will not pretend, later, that you did not know what I was asking.”";
}

export function cassianPressure(flags: Flags): string {
  if (flags.memory === "seeker") {
    return "“You went looking after I told you not to,” he says. “The page is heavier for it. I signed the margin — returned only if they come looking — because I was afraid of a sentence in a mouth. You came looking. I am grateful and guilty in the same breath. Do not tidy that for me.”";
  }
  if (flags.arrival === "uninvited" && flags.reply === "truth") {
    return "“You opened the door yourself, and you did not perform. I have not opened this drawer in a year. I was waiting for someone who would not decorate the reason. Sit with that before you decide what the page deserves.”";
  }
  if (flags.arrival === "uninvited" && flags.reply === "lie") {
    return "“You lied beautifully at the threshold. This page will not survive a second costume. If you burn it, burn it as yourself. I will know the difference, and I will remember which self you brought to the fire.”";
  }
  if (flags.stance === "toward" && flags.second === "cassian") {
    return "“You turned to me when a warmer room was on offer. I am not good at being chosen. I will try to be worth the cold. That is the most dangerous sentence I have said tonight, and I expect you to hold me to it.”";
  }
  if (flags.stance === "stay" && flags.arrival === "uninvited") {
    return "“You stayed by the ledger. I felt it, and I am worse at hiding that than I pretend. The page is yours. The guilt is mine. Try not to comfort me. I have not earned it, and I will remember if you try.”";
  }
  return "“I have not opened this drawer in a year. The handwriting is yours. The cowardice is mine. Whatever you do next, I will remember the order, and I will not pretend I was only the archivist.”";
}

export function marPressure(flags: Flags): string {
  if (flags.arrival === "named" && flags.reply === "truth") {
    return "“You gave the rain your name and then told me the truth. I have been trying to borrow a quieter name for you all night, and you keep being yourself. It’s ruining the errand. I find I don’t want the errand repaired. Remember that, if the court asks you who I was.”";
  }
  if (flags.stance === "stay" && flags.arrival === "named") {
    return "“You stayed. I didn’t thank you. If I thank you it becomes real, and real is not what they pay me for. It is, unfortunately, what I am doing. I would like the night to show that you noticed.”";
  }
  if (flags.stance === "toward" && flags.arrival === "named") {
    return "“You looked past me. I called it taste so I wouldn’t call it a cut. I’m still here, which is the part you should remember. The mask is optional. The fact that I mind is not.”";
  }
  if (flags.arrival === "named") {
    return "“You spoke to the rain before you spoke to me. The court bought that first copy. I would like, for the next hour, to be the one who knows you without invoicing it. I will remember if you let me, and I will remember, louder, if you don’t.”";
  }
  if (flags.memory === "asked") {
    return "“You let the whisper out where I could hear it. I priced it. Then I hated the price. Stay and watch who flinches, or take the mask off and ruin me properly. Either way I was here, and I was paying attention with my own face.”";
  }
  return "“I was sent to deliver you curious and unnamed. You are already more specific than the instructions allow. Whatever you do in this room, I will remember it as the night the job slipped, and I will not help them edit that out of me.”";
}

export function unboundPressure(flags: Flags): string {
  const prior =
    flags.stance === "both"
      ? "You already refused to be a secret between them. This is the same refusal, with nowhere soft to stand."
      : "You told them you would not be kept. They heard the exact words. They are repeating them, privately, in three different tempers.";
  return `${prior} Behind the roses, Seraphine is deciding whether your no was courage or a new way of being lost. Behind the paper, Cassian has left a drawer unlatched — as close as he comes to a plea. Behind the music, Mar has stopped laughing. None of them will pretend, later, that they did not feel the wait.`;
}
