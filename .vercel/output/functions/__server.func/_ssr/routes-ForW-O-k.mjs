import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as BookOpen, _ as Eye, a as Square, b as Compass, c as Scale, d as Moon, f as Link2, g as Flame, h as Flower2, i as SunMedium, l as Play, m as Heart, n as Undo2, o as Sparkles, p as KeyRound, s as SkipForward, t as X, u as Pause, v as Diamond, x as Circle, y as Crown } from "../_libs/lucide-react.mjs";
import { c as CAST, d as primaryOf, f as progressOf, l as STATS, m as shift, p as secondOf, u as freshSave } from "./router-DeWqBRWj.mjs";
import { t as publicUrl } from "./media-Ckca2FOQ.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-ForW-O-k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SCORES = {
	enter: {
		src: "/enter-veyloryth.mp3",
		title: "Enter Veyloryth",
		idle: "ENTER VEYLORYTH",
		playing: "ENTER VEYLORYTH",
		paused: "THE DOOR WAITS",
		again: "HEAR THE DOOR AGAIN"
	},
	key: {
		src: "/you-become-the-key.mp3",
		title: "You Become the Key",
		idle: "YOU BECOME THE KEY",
		playing: "YOU BECOME THE KEY",
		paused: "THE KEY WAITS",
		again: "HEAR THE KEY AGAIN"
	},
	velvet: {
		src: "/velvet-kingdoms.mp3",
		title: "Velvet Kingdoms",
		idle: "HEAR THE VELVET",
		playing: "VELVET KINGDOMS",
		paused: "THE VELVET WAITS",
		again: "HEAR THE VELVET AGAIN"
	},
	page: {
		src: "/the-page-is-yours.mp3",
		title: "The Page Is Yours",
		idle: "HEAR THE PAGE",
		playing: "THE PAGE IS YOURS",
		paused: "THE PAGE WAITS",
		again: "HEAR THE PAGE AGAIN"
	},
	door: {
		src: "/silver-key-beneath-the-glass.mp3",
		title: "Silver Key Beneath the Glass",
		idle: "HEAR THE SILVER KEY",
		playing: "THE SILVER KEY",
		paused: "THE SILVER KEY WAITS",
		again: "HEAR THE SILVER KEY AGAIN"
	}
};
var ORDER$2 = [
	"enter",
	"key",
	"velvet",
	"page",
	"door"
];
var audio = null;
var active = "enter";
var suggested = "enter";
var pinned = false;
var wants = false;
var listeners = /* @__PURE__ */ new Set();
function playingNow() {
	return Boolean(audio && !audio.paused && !audio.ended);
}
function snap() {
	const a = audio;
	const duration = a && Number.isFinite(a.duration) ? a.duration : 0;
	const next = ORDER$2[(ORDER$2.indexOf(active) + 1) % ORDER$2.length] ?? "key";
	return {
		score: active,
		next,
		playing: playingNow(),
		ended: Boolean(a?.ended),
		current: a?.currentTime ?? 0,
		duration
	};
}
function emit() {
	const next = snap();
	for (const listener of listeners) listener(next);
}
function bind(a) {
	a.preload = "auto";
	a.volume = .85;
	a.addEventListener("play", emit);
	a.addEventListener("pause", emit);
	a.addEventListener("ended", () => {
		wants = false;
		if (!pinned && suggested !== active) loadScore(suggested);
		emit();
	});
	a.addEventListener("timeupdate", emit);
	a.addEventListener("loadedmetadata", emit);
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && wants && audio?.paused && !audio.ended) audio.play();
	});
}
function el() {
	if (!audio) {
		audio = new Audio();
		bind(audio);
	}
	return audio;
}
function loadScore(id) {
	active = id;
	const a = el();
	if (a.dataset.score !== id) {
		a.pause();
		a.src = publicUrl(SCORES[id].src);
		a.dataset.score = id;
		a.load();
	}
}
function warmVoice() {
	if (typeof window === "undefined") return;
	loadScore(pinned ? active : suggested);
	emit();
}
/** Offer a score for this room. A song already playing is not cut off. */
function cueScore(id) {
	if (typeof window === "undefined") return;
	suggested = id;
	if (pinned || playingNow()) {
		emit();
		return;
	}
	loadScore(id);
	emit();
}
/** Call synchronously inside a click or tap. */
function playVoice() {
	if (typeof window === "undefined") return;
	if (!pinned && !playingNow() && active !== suggested) loadScore(suggested);
	const a = el();
	if (a.dataset.score !== active) loadScore(active);
	if (a.ended) a.currentTime = 0;
	wants = true;
	a.play().catch(() => {
		wants = false;
		emit();
	});
}
function pauseVoice() {
	wants = false;
	audio?.pause();
}
function toggleVoice() {
	if (!playingNow()) playVoice();
	else pauseVoice();
}
function cycleScore() {
	if (typeof window === "undefined") return;
	const from = active;
	const next = ORDER$2[(ORDER$2.indexOf(from) + 1) % ORDER$2.length] ?? "key";
	pinned = true;
	suggested = next;
	const resume = playingNow() || wants;
	loadScore(next);
	if (resume) {
		wants = true;
		const a = el();
		const start = () => {
			a.play().catch(() => {
				wants = false;
				emit();
			});
		};
		if (a.readyState >= 2) start();
		else a.addEventListener("canplay", start, { once: true });
	}
	emit();
}
function subscribeVoice(listener) {
	listeners.add(listener);
	listener(snap());
	return () => listeners.delete(listener);
}
function shortName$1(id) {
	if (id === "seraphine") return "Lady Vale";
	if (id === "cassian") return "Cassian";
	return "Mar";
}
function earlyHold(id, flags) {
	const reply = flags.reply;
	if (id === "seraphine") {
		if (flags.arrival === "received" && reply === "truth") return "You knocked so she would watch, then told her a careful truth, and she believed it — a rarity she has already decided to keep.";
		if (flags.arrival === "received" && reply === "lie") return "You knocked so she would watch, then offered a beautiful lie; she kept the costume and refused the story.";
		if (flags.arrival === "received" && reply === "question") return "You knocked so she would watch, then asked what she meant to take — the question she has wanted since the city rewrote a guest she loved.";
		if (flags.arrival === "received") return "You knocked so she would see you do it, and she did, already choosing which part of you she will lock from her side.";
		if (flags.arrival === "uninvited" && reply === "truth") return "You opened her door without her, and she heard that the careful truth was spent on the archivist, which she filed beside the insult.";
		if (flags.arrival === "uninvited" && reply === "lie") return "You opened her door without her, and she smelled the lie you told him from her own wing.";
		if (flags.arrival === "uninvited" && reply === "question") return "You opened her door without her, and she heard you ask him what he meant to take — a question she would have preferred.";
		if (flags.arrival === "uninvited") return "You opened her door without waiting, and she has not forgiven the elegance of it.";
		if (flags.arrival === "named" && reply === "lie") return "You gave the rain your voice before you gave it to her, and she smelled the costume from another room.";
		if (flags.arrival === "named" && reply === "truth") return "You gave the rain your voice, and she heard that the careful truth went to the court, not to her.";
		if (flags.arrival === "named" && reply === "question") return "You gave the rain your voice, and she heard you turn a blade on Marcellus before she could be asked anything at all.";
		if (flags.arrival === "named") return "You gave your voice to the rain before you gave it to her, and she heard the city take the first copy.";
		return "She is keeping a place for you the way she keeps keys: against the skin, where an invoice cannot reach.";
	}
	if (id === "cassian") {
		if (flags.arrival === "uninvited" && reply === "truth") return "You opened a door that did not ask, then refused to decorate the reason, and he has been waiting a year for a guest who would not perform.";
		if (flags.arrival === "uninvited" && reply === "lie") return "You opened his door and arrived in costume; he numbered the lie before he numbered you, and hated how neatly it filed.";
		if (flags.arrival === "uninvited" && reply === "question") return "You opened his door and asked what he meant to take, and he almost answered — the initials on the page are why he did not.";
		if (flags.arrival === "uninvited") return "You did not wait to be received; the lock has your handwriting, and so does a drawer he has not opened in a year.";
		if (reply === "truth") return "He was not the one you told, but he heard the careful truth, and truths are how he knows which drawer to open.";
		if (reply === "lie") return "He heard the beautiful lie from the other wing; it filed neatly, and he resents how well he files what he wishes were messier.";
		if (reply === "question") return "He heard you ask what would be taken, and he has been the answer to that question before.";
		if (flags.arrival) return "He was not at the door, which has never stopped him from having the minutes already numbered.";
		return "He knows the shape of a sentence you have not remembered yet, and he signed the margin anyway.";
	}
	if (flags.arrival === "named" && reply === "truth") return "You spoke your name to the rain and then declined to dress the reason, and the curiosity he was sent to collect has started looking like a person.";
	if (flags.arrival === "named" && reply === "lie") return "You gave the city your voice and then a beautiful lie; he adores the costume and has not reported how much of the adoring is still the job.";
	if (flags.arrival === "named" && reply === "question") return "You asked what he meant to take, out loud, in a city that sells names before breakfast, and the laugh he used for cover did not survive the question.";
	if (flags.arrival === "named") return "You gave the rain your voice; he was sent to meet whoever was reckless enough, and you have already broken the order to remain unnamed.";
	if (reply === "lie") return "He arrived laughing, which is how he hides that he was sent, and he is already pricing the costume you wore for someone else.";
	if (reply === "truth") return "The court told him you led with a careful truth, and he is offended by how badly he wants a ledger for something he cannot sell.";
	if (reply === "question") return "He heard you turn the blade around before he could offer his arm, and he likes a guest who will not be delivered quietly.";
	return "He smiled like a man on an errand, the errand was you, and the smile is becoming inconvenient.";
}
function memoryNote(id, flags) {
	const memory = flags.memory;
	if (!memory) return "";
	const witnessed = primaryOf(flags.arrival) === id;
	if (id === "seraphine") {
		if (memory === "warded") return witnessed ? "You shut a voice out in front of her, which is why she has not written you off as a guest who lasts a week." : "She was told you shut a voice out of your own head, and she has decided, grudgingly, that you might last.";
		if (memory === "seeker") return witnessed ? "You chased a room she had not given you, and she is calling the chase ambition, for now, rather than theft." : "She heard you went hunting a sealed room, and she dislikes other people invoicing her guests for tours.";
		return witnessed ? "You asked her, aloud, whether she had heard the city, and she now shares a knife she would rather have held alone." : "You let the whisper out loud for someone else, and she felt the knife leave her hand.";
	}
	if (id === "cassian") {
		if (memory === "seeker") return witnessed ? "You followed the windowless room after he said don’t, and he was speaking to himself as much as to you." : "He felt the sealed room open a finger’s width, and he knows it was your hands on the memory.";
		if (memory === "warded") return witnessed ? "You closed the voice in front of him; he called it a mercy and told you not to be proud, because pride opens the drawer he guards." : "He was told you warded yourself, and he has filed the mercy where he keeps the few he respects.";
		return witnessed ? "You repeated the whisper where he could hear it, and he now has a witness, which is how his private thefts become law." : "Someone told him the whisper was spoken aloud, and he has already notarized the fact that you allowed a witness.";
	}
	if (memory === "asked") return witnessed ? "You let the whisper out where he could price it, and then he comforted you anyway, which is the part he did not invoice." : "He heard secondhand that you shared the city’s sentence, and he is angry the market got it before he did.";
	if (memory === "seeker") return witnessed ? "You went hunting a memory in front of him, and the laugh he used for cover did not hide that he hated watching you take the bait." : "He laughed when he heard you had chased a memory, and the laugh arrived late, which is how he sounds when he is afraid for someone.";
	return witnessed ? "You shut a door inside yourself where he could see it, and he warned you that the city uses people who think they closed one — he does not usually warn." : "He was told you warded a door inside your own head, and he has decided the warning he would have given is now a debt.";
}
function stanceNote(id, flags) {
	const primary = primaryOf(flags.arrival);
	const second = flags.second;
	if (!flags.stance || !primary || !second) return "";
	if (id === "seraphine") {
		if (flags.stance === "stay" && primary === "seraphine") return "When the second voice arrived you stayed beside her, and she is trying not to be grateful in a way you could spend.";
		if (flags.stance === "toward" && primary === "seraphine") return "You turned from her in her own hall, and she let you see that she noticed.";
		if (flags.stance === "toward" && second === "seraphine") return "You turned to her when you did not have to, and she is unused to being chosen at all.";
		if (flags.stance === "stay" && second === "seraphine") return "You did not turn to her, and the smile she gave the room arrived a fraction late.";
		if (flags.stance === "both") return "You would not be a secret between them, which she calls discourtesy and means as praise.";
		return "She was not in the room when you chose a side; the roses told her, and she is precise about the slight.";
	}
	if (id === "cassian") {
		if (flags.stance === "stay" && primary === "cassian") return "You stayed by the ledger, and for him that was a confession he did not have to beg for.";
		if (flags.stance === "toward" && primary === "cassian") return "You turned from the page toward a warmer voice, and he will still be there when it cools — he wants you to know he clocked the turn.";
		if (flags.stance === "toward" && second === "cassian") return "You faced him when a softer room was on offer, and he is trying, badly, to be worth the cold.";
		if (flags.stance === "stay" && second === "cassian") return "You did not turn to him, and he has already written the omission down as if it were a date.";
		if (flags.stance === "both") return "You spoke to both of them in the open, and he respects a witness more than a favorite.";
		return "He read the turn in the margins before anyone reported it, and being left out of the choosing has not stopped him keeping it.";
	}
	if (flags.stance === "stay" && primary === "mar") return "You stayed on the side of his laugh; he did not thank you, he only stood closer, and the closeness is the tell.";
	if (flags.stance === "toward" && primary === "mar") return "You looked past him at the second voice; he called it taste so he would not have to call it a cut.";
	if (flags.stance === "toward" && second === "mar") return "You turned toward the mask in front of someone who does not like to share, and he is going to be unbearable about it, and a little afraid.";
	if (flags.stance === "stay" && second === "mar") return "You did not turn to him, and he laughed on time, which is how he hides a miss.";
	if (flags.stance === "both") return "You refused to let him perform you into a secret, and the laugh did not quite survive it.";
	return "He was not invited to the choosing; he heard it in the music anyway and has decided the omission was personal.";
}
function lateHold(id, flags) {
	const night = flags.night;
	const pact = flags.pact;
	if (id === "seraphine") {
		if (night === "secret-given") return "You put a true wound in her keeping — the room you asked them not to open — and she wears it where no one else is allowed to read it.";
		if (night === "decoy") return "The secret you paid her was empty; she polished it out of manners and has already labeled a drawer for the real one.";
		if (night === "withheld") return "You would not pay her, she smiled, and the key she had made does not open the door you think it does.";
		if (night === "followed") return "You hunted the woman who wore her rose, and she was not ready to be recognized; she will not pretend the flinch was only the court’s.";
		if (night === "accused") return "By morning she knew you had named his initials, and she is unsettled that you will accuse a man and still not give her anything of yours.";
		if (night === "page-read") return "She heard you memorized a lock instead of a name, and she understands the tactic too well to be comfortable.";
		if (night === "burned") return "She smelled ash on you and knew whose page it had been, and she has not decided whether to admire the nerve or fear it.";
		if (night === "stayed-masked") return "You let the lower court see you as his for a night, and she felt the loan; she does not lend.";
		if (night === "unmasked") return "You took the mask off in his court, and by morning she had heard three versions of your face, none of them given to her first.";
		if (night === "opened-alone") return "You took a key that opens nothing in her house; she knows the lock it does open, and she is not ready to say so.";
		if (night === "waited-alone") return "You made her come to you in the corridor, and when she said the house would not stay patient, she was speaking about herself.";
		if (night === "tested") return "You knocked on her door and did not enter; she heard the knock, and she will remember the refusal more tenderly than a visit.";
		if (pact === "vale") return "You accepted her wing, and she has already decided that whatever you give her will not be written down.";
		if (pact === "archive") return "You sat in his chair instead of her wing, and she felt a loyalty she did not request and will not return.";
		if (pact === "court") return "You left on Marcellus’s arm, and she has decided the lower court borrowed something she meant to lock.";
		if (pact === "unbound") return "You refused every claim, including hers, and in her house that clarity is a kind of kiss she did not ask to receive.";
		return "";
	}
	if (id === "cassian") {
		if (night === "accused") return "You named his initials aloud, and he still cannot tell whether handing the page back was mercy or a second theft.";
		if (night === "page-read") return "You read the line until it hurt — give them a lock instead of your name — and he will not pretend he did not hear you choose the sentence he was too much of a coward to say.";
		if (night === "burned") return "You burned the page; he looked relieved before he looked ruined, because he wanted the sentence in a mouth and let you give it to ash anyway.";
		if (night === "secret-given") return "He knows you gave her a true wound, and he is afraid the secret will be safer with her than the page ever was with him.";
		if (night === "decoy") return "He could tell from the corridor that the secret was empty, and he has noted that you will pay a beautiful woman in nothing when you are frightened.";
		if (night === "withheld") return "You refused her at the last moment; he respects the no, and he has written it beside his own year of refusing to open a drawer.";
		if (night === "followed") return "You left the mask to hunt a rose seal, and he has already cross-referenced the seal with a theft he hoped you would not find first.";
		if (night === "stayed-masked") return "You stayed a borrowed story, and he has underlined borrowed twice, because borrowed is how pages leave his archive.";
		if (night === "unmasked") return "You let the court have your face, and he is angry in the precise way of a man who wanted to be the one you trusted with it.";
		if (night === "opened-alone") return "You took a key that opens nothing in this house, and he went the color of unread paper because he knows the lock.";
		if (night === "waited-alone") return "You waited, and he was one of the three who came; he will remember that you did not make any of them the price of your staying.";
		if (night === "tested") return "You knocked on all three doors and entered none, and he has filed you under dangerous guest, with a smaller note in his own hand: still looking.";
		if (pact === "archive") return "You agreed to sit where pages change people, and he is watching your hands, not your face, because the city edits faces and he is tired of helping.";
		if (pact === "vale") return "You took her wing instead of the unused chair, and he left the page out until the candles failed.";
		if (pact === "court") return "You went with the mask, and he has amended the list to say you were borrowed.";
		if (pact === "unbound") return "You belonged to none of them, which he respects and fears in the same ink, because an unclaimed guest is how locks become legends.";
		return "";
	}
	if (night === "unmasked") return "You took the mask off; he brought you to be useful and unnamed, you were seen instead, and wanting you was not in the instructions.";
	if (night === "followed") return "You left his arm to hunt the rose seal, he let you, and that permission was the tell he was not supposed to give.";
	if (night === "stayed-masked") return "You stayed his story, and he has not written the report, because the report would have to admit how much of the night he meant.";
	if (night === "secret-given") return "He heard you gave her something real, and the jealousy surprised him more than the information did.";
	if (night === "decoy") return "He knows you paid her in a beautiful emptiness, and he is professionally impressed and privately disappointed.";
	if (night === "withheld") return "You refused her, and he is delighted in a way he will later recognize as relief that you can say no to a lock.";
	if (night === "accused") return "You accused the archivist by name, and Mar has put that courage somewhere he usually keeps blackmail, and is not using it.";
	if (night === "page-read") return "You memorized a lock instead of a name, and he has started to wonder whether the story he is paid to tell is the smaller one.";
	if (night === "burned") return "You burned a page of yourself where the clerk could see, and Mar has gone quiet in the way he does when a plan meets a person.";
	if (night === "opened-alone") return "You took a key and no one’s arm, and he is insulted and a little in awe, which he will describe later as taste.";
	if (night === "waited-alone") return "You made all three of them come to you, and he arrived still trying to look as if the waiting had been his idea.";
	if (night === "tested") return "You knocked on his door and did not enter, and he heard it; the laugh he prepared never got used.";
	if (pact === "court") return "You took his arm knowing the court borrows what it praises, and he felt you know, and has not decided whether to be grateful or careful.";
	if (pact === "vale") return "You chose her lock over his arm, and he will tell the court you were spoken for, and will not mention the fury and the relief arrived together.";
	if (pact === "archive") return "You went to the archive, and he is angry that what he actually wanted was you somewhere he could not sell.";
	if (pact === "unbound") return "You refused his arm along with the rest, and the respect has professionally ruined him.";
	return "";
}
function worldHold(id, flags) {
	if (!flags.look && !flags.vow) return "";
	const arch = flags.look === "cathedral" ? "the cathedral where desire is called salvation" : flags.look === "city" ? "the city under the blood moon" : flags.look === "sanctum" ? "the sanctum that would not open" : "the hall between worlds";
	if (!flags.vow) {
		if (id === "seraphine") return `She felt you stop before ${arch}. She is not ready to share you with a second house.`;
		if (id === "cassian") return `He has already written down that you faced ${arch}. A new world, to him, is only a new drawer.`;
		return `He heard you were looking at ${arch}. He wants the story, and he is angry that he wants it for himself.`;
	}
	if (id === "seraphine") {
		if (flags.vow === "feather") return `You reached for a feather in ${arch}. She felt it as if it had been pulled from a wing she locks from her side.`;
		if (flags.vow === "name") return "You spoke the name Kishon where she could hear it. She will not pretend the syllable did not find her.";
		return `You turned from a mirror in ${arch}. She approves of the shadow, and she hates that you may have learned it from her.`;
	}
	if (id === "cassian") {
		if (flags.vow === "feather") return "You took a truth the mirror was keeping. He numbered it beside the page he still has not earned the right to open.";
		if (flags.vow === "name") return "You spoke Kishon aloud. He wrote the name before he decided whether a name spoken is a mercy or a law.";
		return "You left a truth in shadow. He knows that trick. It is how his drawer stayed shut for a year.";
	}
	if (flags.vow === "feather") return "You reached, in front of a mirror, for a thing that could ruin a man. He is impressed, and unsteady, and he will not invoice either feeling.";
	if (flags.vow === "name") return "You said Kishon. He will not sell the name. The not-selling is the most expensive thing he has done tonight.";
	return "You turned away from the glass. He called it taste. He wanted, inconveniently, to see the face you spared yourself.";
}
function diaryHold(id, flags) {
	if (!flags.tide) return "";
	const home = flags.approach === "note" ? "You made her warn Richard, and Rose, before the Gulf could lie for her." : flags.approach === "speed" ? "You sent her out before the house was told." : flags.approach === "water" ? "You spent her mind on the water before you trusted her feet." : "";
	if (id === "seraphine") return [
		flags.tide === "ocean" ? "She felt you make a woman carry a grieving monster to the sea that took his love, and then let the sea finish the work. Mercy and murder arrived as the same hand." : flags.tide === "sink" ? "You sank a paradise and refused it a funeral. She is not shocked. She is watching how little you hesitated." : "You freed the guests and left the hunger in the roots. She wanted the living saved. She is angry the shore still knows how to be beautiful.",
		home,
		flags.lily === "truth" ? "She heard Juliet say the love was not returned. Clean hurt. She keeps those." : flags.lily === "hope" ? "You let Lily leave on a maybe. Seraphine knows a delayed no, and she does not admire it." : flags.lily === "kind" ? "You had Juliet send Lily toward a life that could answer her. A refusal that still wishes the refused person well. She respects it." : ""
	].filter(Boolean).join(" ");
	if (id === "cassian") return [
		flags.tide === "ocean" ? "He has numbered the failed spell: a fish, a grief, a paradise that was a mistake with roots. You used the dead man’s key. He approves of evidence, and he is afraid of how neatly it killed." : flags.tide === "sink" ? "You closed the case without the key the dead offered. He has filed it under inventions, beside the drawer he still will not open." : "You freed the conscious dead and left the maker planted. He has written ‘incomplete’ in a hand that wishes it were braver.",
		home,
		flags.lily === "hope" ? "The maybe you allowed Lily is a lie in a margin. He knows that genre. He invented it." : flags.lily === "truth" ? "Juliet told the truth and let the woman run. He wrote the sentence down before he decided whether truth was a mercy." : flags.lily === "kind" ? "You would not let the diary flirt with a future Juliet does not feel. He finds the restraint expensive, and correct." : ""
	].filter(Boolean).join(" ");
	return [
		flags.tide === "ocean" ? "You gave a monster the dignity of the place his love died, and then you drowned what was left. He cannot invoice the feeling. He has tried." : flags.tide === "sink" ? "You would not negotiate with a shore that eats people. He respects the refusal. It sounds like a rate he was once paid to have." : "You saved the guests and left the beast its beauty. He wanted the story. He is angry that he also wanted the people to stay people.",
		home,
		flags.lily === "truth" ? "Juliet would not sell Lily a love she does not feel. The not-selling rhymes with a choice he made about a name, and he knows you heard the rhyme." : flags.lily === "hope" ? "You let Lily hope. He calls it professional. He hates that the word still fits in his mouth." : flags.lily === "kind" ? "You sent Lily toward a family that is not a rescue. He is quieter about that than he meant to be." : ""
	].filter(Boolean).join(" ");
}
function entryHold(id, flags) {
	if (!flags.entryAct) return "";
	if (id === "seraphine") return (flags.entryAct === "spoke" ? "You spoke Lior Quill’s unsigned line into the archive. She felt a secret she could lock, and she has not locked it." : flags.entryAct === "blank" ? "You left Lior’s margin blank. She noticed a lock you did not turn." : "You set your own sentence beside Lior’s and did not take their wording. The secret stayed theirs, which she can respect.") + (flags.entryRevise === "gave-back" ? " You gave the line back. She kept both moments." : flags.entryRevise === "remembered-late" ? " You spoke it later. She has the blank and the speaking, in that order." : flags.entryRevise === "rewrote-beside" ? " You wrote a second beside. She has not thrown out the first." : "");
	if (id === "cassian") return (flags.entryAct === "spoke" ? "You put Lior’s line on the record. He has not numbered it. He is trying to leave a margin unnumbered on purpose." : flags.entryAct === "blank" ? "You left Lior unwritten. He has filed the absence, which is not the same as filing the person." : "You signed a line of your own beside Lior’s draft. He can quote you without quoting them.") + (flags.entryRevise === "gave-back" ? " You unsigned it. The spoken line is still in the order." : flags.entryRevise === "remembered-late" ? " You spoke the line on a later page. The blank remains underneath." : flags.entryRevise === "rewrote-beside" ? " You replaced your beside. The first beside is still visible." : "");
	return (flags.entryAct === "spoke" ? "You kept Lior’s wording. He will not sell it. He also will not pretend the keeping was free of consequence." : flags.entryAct === "blank" ? "You did not finish Lior. He wanted the story, and he is letting the blank stand without invoicing it." : "You wrote the meeting and not the person. He can mean that story without putting a price on their sentence.") + (flags.entryRevise === "gave-back" ? " You gave the sentence back. He heard the order and left it in that order." : flags.entryRevise === "remembered-late" ? " You remembered the line later. He has both, and he has not called either one the true you." : flags.entryRevise === "rewrote-beside" ? " You chose a different beside. He kept the first one where you can see it." : "");
}
function emberHold(id, flags) {
	if (!flags.emberUse) return "";
	if (id === "seraphine") {
		if (flags.emberUse === "hold") return "You let the mirror name the heat The Emberveined, and you held it. She knows discipline. She is watching whether it is a lock.";
		if (flags.emberUse === "spend") return "You spent the heat where something could move. She felt the cost. She has not called it cruelty, and she has not called it virtue.";
		if (flags.emberUse === "give") return "You gave the heated moment to someone who was not afraid of you. She is not sure whether that was strength. She knows it was chosen.";
		return "The mirror offered you The Angry, and the prettier name. You refused both as a title. She keeps the refusal.";
	}
	if (id === "cassian") {
		if (flags.emberUse === "hold") return "He wrote that you held the heat and did not raise your voice. He has not written that you are an angry person. He wrote the action.";
		if (flags.emberUse === "spend") return "You spent the heat in front of the glass. He numbered the cost. He did not number a temperament.";
		if (flags.emberUse === "give") return "You handed the moment on. He has the order: the heat was named, then it was given. He will not collapse those into one fact.";
		return "You looked at the word the mirror had for the heat and left it unsigned. He approves of an unnamed margin more than he meant to.";
	}
	if (flags.emberUse === "hold") return "You kept the heat and called the terms. He will not invoice the temper. He noticed you did not spend it on a person.";
	if (flags.emberUse === "spend") return "You spent the heat where a thing could move. He wanted the story of the cost. He is not selling the story of your character.";
	if (flags.emberUse === "give") return "You gave the moment away. He trusts that more than a performance of control, and he has not said so twice.";
	return "You refused The Emberveined. He heard the plainer word and let it stay plain.";
}
/** What this person is holding, in the order you gave it to them. */
function remembers(id, flags) {
	return [
		earlyHold(id, flags),
		memoryNote(id, flags),
		stanceNote(id, flags),
		lateHold(id, flags),
		entryHold(id, flags),
		worldHold(id, flags),
		emberHold(id, flags),
		diaryHold(id, flags)
	].filter(Boolean).join(" ");
}
function spokenAtDawn(id, flags) {
	if (id === "seraphine") return valeAloud(flags);
	if (id === "cassian") return cassianAloud(flags);
	return marAloud(flags);
}
function valeAloud(flags) {
	if (flags.night === "secret-given") return "“You gave me a true wound. I have not written it down. If the city asks, I will hand it a key that opens nothing, and I will keep you. I watched how you arrived. I will not let either of us pretend the order was different.”";
	if (flags.night === "decoy") return "“The secret was empty. I polished it, because I am polite. Bring the real one, or I will start to love you less carefully. I can still smell the first thing you tried to sell me.”";
	if (flags.night === "withheld") return "“You would not pay. I smiled. The key I had made does not open the door you think. I will offer it as a joke. We will both remember it isn’t one.”";
	if (flags.night === "followed") return "“You hunted my rose. I was not ready to be seen by you, and you saw me anyway. Do not apologize. I will remember the recognition longer than I will remember the chase.”";
	if (flags.pact === "archive") return "“You sat in his chair instead of my wing. I felt the choice. I am keeping a locked room for you anyway. Do not make me the only one who admits I offered.”";
	if (flags.pact === "court") return "“You left on his arm. I watched the exact moment you decided I could wait. Come back before the story he told becomes the only copy of you.”";
	if (flags.pact === "unbound") return "“You refused me. In this house that is a kind of kiss. I have not decided whether to be insulted or devoted, and I will remember the refusal while I decide.”";
	if (flags.arrival === "received" && flags.reply === "truth") return "“You knocked so I would watch, and then you told me the truth. I am unused to guests who do both. I will not forget the order.”";
	if (flags.memory === "warded") return "“You shut a voice out. That is why I have not written you off. Week-long guests open every door. You didn’t. I wanted you to know I was keeping score in your favor.”";
	return "“I watched your hands the way a locksmith watches a key she did not cut. I intend to. A man I loved was rewritten by morning. I am not losing the next one without a fight I will admit to.”";
}
function cassianAloud(flags) {
	if (flags.night === "accused") return "“You named my initials. Good. I took the page because a mouth was not safe for it, and I have not decided if giving it back was mercy. I will remember that you made me hear my own crime in your voice.”";
	if (flags.night === "page-read") return "“You read it until it hurt. Give them a lock instead of your name. I was too much of a coward to say that aloud. You were not. That courage is on the record now, in my hand and in yours.”";
	if (flags.night === "burned") return "“You burned it. I looked relieved before I looked ruined. I wanted the sentence back in a mouth, not in ash, and I let you anyway. We are both going to have to live with the order of that.”";
	if (flags.night === "opened-alone") return "“The key in your palm opens nothing here. I saw it, and you saw me see it. I know the lock. When you are ready to ask, ask. I will not pretend I was only passing in the corridor.”";
	if (flags.pact && flags.pact !== "archive") return "“You did not sit with me. I left the page out until the candles gave up. I have not opened that drawer in a year. I was hoping you would make me, and I will remember that you didn’t.”";
	if (flags.arrival === "uninvited" && flags.reply === "truth") return "“You opened a door that did not ask, and then you told the truth. I have been waiting for someone who would not perform. Do not make me wait again. I am worse at honesty the second time.”";
	if (flags.memory === "seeker") return "“You followed the windowless room after I said don’t. I was speaking to myself. I heard you go anyway. That is already a kind of trust, and I am bad at those, so I am saying it while I still can.”";
	return "“I know the shape of a sentence you have not remembered yet. I signed the margin. If you come looking, I will not pretend I was only the archivist.”";
}
function marAloud(flags) {
	if (flags.night === "unmasked") return "“You took the mask off. I brought you to be useful and unnamed. You were seen. Wanting you was not in the instructions, and I am keeping the revision where they cannot edit it back.”";
	if (flags.night === "followed") return "“You left my arm. I let you. That was the tell, and you heard it. I was meant to deliver you curious, not to care where you hunted. I care. Unfortunate, for my employers. Memorable, for me.”";
	if (flags.night === "stayed-masked") return "“You stayed my story. I am paid to turn guests. I have not written the report, because the report would have to say how much of tonight I meant, and I want you to be the one who knows that first.”";
	if (flags.pact && flags.pact !== "court") return "“You didn’t take my arm. I’ll tell the court you were unavailable. I won’t tell them I was relieved and furious and a little in love with the refusal. I’m telling you. Remember which version is the true one.”";
	if (flags.arrival === "named" && flags.reply === "truth") return "“You gave the rain your name and then told me the truth. I have been trying to borrow a quieter one for you all night, and you keep being yourself. It’s ruining the errand. Leave it ruined.”";
	if (flags.arrival === "named") return "“You spoke to the rain before you spoke to me. The court bought that first copy. You keep being yourself anyway. It’s a problem I don’t want solved, and I will be unbearable if you forget I said so.”";
	return "“I smiled like a man on an errand. The errand was you. The smile is real now, which is professionally disastrous, and I would like you to remember that I admitted it while I still had the nerve.”";
}
var REPLIES = {
	seraphine: {
		truth: "She does not fill the silence. “You did not decorate it. I will remember that when the rest of the night tries to make you into a story.”",
		lie: "Her smile arrives a half-second late. “A beautiful lie. I have worn better, and I have buried worse. The city heard the costume. I heard the person who needed one. Both of those will still be true at dawn.”",
		question: "“There,” she says softly. “You asked what I meant to take. Most guests wait until I have already taken it. I will remember that you did not wait.”"
	},
	cassian: {
		truth: "He does not look away from your hands. “A careful truth. I have signed worse margins for less honesty. Do not waste it unless you mean to come looking for the rest.”",
		lie: "He turns a page he does not need to turn. “Filed. Lies are tidy. You are not, which is the part I am going to keep, whether you meant to give it to me or not.”",
		question: "“You asked what would be taken.” The ink on his wrist is old. He looks at it anyway. “I have been the answer before. I would prefer, tonight, not to be again. I will remember that you asked before I confessed.”"
	},
	mar: {
		truth: "The grin falters, which on him is rarer than kindness. “A careful truth, to me. I don’t have a ledger for those. Don’t tell the court. It would ruin my rate, and it would prove I was listening with my own ears.”",
		lie: "He laughs, delighted and a little hurt. “Already in costume. The court will adore you. I was hoping, selfishly, for one thing that wasn’t for sale. I’ll remember the hope. It’s unprofessional.”",
		question: "“You asked what I mean to take.” The mask tilts. “A night. A name I can borrow. And, if I am sloppy, the moment I start meaning it. You asked in time. I won’t pretend I didn’t hear the timing.”"
	}
};
function replyTo(id, flags) {
	return REPLIES[id][flags.reply ?? "truth"];
}
var OVERHEARD = {
	seraphine: {
		truth: "“A careful truth, I’m told, and not to me.” She looks at you, not at the person who received it. “I don’t mind the address. I mind that I already believe you. That will be inconvenient for both of us.”",
		lie: "“A beautiful lie has been reported to me.” The warmth stays in her voice, which is how she sounds when she is angry. “I can admire a costume from another wing. I will still ask who was underneath it, and I will remember if you refuse.”",
		question: "“You asked what they meant to take.” She almost smiles. “I have wanted to be asked that since a guest of mine was rewritten by morning. You spent the question elsewhere. I heard it anyway.”"
	},
	cassian: {
		truth: "“You told the truth to someone else,” he says. “Mask or lady, it doesn’t matter. Truths are how I know which drawer to open. I have already numbered yours. Do not look surprised. I was always going to.”",
		lie: "“A beautiful lie, I’m told.” He does not sound impressed. “It will file neatly, which is not a kindness. When you are ready to say the unlovely version, the margin is waiting, and I will know if the second telling contradicts the first.”",
		question: "“You asked what would be taken before anyone volunteered it.” He nods once, as if notarizing the nerve. “Good. The last person who waited was rewritten. I would prefer not to archive you that way.”"
	},
	mar: {
		truth: "“Oh, a careful truth, and I missed it.” He presses a hand over his heart, only half mocking. “Tragic. The walls charge interest. Next one you tell, tell it where I can be ruined by it properly.”",
		lie: "“You arrived in costume. Delightful. The city has already bought a ticket.” His voice drops, and for a moment he is not performing. “I can tell the difference. I wish I couldn’t. I’ll remember which version you give me next.”",
		question: "“You asked what they meant to take. Bold, for a first night.” He starts the smile he uses when he is pricing something, then doesn’t. “Ask me again later, when I have decided whether the honest answer would get me dismissed.”"
	}
};
function overheard(id, flags) {
	return OVERHEARD[id][flags.reply ?? "truth"];
}
function stillWithYou(id, flags) {
	const reply = flags.reply ?? "truth";
	if (id === "seraphine") {
		if (reply === "truth") return "She does not repeat your careful truth in front of the newcomer. The secrecy is the intimacy, and she looks at you so you will feel her keeping it.";
		if (reply === "lie") return "“We will discuss the costume later,” she murmurs, only for you. “I have not forgotten which sentences were silk.”";
		return "“You asked me what I take,” she says, under the other voice. “I am still answering. They do not get that part.”";
	}
	if (id === "cassian") {
		if (reply === "truth") return "He does not make you repeat the truth for an audience. “That one stays where you put it,” he says quietly. “I am not a man who spends a confidence to win a room.”";
		if (reply === "lie") return "“Your fiction can wait,” he says, low. “I kept the version you meant me to keep. I also kept the tremor under it. Both are on the record.”";
		return "“You asked what I would take. I have not answered in front of them. Do not confuse my silence with a poor memory.”";
	}
	if (reply === "truth") return "Mar’s mask tips toward you, not toward the intruder. “You told me the true thing. I’m not spending it on them. I’m many kinds of disloyal. Not that kind. Not tonight.”";
	if (reply === "lie") return "“Save the second costume,” he says, almost against your ear. “I liked the first one. I liked the moment you hoped I wouldn’t. I haven’t forgotten which was which.”";
	return "“You asked me what I’d take,” he says, bright and private at once. “I’m still adding it up. They can wait. I was here first, and I am vain enough to remember that you knew it.”";
}
function theTurn(flags) {
	const primary = primaryOf(flags.arrival);
	const other = flags.second;
	if (!primary || !other || !flags.stance) return "Dawn is still a rumor. The house, having shown you two of its mouths, offers a bargain in three voices. You may answer only one.";
	const otherName = shortName$1(other);
	let lead;
	if (flags.stance === "both") lead = "You spoke to both of them, and the room lost its choreography. They are standing closer to you than to each other, which is its own confession, and they know you saw it.";
	else if (flags.stance === "stay" && primary === "seraphine") lead = "You stayed in Seraphine’s gravity. She is gracious about the second voice in the way of a woman who has already decided the night is hers, and who will remember that you agreed.";
	else if (flags.stance === "stay" && primary === "cassian") lead = "You stayed by the ledger. Cassian’s shoulders drop a fraction — for him, a confession. “I am worse at this when I have to watch you leave,” he says, and then pretends he did not.";
	else if (flags.stance === "stay") lead = "You stayed on the side of the laugh. Mar does not thank you. He only stands closer, as if closeness could still be mistaken for the job. It can’t, not after you chose it.";
	else if (primary === "seraphine") lead = `Seraphine’s glass stills. You turned toward ${otherName} in her hall, and she lets you see that she noticed. She does not look at ${CAST[other].object}. Looking would admit the room has changed. She has already admitted it to herself.`;
	else if (primary === "cassian") lead = `Cassian closes the ledger on his own finger. You turned toward ${otherName}. “I will not compete with a warmer room,” he says. “I will still be here when it cools. Remember that I did not beg.”`;
	else lead = `Mar’s laugh thins. You looked past him at ${otherName}. “The court calls that taste,” he says. The smile does not reach the uncovered half of his face. “I call it a small, precise cut. I will remember the hand that made it.”`;
	return `${lead} Dawn is still a rumor. What follows is not a reward. It is the price of having been seen, in the order you allowed it.`;
}
function valeOffer(flags) {
	if (flags.reply === "lie") return "“Stay in my wing. You have already paid this house in costume once. I will keep the whispers on the far side of the door, and by morning you will give me a secret that is not a performance. I learned the smell of those the night the city rewrote a man I loved and left me his handwriting.”";
	if (flags.memory === "warded") return "“You shut a voice out. Good. Stay, and I will keep the rest of them off you. In the morning, one true secret. I keep what lasts. I am tired of collecting guests who don’t, and I would like you to be the proof that I can.”";
	if (flags.arrival === "received" && flags.reply === "truth") return "“Stay. You already told me a careful truth, and I have not spent it. In my wing the whispers stop. By morning I will ask for the one that still hurts. I keep those better than the city deserves.”";
	if (flags.stance === "toward" && flags.arrival === "received") return "“You turned from me, and I am still offering the wing. Notice that. I will keep the whispers out. By morning you will owe me one true thing, which is the only tenderness I trust myself with.”";
	return "“Stay in my wing. I had a guest who opened every voice. By morning the city had his name and I had a drawer of his handwriting. I lock my door from my side. Give me one true secret to put where an invoice cannot follow, and let me prove I can keep a person.”";
}
function cassianOffer(flags) {
	if (flags.memory === "seeker") return "“There is a chair in the archive no one survives unchanged. You already went looking, so do not pretend the page will be light. Sit with me until dawn. I will return one page of what was taken from you. I signed the margin because I was afraid of a sentence in a mouth. I am asking you to make me braver than I was.”";
	if (flags.arrival === "uninvited") return "“You opened the door yourself. That is the first honest thing the lock has seen this month. Sit in the unused chair until dawn. There is a page in your hand that I took. I have not been brave enough to open the drawer in a year. Come and make me.”";
	if (flags.reply === "lie") return "“Sit with me until dawn, and leave the costume at the archive door. Paper can tell. I will return one page of what was taken from you. I would like, for once, not to be the only one who knows I signed for the loss.”";
	return "“There is a chair in the archive no one survives unchanged. Sit with me until dawn. I will return one page of what was taken from you. I will not promise you like the handwriting. I am tired of being the only witness to my own theft.”";
}
function marOffer(flags) {
	if (flags.arrival === "named") return "“You already gave the rain a voice. Let me show you who bought it. My arm, one night, masks optional. I was paid to deliver you unnamed. I would like, disastrously, to mean the story I tell instead.”";
	if (flags.memory === "asked") return "“You let one voice out. Let me show you the market it landed in. Be mine for one night — only on the arm, only in the story — and whoever flinches at your real name is a person you should not forget. I am paid to turn you. I am asking you to watch me fail at keeping it merely professional.”";
	if (flags.reply === "lie") return "“You’re already in costume. The lower court will think that is a gift. Be on my arm and we’ll see who flinches when it slips. I laugh first so no one hears me want anything. Do not count on the laugh. I haven’t, not since you opened your mouth.”";
	return "“Lower court. Masks optional, lies supposedly mandatory. Be mine for one night — only on the arm — and whoever flinches at your name is someone you should not forget. I was sent to keep you unnamed. I am no longer sure I am willing, and I would like that uncertainty to matter to you.”";
}
function valePressure(flags) {
	if (flags.reply === "lie" && flags.arrival === "received") return "“You paid me in costume at the door,” she says. “Do not do it again. I can smell a performance. I have buried better ones. A man I loved opened every voice, and by morning I had his handwriting and not his name. Give me something I can lock.”";
	if (flags.reply === "truth" && flags.arrival === "received") return "“You already gave me a careful truth. I kept it. I am asking for the one that still has blood on it — the room you told them not to open. I will remember which one you choose, and so will you.”";
	if (flags.reply === "question" && flags.arrival === "received") return "“You asked what I meant to take. This is the answer. I lost a guest to a city that invoices memory. I lock doors from my side so I do not lose the next one. The price is a true thing. I will know if it isn’t.”";
	if (flags.stance === "toward" && flags.arrival === "received") return "“You turned from me in my own hall,” she says, almost soft. “I am still offering the lock. Do not make me say that the offer is a wound. I felt the turn. I have not mislaid it.”";
	if (flags.stance === "stay" && flags.arrival === "received") return "“You stayed when the second voice arrived. I felt it. I am trying not to be grateful in a way you could spend. The secret, now. Make it worthy of the staying.”";
	if (flags.memory === "warded") return "“You shut a voice out of your own head. That is the only reason this room is a kindness and not a cabinet. Don’t spoil it with a decoy. I have room for one true thing, and I have cleared it in front of you.”";
	if (flags.arrival !== "received") return "“You did not knock for me,” she says. “I am offering the wing anyway. Let me keep one true thing, or tell me you would rather be rewritten the way he was. I will remember either answer. I would prefer the one that lets me sleep.”";
	return "“A guest I loved opened every voice the city offered. I lock doors from my side now. Give me something worth the lock, and I will not pretend, later, that you did not know what I was asking.”";
}
function cassianPressure(flags) {
	if (flags.memory === "seeker") return "“You went looking after I told you not to,” he says. “The page is heavier for it. I signed the margin — returned only if they come looking — because I was afraid of a sentence in a mouth. You came looking. I am grateful and guilty in the same breath. Do not tidy that for me.”";
	if (flags.arrival === "uninvited" && flags.reply === "truth") return "“You opened the door yourself, and you did not perform. I have not opened this drawer in a year. I was waiting for someone who would not decorate the reason. Sit with that before you decide what the page deserves.”";
	if (flags.arrival === "uninvited" && flags.reply === "lie") return "“You lied beautifully at the threshold. This page will not survive a second costume. If you burn it, burn it as yourself. I will know the difference, and I will remember which self you brought to the fire.”";
	if (flags.stance === "toward" && flags.second === "cassian") return "“You turned to me when a warmer room was on offer. I am not good at being chosen. I will try to be worth the cold. That is the most dangerous sentence I have said tonight, and I expect you to hold me to it.”";
	if (flags.stance === "stay" && flags.arrival === "uninvited") return "“You stayed by the ledger. I felt it, and I am worse at hiding that than I pretend. The page is yours. The guilt is mine. Try not to comfort me. I have not earned it, and I will remember if you try.”";
	return "“I have not opened this drawer in a year. The handwriting is yours. The cowardice is mine. Whatever you do next, I will remember the order, and I will not pretend I was only the archivist.”";
}
function marPressure(flags) {
	if (flags.arrival === "named" && flags.reply === "truth") return "“You gave the rain your name and then told me the truth. I have been trying to borrow a quieter name for you all night, and you keep being yourself. It’s ruining the errand. I find I don’t want the errand repaired. Remember that, if the court asks you who I was.”";
	if (flags.stance === "stay" && flags.arrival === "named") return "“You stayed. I didn’t thank you. If I thank you it becomes real, and real is not what they pay me for. It is, unfortunately, what I am doing. I would like the night to show that you noticed.”";
	if (flags.stance === "toward" && flags.arrival === "named") return "“You looked past me. I called it taste so I wouldn’t call it a cut. I’m still here, which is the part you should remember. The mask is optional. The fact that I mind is not.”";
	if (flags.arrival === "named") return "“You spoke to the rain before you spoke to me. The court bought that first copy. I would like, for the next hour, to be the one who knows you without invoicing it. I will remember if you let me, and I will remember, louder, if you don’t.”";
	if (flags.memory === "asked") return "“You let the whisper out where I could hear it. I priced it. Then I hated the price. Stay and watch who flinches, or take the mask off and ruin me properly. Either way I was here, and I was paying attention with my own face.”";
	return "“I was sent to deliver you curious and unnamed. You are already more specific than the instructions allow. Whatever you do in this room, I will remember it as the night the job slipped, and I will not help them edit that out of me.”";
}
function unboundPressure(flags) {
	return `${flags.stance === "both" ? "You already refused to be a secret between them. This is the same refusal, with nowhere soft to stand." : "You told them you would not be kept. They heard the exact words. They are repeating them, privately, in three different tempers."} Behind the roses, Seraphine is deciding whether your no was courage or a new way of being lost. Behind the paper, Cassian has left a drawer unlatched — as close as he comes to a plea. Behind the music, Mar has stopped laughing. None of them will pretend, later, that they did not feel the wait.`;
}
function echo(id, title, line) {
	return {
		id,
		title,
		line
	};
}
function kicker(text) {
	return {
		kind: "kicker",
		text
	};
}
function title(text) {
	return {
		kind: "title",
		text
	};
}
function prose(text) {
	return {
		kind: "prose",
		text
	};
}
function hush(text) {
	return {
		kind: "whisper",
		text
	};
}
function letter(text) {
	return {
		kind: "letter",
		text
	};
}
function plate(src, alt, caption, focus, fit) {
	return {
		kind: "plate",
		src,
		alt,
		caption,
		focus,
		fit
	};
}
function film(src, caption) {
	return {
		kind: "film",
		src,
		caption
	};
}
function speaker(id, aside) {
	return {
		kind: "speaker",
		name: CAST[id].name,
		aside
	};
}
var ARRIVAL_AFTERMATH = {
	received: "You were received. By noon Lady Vale will have told the house she invited you, and the house will believe her. Houses like hers always do.",
	uninvited: "You entered without waiting. The list on Cassian’s desk has already been amended. The amendment looks irritated.",
	named: "You spoke your way through the door. The lower court is already pronouncing your name as if it had always been a kind of coin."
};
var PACT_BRIDGE = {
	vale: "You leave her wing with the roses still trying to listen.",
	archive: "The archive lets you go as if a book had decided to close itself.",
	court: "Dawn finds the lower court already lying about what it saw.",
	unbound: "You were nobody’s guest, which in Veyloryth is a title."
};
var NIGHT_CLOSE = {
	"secret-given": "She touches the place behind her ear where other people’s truths go to live. “Next chapter,” she says, “we learn whether you meant it.”",
	decoy: "She sets your empty secret back in your hand, polished. “Bring a better one. Or the city will author it, and the city has cheaper taste than I do.”",
	withheld: "You slept against her door. By dawn she has had a key made that does not open it. She will offer you that key as a joke. It will not be one.",
	accused: "Cassian walks you as far as the threshold and does not ask to be forgiven. “The rest of you is in a drawer I have not opened in a year. Decide before I become brave.”",
	"page-read": "The line will not leave your mouth. Give them a lock instead. Somewhere in the house, a lock hears its name and gets hungry.",
	burned: "Ash on your cuff. He does not wash his hands. “There are other pages,” he says. “Unfortunately, there are also other fires, and you have just taught the house which you are.”",
	followed: "The woman with the rose seal is gone. Her sentence remains: the page is no longer the only copy. Mar will pretend not to mind. He will mind exquisitely.",
	"stayed-masked": "You leave on his arm and arrive, somehow, as yourself. The court will spend the day deciding which of the two was the disguise.",
	unmasked: "By morning there are three versions of your face in the lower court, and Mar has gone quiet in the way of a man rewriting a plan around someone he did not expect to want.",
	"opened-alone": "The key is warm from your palm and opens nothing in this house. Cassian passes you in the corridor, sees it, and goes the color of unread paper. He knows the lock.",
	"waited-alone": "They find you still standing. None of them laugh. Seraphine, softly, as if the roses might overhear: “Next time the house will not be this patient. Neither will I.”",
	tested: "Three doors, and three silences you authored. The city files you under dangerous guest, and beneath that, in a hand you almost recognize: welcome home."
};
function doorOf(state) {
	let light = 0;
	let dark = 0;
	const flags = state.flags;
	if (flags.arrival === "received") light += 1;
	if (flags.arrival === "uninvited" || flags.arrival === "named") dark += 1;
	if (flags.reply === "truth") light += 2;
	if (flags.reply === "question") light += 1;
	if (flags.reply === "lie") dark += 2;
	if (flags.memory === "seeker") light += 2;
	if (flags.memory === "asked") dark += 1;
	if (flags.memory === "warded") dark += 2;
	if (flags.stance === "both") light += 1;
	if (flags.pact === "vale") light += 2;
	if (flags.pact === "archive") light += 1;
	if (flags.pact === "court") dark += 2;
	if (flags.pact === "unbound") dark += 1;
	const brightNights = /* @__PURE__ */ new Set([
		"secret-given",
		"page-read",
		"unmasked",
		"stayed-masked",
		"waited-alone"
	]);
	const darkNights = /* @__PURE__ */ new Set([
		"decoy",
		"withheld",
		"accused",
		"burned",
		"followed",
		"opened-alone",
		"tested"
	]);
	if (flags.night && brightNights.has(flags.night)) light += 3;
	if (flags.night && darkNights.has(flags.night)) dark += 3;
	let warmth = 0;
	let fear = 0;
	for (const id of [
		"seraphine",
		"cassian",
		"mar"
	]) {
		warmth += state.bonds[id].trust + state.bonds[id].desire + state.bonds[id].loyalty;
		fear += state.bonds[id].fear;
	}
	if (fear > warmth) dark += 2;
	else light += 1;
	return light >= dark ? "garden" : "beast";
}
function leanLine(state) {
	return doorOf(state) === "garden" ? "You did not arm yourself as often as you opened. Somewhere ahead, a door is already warmer than the corridor." : "Fear kept more of the minutes than trust did. Somewhere ahead, a door is already done pretending to be kind.";
}
function nightClose(night) {
	if (!night) return "The city files tonight under your name and refuses to say in whose hand.";
	return NIGHT_CLOSE[night] ?? "The city files tonight under your name and refuses to say in whose hand.";
}
var ENDINGS = {
	"secret-given": {
		kicker: "An echo of Lady Vale",
		title: "The Secret Kept",
		close: NIGHT_CLOSE["secret-given"]
	},
	decoy: {
		kicker: "An echo of Lady Vale",
		title: "The Empty Cup",
		close: NIGHT_CLOSE.decoy
	},
	withheld: {
		kicker: "An echo of Lady Vale",
		title: "The Locked Guest",
		close: NIGHT_CLOSE.withheld
	},
	accused: {
		kicker: "An echo of the archive",
		title: "The Signed Page",
		close: NIGHT_CLOSE.accused
	},
	"page-read": {
		kicker: "An echo of the archive",
		title: "Give Them a Lock",
		close: NIGHT_CLOSE["page-read"]
	},
	burned: {
		kicker: "An echo of the archive",
		title: "Ash on the Cuff",
		close: NIGHT_CLOSE.burned
	},
	followed: {
		kicker: "An echo of the lower court",
		title: "The Rose Seal",
		close: NIGHT_CLOSE.followed
	},
	"stayed-masked": {
		kicker: "An echo of the lower court",
		title: "Borrowed Name",
		close: NIGHT_CLOSE["stayed-masked"]
	},
	unmasked: {
		kicker: "An echo of the lower court",
		title: "The Face They’ll Argue",
		close: NIGHT_CLOSE.unmasked
	},
	"opened-alone": {
		kicker: "An echo with no owner",
		title: "The Key to Nothing",
		close: NIGHT_CLOSE["opened-alone"]
	},
	"waited-alone": {
		kicker: "An echo with no owner",
		title: "The Patient Flame",
		close: NIGHT_CLOSE["waited-alone"]
	},
	tested: {
		kicker: "An echo with no owner",
		title: "Three Silent Doors",
		close: NIGHT_CLOSE.tested
	}
};
function endingOf(flags) {
	return ENDINGS[flags.night ?? ""] ?? {
		kicker: "Dawn",
		title: "What the Night Kept",
		close: nightClose(flags.night)
	};
}
function unsaid(flags) {
	return [
		{
			id: "seraphine",
			line: valeUnsaid(flags)
		},
		{
			id: "cassian",
			line: cassianUnsaid(flags)
		},
		{
			id: "mar",
			line: marUnsaid(flags)
		}
	];
}
function valeUnsaid(flags) {
	if (flags.night === "secret-given") return "She did not write your secret down. She added it to a ring of keys she wears against her skin.";
	if (flags.night === "decoy") return "She polished the empty secret you gave her and set a drawer aside for the real one. The label already has your name.";
	if (flags.night === "withheld") return "She had a key made for the door you would not open. The joke she is preparing is not a joke.";
	return "She watched your hands the way a locksmith watches a key she did not cut, and intends to.";
}
function cassianUnsaid(flags) {
	if (flags.night === "accused") return "He took the page because you once asked him to. He still has not decided whether giving it back was mercy or a second theft.";
	if (flags.night === "page-read") return "You memorized the sentence he has been afraid to hear aloud: give them a lock instead of your name.";
	if (flags.night === "burned") return "The page is ash. He looked relieved before he looked ruined. There are other pages. He hopes you will not ask whose hand is on them.";
	return "He knows the shape of a sentence you have not remembered yet. He signed the margin anyway.";
}
function marUnsaid(flags) {
	if (flags.night === "unmasked") return "He brought you to be useful and anonymous. You were seen instead. Wanting you was not in the instructions, and the instructions are bending.";
	if (flags.night === "followed") return "He let you leave his arm. That was the tell. He was meant to deliver you curious, not to let you hunt a rose seal.";
	if (flags.night === "stayed-masked") return "For one night you were his story. He is paid to turn guests. He has not reported how much of the act he meant.";
	return "He smiled like a man on an errand. The errand was you. The smile is becoming inconveniently real.";
}
var MEMORY_BRIDGE = {
	seeker: "You follow the whisper down a step that is not there. For a breath you are in a room with no windows: a bare table, a key, a hand that is not yours closing over it. Then the house corrects you.",
	warded: "You shut the voice out. It goes, offended, and leaves a quiet so complete you can hear the roses deciding whether to bloom.",
	asked: "You ask it aloud. The whisper does not repeat itself. It does not have to. Someone else was always going to be the second pair of ears."
};
var ENTRANCE = {
	cassian: {
		seeker: "“Don’t,” he says — to the whisper, or to you. A page is half-folded in his hand, as if he ran and is pretending he did not. “Some rooms are sealed because the person inside them asked to be forgotten. I should know. I hold the wax.”",
		warded: "He is simply there, the way a footnote is there. “You closed it. Good. Not every mercy needs an audience. Try not to be proud of this one. Pride opens doors.”",
		asked: "“You repeated it.” He sounds older than the room. “The city now has a witness. Witnesses are how locks become law. I would know. I have notarized worse.”"
	},
	seraphine: {
		seeker: "Roses arrive before she does. “You went chasing a room I have not given you. Ambitious. The archive will invoice you for the tour, and I do not like other people sending my guests a bill.”",
		warded: "“You tried to keep the city out of your head,” she says, and the approval is not kind. “Good. Guests who open every voice last a week. I collect the ones who last.”",
		asked: "She hears the shape of what you shared and smiles as if you had handed her a spare key by accident. “Darling. You asked a witness whether the knife was sharp. Now we all get to hold it.”"
	},
	mar: {
		seeker: "He arrives laughing, mask hooked on one finger. “You went hunting a memory. Adorable. Memories in this city are bait, and you bit with your whole mouth. Is the guest spoken for, or just supervised?”",
		warded: "“You shut a door inside yourself,” he says, almost tender, which is how he sounds when he is pricing something. “The city doesn’t use doors. It uses people who think they closed one. Lucky for you, I am people.”",
		asked: "“Oh, you let it out loud.” He looks genuinely happy, which is the most dangerous of his faces. “Whispers are free. Repeated whispers are merchandise. I can get you a better rate than the house will.”"
	}
};
var REACT = {
	seraphine: {
		cassian: "She does not look at him. “The archivist arrives exactly when a guest becomes interesting. It is his only bad habit, and his most honest one.”",
		mar: "“Marcellus.” She says the name like a glove she intends to drop. “If you are here to borrow my guest, at least have the grace to look less delighted.”"
	},
	cassian: {
		seraphine: "He closes the ledger. The sound is small and final. “Lady Vale. If you are here to decorate the truth, it has already been written. In their hand.”",
		mar: "“The court arrives early when it smells a page it cannot buy. Stand where I can see your hands, Quinn.”"
	},
	mar: {
		seraphine: "His mask tilts. There is a little real fear under the performance. “My lady. I was only keeping the rain company. The guest spoke first. I barely helped.”",
		cassian: "“The clerk.” Bright as a blade. “I was worried the night might be only pleasure. Thank you for the correction.”"
	}
};
function shortName(id) {
	if (id === "seraphine") return "Lady Vale";
	if (id === "cassian") return "Cassian";
	return "Mar";
}
var door = {
	id: "door",
	chapter: "Prologue",
	title: "The Open Door",
	blocks: (state) => [
		kicker("Prologue"),
		title("The Open Door"),
		plate("/brand/rose-door.jpg", "A black door of gold roses, split by a line of light, with a keyhole at its heart.", "A FINGER'S WIDTH OF GOLD"),
		film("/doors/garden.mp4", "THE DOOR, MOVING"),
		prose("The rain in Veyloryth does not fall so much as it negotiates. It beads on black iron, hesitates on the roses, and refuses to touch the door."),
		prose("The door is open. Not wide. A finger’s width of gold light, and in that width a keyhole shaped like a promise. Beyond it, spires are awake under a moon that has no interest in setting."),
		letter("I create the lock. You become the key."),
		hush("Say the house like a locked door. It turns the key. The velvet does not burn."),
		prose(state.flags.pathFantasy ? `The card has two lines. Your name, and under it the path you accepted: ${state.flags.pathFantasy}. ${state.flags.pathPromise}. The house will not call that what you are. It will watch whether you carry it in.` : "Your name is already on the inside of the card. You did not write it. You arrived with a past you cannot fully carry and cannot put down. The house has opinions about which one you try. So will the person who answers. They keep the order of things, and they will not let you pretend, later, that the order was different.")
	],
	choices: (state) => [
		...state.flags.pathFantasy ? [{
			id: "carry-path",
			label: `Carry ${state.flags.pathFantasy} through the door.`,
			hint: state.flags.pathPromise ?? "The path, not a biography.",
			echo: echo("carry-path", state.flags.pathFantasy, `You entered carrying ${state.flags.pathFantasy}.`),
			flags: { arrival: "received" },
			bonds: [{
				id: "seraphine",
				delta: {
					desire: 2,
					trust: 1
				}
			}],
			next: "greeting"
		}] : [],
		{
			id: "received",
			label: "Knock, and be received.",
			hint: "Let them see you wait.",
			echo: echo("received", "Received", "You knocked, and let them watch you wait."),
			flags: { arrival: "received" },
			bonds: [{
				id: "seraphine",
				delta: {
					desire: 1,
					loyalty: 1
				}
			}],
			next: "greeting"
		},
		{
			id: "uninvited",
			label: "Open it yourself.",
			hint: "The door was not a question.",
			echo: echo("uninvited", "Uninvited", "You opened a door that did not ask."),
			flags: { arrival: "uninvited" },
			bonds: [{
				id: "cassian",
				delta: {
					trust: 1,
					fear: 1
				}
			}],
			next: "greeting"
		},
		{
			id: "named",
			label: "Read the card aloud.",
			hint: "Give the city your voice.",
			echo: echo("named", "Named", "You gave the rain your voice."),
			flags: { arrival: "named" },
			bonds: [{
				id: "mar",
				delta: { desire: 2 }
			}],
			next: "greeting"
		}
	]
};
var greeting = {
	id: "greeting",
	chapter: "Prologue",
	title: "The Threshold",
	blocks: (state) => {
		if (state.flags.arrival === "uninvited") return [
			kicker("Prologue"),
			title("The Threshold"),
			speaker("cassian", "Ink to the wrist, and no surprise at all"),
			prose("The man at the ledger does not startle. Silver hair, a coat too plain for a room this intent on being admired. Cassian Thorne turns a page as if you were a line he meant to proofread."),
			prose("“The door keeps a list of those who wait,” he says. “You are not on it. The lock, however, has your handwriting.”"),
			prose("He looks up. His eyes are the color of a rule that has already been broken. “I have not opened the drawer that handwriting belongs to in a year. I signed the margin because I was a coward. I have been hoping someone would arrive angry enough to make me honest.”"),
			prose("“Did you come to retrieve yourself, or to let me keep the theft a little longer?”")
		];
		if (state.flags.arrival === "named") return [
			kicker("Prologue"),
			title("The Threshold"),
			speaker("mar", "Half a mask, and rain he has not bothered to notice"),
			prose("He is laughing before you see his mouth. A black half-mask, a coat cut for a person who expects an audience. He offers the name Marcellus Quinn the way other men offer a light."),
			prose("“You spoke to the rain,” he says. “The rain works for the city, and the city sells names before breakfast. Reckless.” The smile is a door of its own. “I adore it.”"),
			prose("He offers his arm, not quite touching you. “I was sent to meet whoever was reckless enough. Curious and unnamed — those were the instructions. I am, unfortunately, becoming bad at the second half. Don’t tell Lady Vale. She thinks admiration should be invoiced, and I am no longer sure I am billing her.”"),
			prose("“What shall we call the thing you just did? I will remember the name you pick. That is no longer only the job.”")
		];
		return [
			kicker("Prologue"),
			title("The Threshold"),
			speaker("seraphine", "She closes the door without touching it"),
			prose("Lady Seraphine Vale is the first warm thing in the house, and the warmth is a decision. Burgundy to the floor, shoulders bare, a crown of small dark stones. The rain does not follow you in."),
			prose("“Most guests knock because they are afraid the house has already chosen,” she says. “You knocked so I would watch. How flattering. How transparent.”"),
			prose("She lifts a glass. The wine looks like a held breath. “There was a man who opened every voice I warned him against. By morning the city had his name, and I had his handwriting in a drawer. I lock doors from my side now. It is not a philosophy. It is how I sleep.”"),
			prose("“Tell me what you are, before it does the same to you.”"),
			...state.flags.pathFantasy ? [prose(`Her glass stops. “And do not offer me ${state.flags.pathFantasy} as if I had not already read it. ${state.flags.pathPromise}. Say whether you mean to keep that promise, or whether the mirror was a costume.”`)] : []
		];
	},
	choices: (state) => {
		const who = primaryOf(state.flags.arrival) ?? "seraphine";
		return [
			{
				id: "truth",
				label: "Tell a careful truth.",
				hint: "You came because something of yours is already here.",
				echo: echo("truth", "A Careful Truth", "You did not decorate the reason you came."),
				flags: { reply: "truth" },
				bonds: [{
					id: who,
					delta: {
						trust: 2,
						loyalty: 1
					}
				}],
				next: "whisper"
			},
			{
				id: "lie",
				label: "Offer a beautiful lie.",
				hint: "Arrive already in costume. Let them admire the fit.",
				echo: echo("lie", "A Beautiful Lie", "You arrived already in costume."),
				flags: { reply: "lie" },
				bonds: [{
					id: who,
					delta: {
						desire: 2,
						loyalty: -1,
						fear: 1
					}
				}],
				next: "whisper"
			},
			{
				id: "question",
				label: "Ask what they mean to take.",
				hint: "Turn the blade around.",
				echo: echo("question", "The Blade Turned", "You asked what they meant to take."),
				flags: { reply: "question" },
				bonds: [{
					id: who,
					delta: {
						trust: 1,
						fear: 2
					}
				}],
				next: "whisper"
			}
		];
	}
};
var whisper = {
	id: "whisper",
	chapter: "Prologue",
	title: "What the City Said",
	blocks: (state) => {
		const who = primaryOf(state.flags.arrival) ?? "seraphine";
		return [
			kicker("Prologue"),
			title("What the City Said"),
			prose("Between one breath and the next, the room thins."),
			hush("You left a light on. You told them not to open it. They opened it anyway."),
			prose("For a moment there is a room with no windows, a key on a bare table, and a hand — not yours — closing over it. Then only the person who met you, and the rain, negotiating again."),
			prose(replyTo(who, state.flags))
		];
	},
	choices: (state) => {
		const who = primaryOf(state.flags.arrival) ?? "seraphine";
		return [
			{
				id: "seeker",
				label: "Follow the memory.",
				hint: "Some doors are only visible while you chase them.",
				echo: echo("seeker", "The Windowless Room", "You chased a memory that knew your hands."),
				flags: { memory: "seeker" },
				bonds: [{
					id: "cassian",
					delta: { fear: 2 }
				}, ...who === "cassian" ? [] : [{
					id: who,
					delta: { trust: 1 }
				}]],
				next: "second"
			},
			{
				id: "warded",
				label: "Shut it out.",
				hint: "Not everything that knows your name may enter.",
				echo: echo("warded", "Warded", "You closed a door inside your own head."),
				flags: { memory: "warded" },
				bonds: [{
					id: who,
					delta: {
						loyalty: 2,
						fear: -1
					}
				}],
				next: "second"
			},
			{
				id: "asked",
				label: "Ask if they heard it.",
				hint: "Put the whisper between you.",
				echo: echo("asked", "Shared Whisper", "You let someone hear what the city said to you."),
				flags: { memory: "asked" },
				bonds: [{
					id: who,
					delta: {
						trust: 2,
						fear: 1
					}
				}],
				next: "second"
			}
		];
	}
};
var second = {
	id: "second",
	chapter: "Chapter I",
	title: "Two Voices",
	blocks: (state) => {
		const primary = primaryOf(state.flags.arrival) ?? "seraphine";
		const other = state.flags.second ?? secondOf(state.flags) ?? "mar";
		const memory = state.flags.memory ?? "asked";
		const reaction = REACT[primary][other] ?? "Neither of them looks away from you.";
		return [
			kicker("Chapter I"),
			title("Two Voices"),
			prose(MEMORY_BRIDGE[memory]),
			speaker(other, CAST[other].title),
			prose(ENTRANCE[other][memory]),
			prose(overheard(other, state.flags)),
			speaker(primary),
			prose(reaction),
			prose(stillWithYou(primary, state.flags)),
			prose("The room is suddenly too small for the number of people who want a piece of your arrival. None of them are pretending this is the first thing they have learned about you.")
		];
	},
	choices: (state) => {
		const primary = primaryOf(state.flags.arrival) ?? "seraphine";
		const other = state.flags.second ?? secondOf(state.flags) ?? "mar";
		return [
			{
				id: "toward",
				label: `Turn to ${shortName(other)}.`,
				hint: "Let the first voice feel the turn.",
				echo: echo("toward", "Turned", "You faced the one who arrived second."),
				flags: { stance: "toward" },
				bonds: [{
					id: other,
					delta: {
						desire: 2,
						loyalty: 1
					}
				}, {
					id: primary,
					delta: {
						loyalty: -1,
						fear: 1
					}
				}],
				next: "bargain"
			},
			{
				id: "stay",
				label: `Stay beside ${shortName(primary)}.`,
				hint: "You were not finished.",
				echo: echo("stay", "Stayed", "You refused to abandon the first voice."),
				flags: { stance: "stay" },
				bonds: [{
					id: primary,
					delta: {
						loyalty: 2,
						desire: 1
					}
				}, {
					id: other,
					delta: { fear: 1 }
				}],
				next: "bargain"
			},
			{
				id: "both",
				label: "Speak to both of them.",
				hint: "If they are going to circle you, make them do it where you can see their hands.",
				echo: echo("both", "In the Open", "You would not be a secret between them."),
				flags: { stance: "both" },
				bonds: [{
					id: primary,
					delta: {
						trust: 1,
						fear: 1
					}
				}, {
					id: other,
					delta: {
						trust: 1,
						fear: 1
					}
				}],
				next: "bargain"
			}
		];
	}
};
var bargain = {
	id: "bargain",
	chapter: "Chapter I",
	title: "The Bargain",
	blocks: (state) => [
		kicker("Chapter I"),
		title("The Bargain"),
		prose(theTurn(state.flags)),
		speaker("seraphine", "What she keeps, she keeps where the city cannot invoice it"),
		prose(valeOffer(state.flags)),
		speaker("cassian", "A drawer he has not opened in a year"),
		prose(cassianOffer(state.flags)),
		speaker("mar", "Paid to turn you. Hoping, disastrously, to mean it"),
		prose(marOffer(state.flags))
	],
	choices: () => [
		{
			id: "vale",
			label: "Accept Lady Vale’s wing.",
			hint: "A locked door, and a secret as the key.",
			echo: echo("pact-vale", "Her Wing", "You accepted a door that locks from her side."),
			flags: { pact: "vale" },
			bonds: [
				{
					id: "seraphine",
					delta: {
						loyalty: 2,
						desire: 1
					}
				},
				{
					id: "mar",
					delta: { loyalty: -1 }
				},
				{
					id: "cassian",
					delta: { fear: 1 }
				}
			],
			next: "night"
		},
		{
			id: "archive",
			label: "Go to the archive.",
			hint: "Sit where pages change people.",
			echo: echo("pact-archive", "The Unused Chair", "You agreed to sit where pages change people."),
			flags: { pact: "archive" },
			bonds: [{
				id: "cassian",
				delta: {
					trust: 2,
					loyalty: 1
				}
			}, {
				id: "seraphine",
				delta: { loyalty: -1 }
			}],
			next: "night"
		},
		{
			id: "court",
			label: "Take Mar’s arm.",
			hint: "Let the lower court borrow you.",
			echo: echo("pact-court", "On His Arm", "You let the lower court borrow you for a night."),
			flags: { pact: "court" },
			bonds: [
				{
					id: "mar",
					delta: {
						desire: 2,
						loyalty: 1
					}
				},
				{
					id: "seraphine",
					delta: { fear: 1 }
				},
				{
					id: "cassian",
					delta: { trust: -1 }
				}
			],
			next: "night"
		},
		{
			id: "unbound",
			label: "Stay, and belong to none of them.",
			hint: "The house still keeps you. It will not like the terms.",
			echo: echo("pact-unbound", "Unclaimed", "You stayed, and refused to be kept."),
			flags: { pact: "unbound" },
			bonds: [
				{
					id: "seraphine",
					delta: {
						loyalty: -1,
						fear: 1,
						trust: 1
					}
				},
				{
					id: "cassian",
					delta: {
						loyalty: -1,
						fear: 1,
						trust: 1
					}
				},
				{
					id: "mar",
					delta: {
						loyalty: -1,
						fear: 1,
						trust: 1
					}
				}
			],
			next: "night"
		}
	]
};
var night = {
	id: "night",
	chapter: "Chapter I",
	title: "The Price",
	blocks: (state) => {
		if (state.flags.pact === "archive") return [
			kicker("Chapter I"),
			title("The Unused Chair"),
			speaker("cassian", "The archive is colder than the rain"),
			prose("Shelves go up farther than the candles agree to look. Cassian sets a single page on the table. The handwriting is yours. The sentence is not one you remember choosing."),
			letter("If they ask for your name, give them a lock instead."),
			prose("Under it, smaller, someone else’s hand: Returned only if they come looking. — C.T."),
			prose("He does not sit. He watches the page as if it might speak first."),
			prose(cassianPressure(state.flags))
		];
		if (state.flags.pact === "court") return [
			kicker("Chapter I"),
			title("The Lower Court"),
			speaker("mar", "Music, gold, and lies with good posture"),
			prose("The lower court is a throat of music and dim gold. Mar keeps your hand in the crook of his arm and invents a name for you that is almost yours. People look. One of them — a woman with a rose seal at her wrist — flinches as if your real name has teeth."),
			prose("He feels it. Of course he does. “There. House Vale’s pet mistake. She wasn’t supposed to recognize you yet. Which means someone sold your arrival before you knocked.”"),
			prose("His thumb rests once against your wrist. Grateful. Calculating. Both, and he knows you know."),
			prose(marPressure(state.flags))
		];
		if (state.flags.pact === "unbound") return [
			kicker("Chapter I"),
			title("The Corridor"),
			prose("You do not take a wing, a chair, or an arm. The corridor holds you anyway, long and listening. Three doors. Behind one, roses. Behind one, paper. Behind one, music leaking like a secret told too loudly."),
			prose("None of them open. All of them know you are there."),
			prose(unboundPressure(state.flags)),
			hush("Then choose a room that is not theirs.")
		];
		return [
			kicker("Chapter I"),
			title("Her Wing"),
			speaker("seraphine", "Roses persuaded to bloom in the dark"),
			prose("Her wing is low light and flowers that opened because they were told to. She closes the door with her heel. The whisper stops so completely you feel the absence like a hand lifted from your throat."),
			prose("“A secret,” she says. “Not a performance. I can smell the difference.”"),
			prose(valePressure(state.flags)),
			prose("The crown of stones does not glitter so much as observe. She waits, and the waiting is the most intimate thing she has done all night.")
		];
	},
	choices: (state) => {
		if (state.flags.pact === "archive") return [
			{
				id: "accused",
				label: "Tell him you see his initials.",
				hint: "He signed the theft. Make him hear it.",
				echo: echo("accused", "The Initials", "You named the hand that took the page."),
				flags: { night: "accused" },
				bonds: [{
					id: "cassian",
					delta: {
						trust: 2,
						fear: 2,
						loyalty: 1
					}
				}],
				next: "dawn"
			},
			{
				id: "page-read",
				label: "Read it until the letters hurt.",
				hint: "Take the sentence back into your mouth.",
				echo: echo("page-read", "The Line", "You memorized a lock you did not remember writing."),
				flags: { night: "page-read" },
				bonds: [{
					id: "cassian",
					delta: {
						trust: 2,
						fear: 2
					}
				}],
				next: "dawn"
			},
			{
				id: "burned",
				label: "Burn the page.",
				hint: "You had the right. That is the worst part.",
				echo: echo("burned", "Ash", "You burned a page of yourself, and he let you."),
				flags: { night: "burned" },
				bonds: [{
					id: "cassian",
					delta: {
						loyalty: -2,
						desire: 1,
						fear: 3,
						trust: 1
					}
				}],
				next: "dawn"
			}
		];
		if (state.flags.pact === "court") return [
			{
				id: "followed",
				label: "Follow the woman with the rose seal.",
				hint: "Leave his arm. Hunt the flinch.",
				echo: echo("followed", "The Flinch", "You followed the woman who knew your name too soon."),
				flags: { night: "followed" },
				bonds: [{
					id: "mar",
					delta: {
						loyalty: -2,
						desire: 1,
						fear: 1
					}
				}, {
					id: "seraphine",
					delta: { fear: 2 }
				}],
				next: "dawn"
			},
			{
				id: "stayed-masked",
				label: "Stay on his arm and watch.",
				hint: "Learn who looks away.",
				echo: echo("stayed-masked", "His Story", "You let the court see you as his, a little longer."),
				flags: { night: "stayed-masked" },
				bonds: [{
					id: "mar",
					delta: {
						desire: 2,
						loyalty: 2
					}
				}],
				next: "dawn"
			},
			{
				id: "unmasked",
				label: "Take off the mask.",
				hint: "Be seen. Ruin the game he brought you to play.",
				echo: echo("unmasked", "Unmasked", "You let the lower court have your face."),
				flags: { night: "unmasked" },
				bonds: [{
					id: "mar",
					delta: {
						desire: 2,
						fear: 3,
						trust: 2,
						loyalty: 1
					}
				}],
				next: "dawn"
			}
		];
		if (state.flags.pact === "unbound") return [
			{
				id: "opened-alone",
				label: "Enter the unlit room at the end of the hall.",
				hint: "A room that is not theirs.",
				echo: echo("opened-alone", "A Key to Nothing", "You took a key that opens nothing — yet."),
				flags: { night: "opened-alone" },
				bonds: [
					{
						id: "cassian",
						delta: { fear: 2 }
					},
					{
						id: "seraphine",
						delta: { loyalty: -1 }
					},
					{
						id: "mar",
						delta: { loyalty: -1 }
					}
				],
				next: "dawn"
			},
			{
				id: "waited-alone",
				label: "Wait in the corridor until dawn.",
				hint: "Let the house come to you.",
				echo: echo("waited-alone", "The Patient Flame", "You let the house come to you, and it did."),
				flags: { night: "waited-alone" },
				bonds: [
					{
						id: "seraphine",
						delta: {
							desire: 1,
							loyalty: 1
						}
					},
					{
						id: "cassian",
						delta: {
							trust: 1,
							loyalty: 1
						}
					},
					{
						id: "mar",
						delta: {
							desire: 1,
							loyalty: 1
						}
					}
				],
				next: "dawn"
			},
			{
				id: "tested",
				label: "Knock on all three doors. Enter none.",
				hint: "Let them hear that you could have chosen.",
				echo: echo("tested", "Three Doors", "You let them know you could have chosen, and did not."),
				flags: { night: "tested" },
				bonds: [
					{
						id: "seraphine",
						delta: {
							fear: 2,
							trust: 1
						}
					},
					{
						id: "cassian",
						delta: {
							fear: 2,
							trust: 1
						}
					},
					{
						id: "mar",
						delta: {
							fear: 2,
							trust: 1
						}
					}
				],
				next: "dawn"
			}
		];
		return [
			{
				id: "secret-given",
				label: "Give her a true wound.",
				hint: "There is a room you asked them not to open. They opened it. You think you thanked them.",
				echo: echo("secret-given", "Given", "You put a real secret in her keeping."),
				flags: { night: "secret-given" },
				bonds: [{
					id: "seraphine",
					delta: {
						trust: 3,
						desire: 1,
						loyalty: 2
					}
				}],
				next: "dawn"
			},
			{
				id: "decoy",
				label: "Give her a decoy.",
				hint: "Tell her you are afraid of being known. It is too easy. She wanted a fact.",
				echo: echo("decoy", "The Decoy", "You paid her in a beautiful emptiness."),
				flags: { night: "decoy" },
				bonds: [{
					id: "seraphine",
					delta: {
						desire: 2,
						fear: 2,
						loyalty: -1
					}
				}],
				next: "dawn"
			},
			{
				id: "withheld",
				label: "Refuse at the last moment.",
				hint: "The price changed when you saw how carefully she asked.",
				echo: echo("withheld", "Withheld", "You would not pay her, and she smiled anyway."),
				flags: { night: "withheld" },
				bonds: [{
					id: "seraphine",
					delta: {
						loyalty: -2,
						trust: 1,
						fear: 1
					}
				}],
				next: "dawn"
			}
		];
	}
};
var dawn = {
	id: "dawn",
	chapter: "Chapter I",
	title: "A Less Honest Dark",
	blocks: (state) => {
		const arrival = state.flags.arrival ?? "received";
		const pact = state.flags.pact ?? "unbound";
		return [
			kicker("Dawn"),
			title("A Less Honest Dark"),
			prose("Morning in Veyloryth is only a less honest dark. The moon stays up out of spite, pale above the spires, and the rain finally agrees to leave."),
			prose(ARRIVAL_AFTERMATH[arrival]),
			prose(PACT_BRIDGE[pact]),
			hush(nightClose(state.flags.night)),
			prose("They do not ask you to repeat the night. They were listening the first time."),
			speaker("seraphine", "The lock, and the guest she means not to lose"),
			prose(spokenAtDawn("seraphine", state.flags)),
			speaker("cassian", "The margin, and the year he would not open it"),
			prose(spokenAtDawn("cassian", state.flags)),
			speaker("mar", "The errand, becoming real"),
			prose(spokenAtDawn("mar", state.flags)),
			prose(leanLine(state)),
			prose("Two doors have been cut where the corridor used to end. Only one of them will know you. The other will take your hand and give nothing back.")
		];
	},
	choices: (state) => {
		const warm = doorOf(state) === "garden";
		return [{
			id: "open-earned",
			label: warm ? "Open the door that is warm." : "Open the door that is watching.",
			hint: warm ? "The night leaned toward what you left open. This door will answer." : "The night leaned toward what you feared. This door will answer.",
			echo: echo("cut-door", warm ? "The Garden Door" : "The Beast Door", warm ? "You opened the door your openness had already cut." : "You opened the door your fear had already cut."),
			next: "threshold"
		}, {
			id: "try-other",
			label: warm ? "Try the door that is watching." : "Try the door that is warm.",
			hint: warm ? "You may set your hand on it. It already knows you are not its guest." : "You may set your hand on it. Warmth is not what you practiced.",
			echo: echo("other-door", "The Door That Stayed Shut", "You tried the door the night did not cut for you. It remembered, and it refused."),
			next: "dawn"
		}];
	}
};
var threshold = {
	id: "threshold",
	chapter: "Chapter I",
	title: "The Door That Remembered",
	blocks: (state) => {
		if ((state.flags.door ?? doorOf(state)) === "garden") return [
			kicker("The door you cut"),
			title("The Garden Door"),
			plate("/brand/garden.png", "A moonlit garden of black water, red lilies, and a castle beyond the falls.", "BEYOND THE LINTEL"),
			prose("The rose-iron gives. Smoke comes through first, pale as a held breath, and then it is a woman in white and gold. The dark does not survive her."),
			prose("Beyond the lintel the moon is gone. There is a river, and orchards, and stone that has decided to float. She stands in the grass as if she has been waiting since before you had a name worth withholding."),
			hush("Every choice leaves an echo. This one left you a garden."),
			prose("This is the door your night cut. The city will not cut you a kinder one, and it will not forget which hand opened it. The key does not stay in the lock. It falls inward, toward a hall that has been keeping other worlds.")
		];
		return [
			kicker("The door you cut"),
			title("The Beast Door"),
			plate("/brand/hall.png", "A candlelit nave with a gold key floating in a rose-iron arch.", "THE NAVE WITH NO MORNING"),
			prose("The rose-iron gives onto a nave with no morning in it. The path is wet. The next arch is a throat. Smoke stays low, as if it does not want to be seen arriving."),
			prose("What waits there is horned, and the only gold left is in its eyes. It knows the fear you practiced. It does not need the rest of your name."),
			hush("Every choice leaves an echo. This one left the door a beast."),
			prose("This is the door your night cut. Closing your eyes will not persuade it to be the other one. The key breaks as it falls, and the pieces keep going, toward a hall that has been waiting for a hand willing to follow.")
		];
	},
	choices: () => [{
		id: "follow-key",
		label: "Follow the key.",
		hint: "The worlds remember who opened them.",
		echo: echo("follow-key", "The Falling Key", "You followed the key out of the door you cut."),
		next: "archive"
	}]
};
var archive = {
	id: "archive",
	chapter: "Chapter II",
	title: "The World Archive",
	blocks: (state) => {
		const beast = (state.flags.door ?? doorOf(state)) === "beast";
		return [
			kicker("Chapter II · Vorynithal"),
			title("The World Archive"),
			plate("/worlds/vorynithal.png", "A shattered gold key hanging in an open door, with a moonlit city beyond.", beast ? "THE KEY, BROKEN AND STILL FALLING" : "VORYNITHAL, THE HALL BETWEEN"),
			prose(beast ? "You come through carrying pieces. The hall catches them and hangs them in the air anyway, a key that remembers being whole. The floor is black glass. It gives back every world you have not entered yet." : "The garden does not end. It thins, until the orchards are only gold in the glass under your feet. A key hangs whole in the dark ahead of you, patient as a vow."),
			prose("This place is called Vorynithal by the people who fail to leave it, and the World Archive by the people who intend to. A realm of desire, power, and consequence. Your choices shape worlds. Your story shapes you. There are no wrong choices. Only consequences."),
			plate("/worlds/archive.png", "A black-and-gold rotunda of arched worlds, with a floating key at the center.", "THE WORLD ARCHIVE"),
			prose("Eight arches. Celestial Cathedral, where faith is devotion and desire is salvation. Drowned Moon Garden. Bloodlit City. Ember Shores. Crystal Spires. Frosthollow Manor. The Gilded Archive. The Locked Sanctum. Most of them are only light, and light is not an invitation."),
			prose("The key in the center is already turning toward a ninth name the arches do not wear. Leyveil. Every secret there has a pulse. You may look at a world before it takes you. The hall will remember which one you faced."),
			plate("/brand/world.webp", "A violet world cracked with gold light, ringed in a red nebula.", "A WORLD THAT REMEMBERS", "right"),
			letter("I create the lock. You become the key.")
		];
	},
	choices: () => [
		{
			id: "cathedral",
			label: "Face the Celestial Cathedral.",
			hint: "Where faith is devotion, and desire is salvation.",
			echo: echo("cathedral", "Celestial Cathedral", "You faced the arch where desire is called salvation."),
			flags: { look: "cathedral" },
			bonds: [{
				id: "seraphine",
				delta: {
					desire: 1,
					loyalty: 1
				}
			}],
			next: "entry"
		},
		{
			id: "city",
			label: "Face the Bloodlit City.",
			hint: "A red moon, and streets that already know your fear.",
			echo: echo("bloodlit", "Bloodlit City", "You faced the city under the blood moon."),
			flags: { look: "city" },
			bonds: [{
				id: "mar",
				delta: {
					desire: 1,
					fear: 1
				}
			}],
			next: "entry"
		},
		{
			id: "sanctum",
			label: "Stand before the Locked Sanctum.",
			hint: "It will not open. It will remember that you asked.",
			echo: echo("sanctum", "Locked Sanctum", "You stood at a sanctum that would not open, and it wrote your name anyway."),
			flags: { look: "sanctum" },
			bonds: [{
				id: "cassian",
				delta: {
					trust: 1,
					fear: 1
				}
			}],
			next: "entry"
		}
	]
};
var entry = {
	id: "entry",
	chapter: "Chapter II",
	title: "The Unfinished Entry",
	blocks: (state) => {
		const faced = state.flags.look === "cathedral" ? "The cathedral is still only an arch you faced. It has not taken you." : state.flags.look === "city" ? "The blood moon is still only an arch you faced. It has not taken you." : "The sanctum is still shut. You asked, and it wrote nothing but the asking.";
		return [
			kicker("Chapter II · The Archive"),
			title("The Unfinished Entry"),
			plate("/brand/world.webp", "A violet world cracked with gold light, ringed in a red nebula.", "A MARGIN WITH WEATHER", "right"),
			prose(faced),
			prose("Under the arch you faced, the archive has opened a page. Your echo is on the left. The right margin is blank, and the blank holds a thin moon, as if the paper had weather. A guest is already there, ink on one finger, a pear cut into eight even pieces. The spoons beside a too-sweet cup are in a row they will later deny is a system."),
			{
				kind: "speaker",
				name: "Lior Quill",
				aside: "A guest of the margin, not a name in the book"
			},
			prose("“Don’t make me a statue that still eats,” Lior says, and eats one piece anyway. They tap the blank. “I wrote a line. You may hear it. Hearing it is not the same as keeping it. I would like to be remembered. I would not like to be finished.”"),
			prose("What they want remembered is small, and they say it without lowering their voice. “That I opened a door. Not which door. Not who I was when I did it.” They push the next piece of pear toward you. “Say what you want, before you touch the page. The night will keep the saying, and it will also keep whatever you do after.”")
		];
	},
	choices: () => [
		{
			id: "wish-remember",
			label: "I want you remembered.",
			hint: "A stated wish. Not yet the writing.",
			echo: echo("wish-remember", "Said Remembered", "You said you wanted Lior remembered."),
			flags: { entryWish: "remember" },
			next: "entry-hand"
		},
		{
			id: "wish-unfinished",
			label: "I want you left unfinished.",
			hint: "A stated wish. Not yet the writing.",
			echo: echo("wish-unfinished", "Said Unfinished", "You said you wanted Lior left unfinished."),
			flags: { entryWish: "unfinished" },
			next: "entry-hand"
		},
		{
			id: "wish-us",
			label: "I want a record of us, not of you.",
			hint: "A stated wish. Not yet the writing.",
			echo: echo("wish-us", "Said the Meeting", "You said you wanted a record of the meeting, not of Lior."),
			flags: { entryWish: "us" },
			next: "entry-hand"
		}
	]
};
function wishActLine(state) {
	const wish = state.flags.entryWish;
	const act = state.flags.entryAct;
	const said = wish === "remember" ? "You said you wanted them remembered." : wish === "unfinished" ? "You said you wanted them left unfinished." : "You said you wanted a record of the meeting, not of them.";
	const did = act === "spoke" ? "Then you spoke their sentence." : act === "blank" ? "Then you left the margin blank." : "Then you wrote a line of your own beside theirs.";
	if (wish === "remember" && act === "spoke" || wish === "unfinished" && act === "blank" || wish === "us" && act === "beside") return `${said} ${did} The night reports the match. It does not praise it.`;
	return `${said} ${did} Both lines will be kept. Neither one corrects the other.`;
}
var entryHand = {
	id: "entry-hand",
	chapter: "Chapter II",
	title: "The Unsigned Line",
	blocks: () => [
		kicker("Chapter II · The Archive"),
		title("The Unsigned Line"),
		prose("Lior unfolds the draft. The line is short enough to memorize and light enough, they hope, to lift later. They have not signed it."),
		letter("I opened a door and kept the key."),
		prose("“The house already owns a sentence near this one,” they say. “That is why the signature is still missing. You may put mine on the record, leave the moon where it is, or write your own line beside it. You may not sign my words as if they were yours.”"),
		hush("There is no right hand for this. There is only the hand you use, and the order you used it in.")
	],
	choices: () => [
		{
			id: "speak-line",
			label: "Speak their sentence into the archive.",
			hint: "Their words. Your voice. Then stop.",
			echo: echo("spoke-line", "Spoke the Line", "You spoke Lior’s sentence into the archive and stopped."),
			flags: { entryAct: "spoke" },
			next: "entry-after"
		},
		{
			id: "leave-blank",
			label: "Leave the margin blank.",
			hint: "Close the page. Do not record the line.",
			echo: echo("left-blank", "Left Blank", "You left Lior’s margin blank."),
			flags: { entryAct: "blank" },
			next: "entry-after"
		},
		{
			id: "write-beside",
			label: "Set your own line beside theirs.",
			hint: "We were here. The rest is not mine to close.",
			echo: echo("wrote-beside", "Wrote Beside", "You wrote beside Lior: We were here. The rest is not mine to close."),
			flags: { entryAct: "beside" },
			next: "entry-after"
		}
	]
};
var entryAfter = {
	id: "entry-after",
	chapter: "Chapter II",
	title: "What the Margin Kept",
	blocks: (state) => {
		const act = state.flags.entryAct;
		const now = act === "spoke" ? "The moon in the margin steadies. Lior laughs once, surprised that the line sounds like them. “You kept my wording. I had hoped you would, and I had hoped you wouldn’t.” They do not ask you to add a word." : act === "blank" ? "Lior is relieved, and then a little insulted, and then funny about sovereigns who refuse crowns. They look to see whether you laughed. You did not have to. They offer the piece of pear they had saved for after the decision." : "Lior reads your line twice. “A memory of us, not a definition of me. I can live in that. I may argue with the adjectives.” They do not touch their own unsigned draft.";
		const later = act === "spoke" ? "When their name is touched, the archive will repeat the sentence. They will be proud of it in company and restless when the page is only the two of you." : act === "blank" ? "Nothing in the archive finishes them. If someone asks who they were tonight, the page will say only that you were here and did not write." : "The archive holds two hands. Yours can be quoted without quoting them. They will defend your sentence in public and still ask, later, whether one word should change.";
		return [
			kicker("Chapter II · The Archive"),
			title("What the Margin Kept"),
			prose(now),
			prose(wishActLine(state)),
			prose(later),
			prose("Leyveil is still ahead, and it will not wait forever. You may go on with this writing. You may also add a second line. The first will stay where you put it.")
		];
	},
	choices: () => [{
		id: "go-on",
		label: "Go on to Leyveil with this writing.",
		hint: "The first echo stays. Nothing new is written over it.",
		echo: echo("went-on", "Went On", "You left the first writing in the order you made it and went on."),
		next: "leyveil"
	}, {
		id: "second-writing",
		label: "Open a second writing.",
		hint: "You may choose differently. You may not erase the first.",
		echo: echo("opened-second", "Second Writing", "You opened a second writing and found the first still there."),
		next: "entry-revise"
	}]
};
var entryRevise = {
	id: "entry-revise",
	chapter: "Chapter II",
	title: "The Second Writing",
	blocks: (state) => {
		const offer = state.flags.entryAct === "spoke" ? "You spoke their sentence. You may give it back. The archive will keep the night you spoke it, and it will keep the night you unsigned it." : state.flags.entryAct === "blank" ? "You left the margin blank. You may speak the line now. The blank will remain underneath the speaking." : "You wrote beside them. You may choose a different beside. You cannot throw out their unsigned draft, and you cannot throw out the first beside.";
		return [
			kicker("Chapter II · The Archive"),
			title("The Second Writing"),
			prose(offer),
			prose("Lior waits without coaching you. The pear is gone. The spoons are still in their denied row.")
		];
	},
	choices: (state) => {
		const leave = {
			id: "leave-first",
			label: "Leave the first line standing.",
			hint: "You looked at a second writing and did not take it.",
			echo: echo("left-first", "First Line Standing", "You opened the second writing and left the first line standing."),
			next: "leyveil"
		};
		if (state.flags.entryAct === "blank") return [{
			id: "speak-later",
			label: "Speak the line you left unsigned.",
			hint: "The blank stays. The sentence joins it.",
			echo: echo("spoke-later", "Spoken Later", "You left Lior unwritten, and then you chose to remember the line."),
			flags: { entryRevise: "remembered-late" },
			next: "leyveil"
		}, leave];
		if (state.flags.entryAct === "beside") return [{
			id: "rewrite-beside",
			label: "Choose a different beside.",
			hint: "Only your line. Their draft is not yours to strike.",
			echo: echo("rewrote-beside", "A Different Beside", "You wrote beside Lior, and then you chose a different beside."),
			flags: { entryRevise: "rewrote-beside" },
			next: "leyveil"
		}, leave];
		return [{
			id: "give-back",
			label: "Give the sentence back.",
			hint: "Unsign it. The speaking remains visible.",
			echo: echo("gave-back", "Gave the Sentence Back", "You spoke Lior, and then you gave the sentence back."),
			flags: { entryRevise: "gave-back" },
			next: "leyveil"
		}, leave];
	}
};
var leyveil = {
	id: "leyveil",
	chapter: "Chapter II",
	title: "Leyveil",
	blocks: (state) => {
		const look = state.flags.look === "cathedral" ? "You carry the cathedral’s sentence with you: desire, called salvation. Leyveil hears it and does not correct you." : state.flags.look === "city" ? "You carry the blood moon in the back of your mouth. Leyveil prefers its own moon, and it lets you keep the other one anyway." : "You asked a locked door its name and were refused. Leyveil, rudely, is already open.";
		return [
			kicker("Chapter II · Leyveil"),
			title("Every Secret Has a Pulse"),
			plate("/brand/river.jpg", "A river of light winding through purple trees toward distant spires.", "THE ROAD OF LIGHT"),
			film("/worlds/leyveil.mp4", "LEYVEIL"),
			prose("There are worlds you discover, and worlds that have been waiting for you."),
			prose(look),
			prose("The road is a vein of gold between black spires. Two men stand under a moon that has agreed, for once, to be a witness. One wears black as if it were a verdict. One wears ivory and gold as if ivory could be a kindness. Between their hands a sigil burns, round as a vow, crossed like a wound."),
			{
				kind: "speaker",
				name: "Kishon",
				aside: "The name the mirror has been keeping"
			},
			prose("The man in black does not look at you yet. Kishon. The city says it the way a pulse says a secret: because it cannot help it. He has been trying to be forgotten, and Leyveil has been refusing. He wants to be spoken, not filed. If you say him, he will have to turn."),
			{
				kind: "speaker",
				name: "Elian",
				aside: "Ivory, gold, and the hand that offers the mark"
			},
			prose("Elian is the one already reaching. “Here, a single choice can change a life,” he says, and he is not performing it. “Some secrets change everything. I would like this one to be chosen, not inherited. Where one choice ignites a destiny, I would rather it be yours than the glass’s.”"),
			prose("Behind them a book lies open on red cloth, and three mirrors. One holds a road. One holds a masked figure. One holds two people about to be brave. The center glass cracks from the middle, as if the truth inside it had a pulse too strong for silver."),
			hush("Some stories are meant to be read. Others are waiting to be entered.")
		];
	},
	choices: () => [{
		id: "enter-leyveil",
		label: "Step onto the road of light.",
		hint: "Leyveil does not open for a reader. It opens for a guest.",
		echo: echo("leyveil", "Leyveil", "You entered the world where every secret has a pulse."),
		next: "eclipse"
	}]
};
var eclipse = {
	id: "eclipse",
	chapter: "Chapter II",
	title: "Eclipse of Vows",
	blocks: (state) => {
		const fromHouse = state.flags.night === "secret-given" ? "The mirror already knows you give true things away. It is interested in whether you will take one back." : state.flags.night === "burned" ? "The mirror smells ash on you. It is not afraid of your hands. Elian is." : state.flags.reply === "lie" ? "The mirror has no use for the costume. It keeps the face under it, and it has been keeping it longer than you have." : "The mirror has been waiting since the windowless room. It remembers the light you asked them not to open.";
		return [
			kicker("Chapter II · Eclipse of Vows"),
			title("Eclipse of Vows"),
			plate("/brand/oval-mirror.png", "A gold oval mirror filled with purple smoke, a key waiting on black marble.", "BEFORE IT SHOWS YOU"),
			plate("/worlds/eclipse.png", "A man in a black coat stands in a cracked mirror under a moon, a gold feather burning beside him.", "THE MIRROR DOES NOT LIE", "top"),
			hush("The mirror doesn’t lie. But it remembers everything you’ve tried to forget."),
			prose(fromHouse),
			prose("Kishon stands with his back to you, inside the glass, rain on a road that leads to more of Leyveil. A feather burns in the air to his right. It is Elian’s. The ivory lord is not in the mirror. He is beside you, close enough that the vow could be a breath."),
			prose("“Claim it, or leave it, or say him,” Elian says. “I will not choose for you. I have already chosen to be here when you do. He has been in that glass because someone loved him and then tried to make a secret of it. Secrets in Leyveil do not die. They pulse.”"),
			...state.flags.emberUse ? [prose(state.flags.emberUse === "hold" ? "The heat already has a name. You held it. Elian saw you set the terms, and he does not confuse quiet with mildness." : state.flags.emberUse === "spend" ? "The heat already has a name. You spent it where something could move. Elian saw the cost, and he did not look away to make it prettier." : state.flags.emberUse === "give" ? "The heat already has a name. You gave the moment to someone who was not afraid of you. Elian counts that as a choice, not as an absence of one." : "You looked at the plainer word and refused the prettier name. The mirror has not forgotten either.")] : []
		];
	},
	choices: (state) => {
		const vow = [
			{
				id: "feather",
				label: "Reach for the feather.",
				hint: "Claim the truth, no matter the cost.",
				echo: echo("feather", "The Feather", "You reached for the truth the mirror was keeping."),
				flags: { vow: "feather" },
				bonds: [{
					id: "cassian",
					delta: {
						trust: 1,
						fear: 1
					}
				}, {
					id: "seraphine",
					delta: { desire: 1 }
				}],
				next: "vow"
			},
			{
				id: "shadow",
				label: "Turn away.",
				hint: "Some truths are safer in shadow.",
				echo: echo("shadow", "Turned from the Glass", "You left the mirror’s truth in shadow."),
				flags: { vow: "shadow" },
				bonds: [{
					id: "seraphine",
					delta: {
						loyalty: 1,
						fear: 1
					}
				}, {
					id: "mar",
					delta: { desire: 1 }
				}],
				next: "vow"
			},
			{
				id: "name",
				label: "Speak his name.",
				hint: "Call him here. Confront what binds you.",
				echo: echo("kishon", "Kishon", "You spoke his name, and the mirror had to let him turn."),
				flags: { vow: "name" },
				bonds: [{
					id: "mar",
					delta: {
						loyalty: 1,
						desire: 1
					}
				}, {
					id: "cassian",
					delta: {
						fear: 1,
						trust: 1
					}
				}],
				next: "vow"
			}
		];
		if (state.flags.emberUse) return vow;
		return [{
			id: "name-heat",
			label: "Let the mirror name the heat.",
			hint: "It has a plainer word, and a name it would rather write.",
			echo: echo("name-heat", "The Heat", "You asked the mirror to name the heat before you made the vow."),
			next: "ember"
		}, ...vow];
	}
};
var ember = {
	id: "ember",
	chapter: "Chapter II",
	title: "The Emberveined",
	blocks: () => [
		kicker("Chapter II · The Mirror"),
		title("The Emberveined"),
		plate("/worlds/eclipse.png", "A man in a black coat stands in a cracked mirror under a moon, a gold feather burning beside him.", "THE PLAINER WORD", "top"),
		prose("The mirror does not flatter you. It has a plainer word, and it says that word first. The Angry. Then it offers another name, if you want the heat to answer to you instead of spending you. The Emberveined."),
		hush("Strength, discipline, and meaningful control."),
		prose("The gift is aim. You can hold heat still enough to use it. The hunger is for strength that answers to you, and for control that means something, not a louder room. The contradiction is that discipline can be anger in a cleaner coat. The shadow is the moment meaningful control starts choosing for someone who cannot leave. The invitation is narrower than the promise: move what you mean to move. Do not spend the heat on a person."),
		prose("Elian does not take the name for you. Kishon, inside the glass, does not turn for it. The vow is still waiting. This is only what you do with the heat.")
	],
	choices: () => [
		{
			id: "ember-hold",
			label: "Hold it. Set the terms. Do not raise your voice.",
			hint: "Discipline. The heat stays aimed.",
			echo: echo("ember-hold", "Held the Heat", "You held the heat and set the terms without raising your voice."),
			flags: { emberUse: "hold" },
			bonds: [{
				id: "seraphine",
				delta: { trust: 1 }
			}],
			next: "eclipse"
		},
		{
			id: "ember-spend",
			label: "Spend it on the thing that needs to move.",
			hint: "Strength. Let them see the cost.",
			echo: echo("ember-spend", "Spent the Heat", "You spent the heat where something could move, and you let the cost show."),
			flags: { emberUse: "spend" },
			bonds: [{
				id: "cassian",
				delta: { fear: 1 }
			}],
			next: "eclipse"
		},
		{
			id: "ember-give",
			label: "Give the moment to someone who is not afraid of you.",
			hint: "Control you do not keep.",
			echo: echo("ember-give", "Gave the Moment", "You gave the heated moment to someone who was not afraid of you."),
			flags: { emberUse: "give" },
			bonds: [{
				id: "mar",
				delta: { trust: 1 }
			}],
			next: "eclipse"
		},
		{
			id: "ember-unnamed",
			label: "Leave the heat unnamed.",
			hint: "You saw The Angry. You do not have to wear The Emberveined.",
			echo: echo("ember-unnamed", "Heat Unnamed", "You looked at the word Angry and refused the prettier name."),
			flags: { emberUse: "unnamed" },
			next: "eclipse"
		}
	]
};
function vowClose(state) {
	if (state.flags.vow === "feather") return "The feather is warm, and then it is only light on your fingers. The mirror gives up the picture it was hoarding: two men, black and ivory, a kiss the glass has been breaking around for longer than the night. Elian exhales as if you had returned something of his. Kishon does not turn. The truth is in your hand now. He can wait to be seen until you decide the cost was worth the face.";
	if (state.flags.vow === "name") return "You say it. Kishon. The mirror hates the syllable and lets him go anyway. He turns. The rain is on his coat and not on you. For a moment the glass shows what it has been guarding — his mouth, Elian’s, a kiss interrupted by your voice — and then the image breaks into gold, because a name spoken is a stronger lock than a secret kept. “You called me,” he says. He sounds ruined, and relieved, and unwilling to pretend he did not hear the order of it. Elian’s hand finds yours and does not take the credit.";
	return "You turn away. The mirror keeps the kiss, the feather, the name. It is offended, and it is careful with what you refused, which is its own kind of devotion. Elian does not follow you with a plea. “Safer,” he says, “is still a choice. I will remember that you made it looking at him, not at the floor.” Kishon stays in the glass. Some mercies are only delays. Leyveil is patient about those.";
}
var vow = {
	id: "vow",
	chapter: "Chapter II",
	title: "What the Glass Kept",
	blocks: (state) => [
		kicker("Chapter II"),
		title("What the Glass Kept"),
		plate("/brand/star-mirror.jpg", "An ornate gold mirror in a candlelit stone room, holding a moon and threads of light.", "WHAT THE GLASS KEPT"),
		prose(vowClose(state)),
		prose("Veyloryth feels the world open. Distance is a story houses tell. The three of them were listening the first time, and they are listening now."),
		speaker("seraphine", "Across a door she did not lock"),
		prose(state.flags.vow === "name" ? "“You spoke a name that was not mine,” she says, and the roses hear it. “Kishon. I will not pretend the syllable did not find me. Bring it home, or do not. I will know which.”" : state.flags.vow === "feather" ? "“You reached,” she says. “In a world that is not my wing. I felt the feather as if it had been cut from something I lock from my side. I am not angry. I am keeping the shape of the reach.”" : "“You turned from a mirror,” she says, almost proud. “I taught you nothing so useful by accident. Do not thank me. I am afraid the shadow fits you.”"),
		speaker("cassian", "A margin, written in another world"),
		prose(state.flags.vow === "name" ? "“Kishon,” he says, as if testing the ink. “A name spoken is how a private thing becomes law. I wrote it down. I have not decided whether I should have. That indecision is yours as much as mine.”" : state.flags.vow === "feather" ? "“You took the truth out of the glass. Good. Truths left in mirrors become religions. I have numbered this one beside the page. Come tell me if the feather burned.”" : "“You left it in shadow.” He sounds tired, and kin to you. “I know that door. It is how a drawer stays shut for a year. I will not scold you for a cowardice I invented.”"),
		speaker("mar", "The report he will not write"),
		prose(state.flags.vow === "name" ? "“You said him out loud.” The laugh does not arrive. “I will not sell that. The not-selling is going to ruin my rate, and I want you to remember that I chose the ruin where you could hear it.”" : state.flags.vow === "feather" ? "“You reached in front of a mirror for a thing that could ruin a man. Impressive. Unsteadying. I am not invoicing either feeling. Don’t ask me to. I’ll do it, and then I’ll hate the handwriting.”" : "“You turned away. Taste, the court would call it.” His voice drops. “I wanted to see the face you spared yourself. Unfortunate. Memorable. Mine to keep, since you wouldn’t.”"),
		plate("/brand/rose-key.jpg", "A gold key crowned with a rose, hanging in the dark.", "THE KEY THAT FELL"),
		prose("The key does not stay in your hand. It falls the way it fell out of the door you cut, and this time it lands on a book the arches did not bother to name. The year has been torn out of every page. What remains is a woman’s hand, and the heat where a name used to be."),
		letter("Welcome home, Veylorythian. Your story awaits. The worlds remember who opened them.")
	],
	choices: () => [{
		id: "open-diary",
		label: "Open the diary the key fell on.",
		hint: "The year is torn out. Dates are doors.",
		echo: echo("torn-year", "The Torn Year", "You opened a diary that refused to tell you when."),
		next: "chronicle"
	}]
};
var chronicle = {
	id: "chronicle",
	chapter: "Chapter III",
	title: "Demons & Saints",
	blocks: () => [
		kicker("Chapter III · Demons & Saints"),
		title("Chronicles of the Cursed Ones"),
		plate("/brand/page.jpg", "A gilt frame around a black page, with a rose key at the top and fallen petals.", "THE YEAR TORN OUT", "center", "contain"),
		prose("The book opens on a name written as if the writer expected to be argued with. Juliet Midnight Rose. Half human, half demon. The pages call that a Darkling: a person the world would rather file under rumor, who has decided to be the rumor’s investigator instead."),
		prose("She hunts what ordinary people must not be asked to believe. Demons. Witches. Places that eat a name and call the eating weather. Her magic costs. Her mind, used as a key, costs more. She does the work so her children can keep a morning that does not know the word for what hunted their mother. Bella is pressed into the paper hard enough to cut. Rose is written beside a road this entry has not reached."),
		prose("The diary loves more than once and will not rank the loves. Richard. Jonathan. Husbands, wives, the nights that were chosen. None of them is a draft of the others. Where a third name should be, the ink is scratched until the paper is warm. Not Richard. Not Jonathan. Separation wounds the writer. Reunion burns. You are not told who. The curse that did this is not this case, and the diary is offended that you looked for the answer here."),
		hush("Years are omitted on purpose. Dates are doors. A missing page is how a mystery stays alive."),
		hush("The page is yours, though marked and weathered. You do not have to prove the healing. It will meet you where you are."),
		prose("The page that offers itself is dated 11/12, and then a year that has been made into a lock: XX1X. Off the Gulf Coast, hundreds gone. The theories have found a shore. They are calling it an island.")
	],
	choices: () => [{
		id: "read-island",
		label: "Read the island that was not an island.",
		hint: "Understanding a monster changes the judgment. It does not cancel it.",
		echo: echo("island-page", "11/12", "You turned to the entry the diary had left in plain sight."),
		next: "gulf"
	}]
};
var gulf = {
	id: "gulf",
	chapter: "Chapter III",
	title: "The Island That Wasn’t an Island",
	blocks: () => [
		kicker("Diary · 11/12 / XX1X"),
		title("The Island That Wasn’t an Island"),
		{
			kind: "speaker",
			name: "Juliet Midnight Rose",
			aside: "A hand that expects to be reread by someone who loves her"
		},
		prose("“Hundreds of people have vanished off the Gulf, and the theories have found a shore to stand on. They call it an island. I have watched the footage until the trees started watching back. Paradise, when it performs, is hungry.”"),
		prose("She packs as an investigator, not a pilgrim. Enough mind to speak with what should be silent. Enough spellcraft to be sorry afterward. The limit she will not spend is the children. Rose is ahead of her, with Richard. Bella is a reason written in the margin, not a passenger on this page. The diary leaves blank the manner of her leaving."),
		prose("Home is not a safe place. It is still the place that should know she is going toward a lie with roots. Or she can be in the water before the curious hire boats. Or she can ask the Gulf what it is hiding, and pay for the answer with a mind that will not come back unused.")
	],
	choices: () => [
		{
			id: "note",
			label: "Leave Richard the truth, then go.",
			hint: "Rose should not learn this from a theory with a view count.",
			echo: echo("richard-note", "The Note", "You had her tell Richard the truth before the Gulf could lie for her."),
			flags: { approach: "note" },
			bonds: [{
				id: "seraphine",
				delta: {
					loyalty: 1,
					trust: 1
				}
			}],
			next: "paradise"
		},
		{
			id: "speed",
			label: "Go before the theories become a pilgrimage.",
			hint: "Every hour the shore drinks, it learns a new guest.",
			echo: echo("gulf-speed", "Before the Pilgrimage", "You sent her to the Gulf before she warned the house."),
			flags: { approach: "speed" },
			bonds: [{
				id: "mar",
				delta: {
					fear: 1,
					desire: 1
				}
			}],
			next: "paradise"
		},
		{
			id: "water",
			label: "Ask the water what it is hiding.",
			hint: "A memory read by force is evidence. It is also a wound.",
			echo: echo("ask-water", "Asked the Water", "You had her open her mind to the Gulf before she trusted her feet."),
			flags: { approach: "water" },
			bonds: [{
				id: "cassian",
				delta: {
					trust: 1,
					fear: 1
				}
			}],
			next: "paradise"
		}
	]
};
function paradiseOpen(state) {
	if (state.flags.approach === "note") return "Richard has the truth in his hand before the coast does. It does not make the water kinder. It makes the lie she might have told him impossible, which is a kind of armor, and a kind of debt.";
	if (state.flags.approach === "water") return "The Gulf answers before the sand does, and the answer hurts. Something under the green is still a man. The man is tired of being geography. Juliet’s mind comes back with a bruise in it the shape of someone else’s grief.";
	return "She does not write home. By the time the diary admits this, a boat of the curious is an hour behind her, and the shore has already learned their names from the way they laugh.";
}
var paradise = {
	id: "paradise",
	chapter: "Chapter III",
	title: "Paradise, Performing",
	blocks: (state) => [
		kicker("Diary · 11/12 / XX1X"),
		title("Paradise, Performing"),
		prose(paradiseOpen(state)),
		prose("What the footage called an island is a fish that learned the shape of land and could not stop. Trees. Animals. A shore that smells like forgiveness. Under the roots the guests are not gone. They are conscious corpses, kept awake so the beast can go on being a place."),
		prose("Juliet sets her mind against theirs. It costs, the way a lock costs the hand that forces it. A dead man who is not permitted to be dead tells her the rest, because understanding is the only kindness left that does not feed the spell."),
		prose("Timothy. A Dustform, and a genius, fleeing a marriage he did not survive wanting. His lover was with him. Emily Williams came aboard the ship where they thought they had escaped her, burned the vessel, and died in the burning. The lover spent the last of the escape on Timothy and did not come with it. Alone, grieving, stranded, Timothy worked a survival spell from memory onto a fish. The spell failed into paradise. Anyone who stays is emptied, then kept, so the island can remain beautiful."),
		hush("Understanding a monster changes the judgment. It does not owe the monster mercy."),
		prose("His remains are in the roots. The key the dead give her is simple and cruel: take him to the ocean where his love perished. Let the water have him. The land, if it is honest, will remember it was a fish.")
	],
	choices: () => [
		{
			id: "ocean",
			label: "Carry him to the water where his love died.",
			hint: "The key is grief. Use it anyway.",
			echo: echo("ocean-key", "Where His Love Died", "You carried Timothy to the water and let the island stop being a place."),
			flags: { tide: "ocean" },
			bonds: [{
				id: "seraphine",
				delta: { loyalty: 1 }
			}, {
				id: "cassian",
				delta: { trust: 1 }
			}],
			next: "trench"
		},
		{
			id: "sink",
			label: "Sink it. Do not negotiate.",
			hint: "A paradise that eats people does not get a funeral.",
			echo: echo("sink-island", "No Funeral", "You sank the false paradise without giving its grief the last word."),
			flags: { tide: "sink" },
			bonds: [{
				id: "mar",
				delta: {
					fear: 1,
					loyalty: 1
				}
			}, {
				id: "cassian",
				delta: { fear: 1 }
			}],
			next: "trench"
		},
		{
			id: "free",
			label: "Free the guests. Leave him in the roots.",
			hint: "A monster that grieves is still a monster.",
			echo: echo("guests-only", "The Guests First", "You freed the people the island was keeping, and left its maker where the spell had planted him."),
			flags: { tide: "free" },
			bonds: [{
				id: "seraphine",
				delta: { fear: 1 }
			}, {
				id: "mar",
				delta: { loyalty: 1 }
			}],
			next: "trench"
		}
	]
};
function insideTheFish(state) {
	if (state.flags.tide === "ocean") return "She digs him free of the roots. He is not heavy. Grief that has become geography rarely is. She puts him in the water with a stone, on the stretch of sea that took his lover and finally took Emily’s fire. The island weakens like a lie that has been named. Then it swallows her anyway. A spell this old does not die politely.";
	if (state.flags.tide === "sink") return "She does not carry him. She cuts the roots and drives the false shore toward depth, and the dead resent her for refusing their key even as they thank her for the speed. The island swallows her out of spite. Inside, she speaks the freeing spell without the grief they recommended. It works. It costs more, because she invented a lock instead of using the one that was offered.";
	return "She will not drown him. The guests are the debt. The maker can stay a place. The diary does not flatter the sentence. The souls do not come loose from the outside, so she has to be swallowed to speak them free, and without his drowning the beast is stronger. The acid learns her name before she learns its.";
}
var trench = {
	id: "trench",
	chapter: "Chapter III",
	title: "Inside the Fish",
	blocks: (state) => [
		kicker("Diary · 11/12 / XX1X"),
		title("Inside the Fish"),
		prose(insideTheFish(state)),
		prose("From the inside, depleted, ugly, and correct, she frees them. The conscious dead go out like lamps that were never asked to be lanterns. What is left of the island sinks, and keeps sinking, toward a trench deep enough to be a mercy or a prison. The diary will not say which. Juliet climbs into a boat that feels like a rumor of a boat and points it toward Richard, and toward Rose."),
		{
			kind: "speaker",
			name: "Lily",
			aside: "A love Juliet returned once, and will not counterfeit"
		},
		prose("On the way, Lily finds her. Juliet once pulled her out of a trade that sold people to demons as if people were weather. There was one night, chosen, already over. Lily has kept it. Juliet has not, and will not pretend the night was a future. She wants Lily free: a love that can be returned, a family that is not a rescue."),
		prose("The diary leaves the saying of it to you. A plain no. A kindness that does not flirt. Or a delay, which is a lie with better manners.")
	],
	choices: () => [
		{
			id: "lily-truth",
			label: "Tell her the love is not returned.",
			hint: "Let her run. Clean hurt is still hurt.",
			echo: echo("lily-truth", "Not Returned", "You had Juliet say she does not love Lily, and Lily ran."),
			flags: { lily: "truth" },
			bonds: [{
				id: "seraphine",
				delta: { loyalty: 1 }
			}, {
				id: "cassian",
				delta: { trust: 1 }
			}],
			next: "margin"
		},
		{
			id: "lily-kind",
			label: "Send her toward a life that can answer.",
			hint: "You are free. I am not your home.",
			echo: echo("lily-kind", "Not a Rescue", "You had Juliet send Lily toward a love that could love her back."),
			flags: { lily: "kind" },
			bonds: [{
				id: "seraphine",
				delta: {
					loyalty: 1,
					desire: 1
				}
			}, {
				id: "mar",
				delta: { loyalty: 1 }
			}],
			next: "margin"
		},
		{
			id: "lily-hope",
			label: "Let her leave with a maybe.",
			hint: "Not now. The diary will know you flinched.",
			echo: echo("lily-hope", "A Delayed No", "You let Lily hope. The diary has marked it as a lie."),
			flags: { lily: "hope" },
			bonds: [{
				id: "cassian",
				delta: { fear: 1 }
			}, {
				id: "mar",
				delta: {
					desire: 1,
					fear: 1
				}
			}],
			next: "margin"
		}
	]
};
function lilyClose(state) {
	if (state.flags.lily === "truth") return "Juliet says it without a costume. She does not love her. The night was real and it is over, and a rescue is not a marriage. Lily runs. The hurt is clean, which is not the same as kind. Juliet does not follow. She is too emptied by the fish, and she will not spend the last of herself on a lie that would feel like gentleness.";
	if (state.flags.lily === "kind") return "“You are free,” Juliet says. “I am not your home. Let someone be.” She does not touch her. She does not offer the night again, even as comfort. Lily stays one breath longer than pride, then goes toward a life the diary has not written, which is the point. Juliet watches the road until it is only road.";
	return "Juliet says not now. The words are polite and false, and both women hear the falsehood, and only one of them is hurt by hoping anyway. Lily leaves with a door still painted on the air. Juliet hates the handwriting before the ink is dry. The diary underlines the sentence and will not let you call it mercy.";
}
function marginSeraphine(state) {
	if (state.flags.tide === "ocean") return "“You made her carry him,” she says. “Grief as a key. I have used worse, and I have hated myself in better rooms. Do not tell me it was only a story. I felt the stone.”";
	if (state.flags.tide === "sink") return "“No funeral,” she says, almost proud, and then not. “I lock doors. You sank one. Bring me the part you are not saying about the woman you sent away after.”";
	return "“You left the hunger planted.” The roses go quiet, which is how she is afraid. “The guests are free. The shore still knows their names. I would have wanted the guests. I am angry with you for being me.”";
}
function marginCassian(state) {
	if (state.flags.lily === "hope") return "“A maybe,” he says. “In the margin of a woman who investigates lies for a living. I have written that kind of sentence. It keeps a drawer shut. I thought you had watched me regret it.”";
	if (state.flags.tide === "sink") return "“You refused the key the dead offered and built another. It worked. It is in the file beside my page, the one I signed and hid. Come tell me what the acid asked you to pay. I will not pretend I don’t want the number.”";
	return "“Timothy’s spell failed into a place. I know that error. A private thing, left alone, becomes law. You judged it. I have numbered the judgment. I have not decided if I am allowed to admire it.”";
}
function marginMar(state) {
	if (state.flags.lily === "truth") return "“She would not sell the woman a feeling.” No laugh. “I heard it from a world away and it sounded like me on a night I am trying to survive. Don’t make a speech. I’ll ruin it by pricing the silence.”";
	if (state.flags.tide === "free") return "“You saved the guests and left the pretty monster its job. Taste, someone will call it. I wanted them unnamed by the island more than I wanted a moral. You managed half. I’ll remember which half.”";
	return "“An island that keeps people as scenery.” His voice drops. “I have delivered people into rooms that did the same quietly. You put this one in a trench. I am not invoicing the relief. Remember that I didn’t.”";
}
var PASSAGES = {
	door,
	greeting,
	whisper,
	second,
	bargain,
	night,
	dawn,
	threshold,
	archive,
	entry,
	"entry-hand": entryHand,
	"entry-after": entryAfter,
	"entry-revise": entryRevise,
	leyveil,
	eclipse,
	ember,
	vow,
	chronicle,
	gulf,
	paradise,
	trench,
	margin: {
		id: "margin",
		chapter: "Chapter III",
		title: "The Margin",
		blocks: (state) => [
			kicker("Chapter III · Demons & Saints"),
			title("The Margin"),
			prose(lilyClose(state)),
			prose("The diary writes the judgment in Juliet’s hand, then in a second hand that is yours. It does not thank you. This date now opens onto what you chose. The scratched name warms the page and does not become readable. Whoever he is, he is not the island. The curse that binds them is not a puzzle this entry will solve."),
			prose("Farther down, in a tighter hand, a locked room: Satanos. Not a species. A cult, with ranks, doctrine, and a rival inside it who wants Juliet and hates that she will not be had. The diary names the organization the way a woman names a door she still has to live beside. Then it stops. The apocalypse they are afraid of is not today’s weather. Today was a fish, a grief, and a woman who spent herself so other people could stop being scenery."),
			prose("Veyloryth feels the page turn. The three of them were not in the Gulf. They heard you author it."),
			speaker("seraphine", "Across a diary she did not lock"),
			prose(marginSeraphine(state)),
			speaker("cassian", "A case file in another century"),
			prose(marginCassian(state)),
			speaker("mar", "The report, still unwritten"),
			prose(marginMar(state)),
			letter("Dates are doors. This one remembers who judged it.")
		],
		choices: () => []
	}
};
function getPassage(id) {
	return PASSAGES[id] ?? door;
}
function present(save) {
	const passage = getPassage(save.passageId);
	const state = {
		flags: save.flags,
		bonds: save.bonds,
		echoes: save.echoes,
		met: save.met
	};
	return {
		passage,
		blocks: passage.blocks(state),
		choices: passage.choices(state)
	};
}
var BASELINE = {
	trust: 2,
	desire: 2,
	loyalty: 2,
	fear: 1
};
function meetIds(flags, choice) {
	const ids = /* @__PURE__ */ new Set();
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
function applyChoice(save, choice) {
	const snapshot = {
		passageId: save.passageId,
		flags: save.flags,
		bonds: save.bonds,
		echoes: save.echoes,
		met: save.met
	};
	let flags = {
		...save.flags,
		...choice.flags
	};
	const second = secondOf(flags);
	if (second) flags = {
		...flags,
		second
	};
	let bonds = save.bonds;
	const met = [...save.met];
	for (const id of meetIds(flags, choice)) if (!met.includes(id)) {
		met.push(id);
		bonds = {
			...bonds,
			[id]: { ...BASELINE }
		};
	}
	for (const bond of choice.bonds ?? []) bonds = shift(bonds, bond.id, bond.delta);
	if (choice.next === "threshold") flags = {
		...flags,
		door: doorOf({
			flags,
			bonds
		})
	};
	const echoes = save.echoes.some((echo) => echo.id === choice.echo.id) ? save.echoes : [...save.echoes, choice.echo];
	return {
		passageId: choice.next,
		flags,
		bonds,
		echoes,
		met,
		history: [...save.history, snapshot],
		finished: false
	};
}
var zero = () => ({
	devotion: 0,
	truth: 0,
	mercy: 0,
	hunger: 0,
	survival: 0
});
function freshRoad() {
	return {
		nodeId: "gallery",
		echoes: zero(),
		clues: [],
		silasTrust: 0,
		history: [],
		endingId: null,
		looked: [],
		aftermath: false
	};
}
var ROAD_NODES = {
	gallery: {
		id: "gallery",
		number: "I",
		title: "The Empty Portrait",
		paragraphs: [
			"At 2:17 a.m., the Vesper Gallery sends you a photograph no one remembers taking. Curator Elian Vale stands beside a black canvas, one hand lifted as if warning the photographer to stay back.",
			"By the time you arrive, Elian is gone. His coffee still breathes steam. His coat holds the shape of his shoulders. The carpet is pressed where his shoes had been, but the photograph on your phone has changed. Now it shows only the space beside the canvas.",
			"The brass title beneath the frame reads THE VANISHING ROAD. The painting contains no road. Only a pale interruption where part of the world has been removed."
		],
		prompt: "The gallery phone begins to ring from inside Elian’s abandoned coat.",
		choices: [
			{
				id: "answer-phone",
				label: "Lift the receiver and say, “Elian, do not come closer.”",
				detail: "Give the voice a warning, not your name.",
				mark: "mirror",
				effects: {
					devotion: 1,
					truth: 1
				},
				silasTrust: 1,
				clues: ["last-warning"],
				consequence: "A man whispers, “Do not let the road learn your name.” Then the line goes dead.",
				next: "cord"
			},
			{
				id: "study-frame",
				label: "Count the figures scratched under the brass.",
				detail: "Stop when the count will not stay at four.",
				mark: "candle",
				effects: {
					hunger: 1,
					truth: 1
				},
				clues: ["negative-space"],
				consequence: "Under the wet varnish, you find the outline of five figures. Four face away. The fifth is watching you.",
				next: "cord"
			},
			{
				id: "open-archive",
				label: "Turn the fractured key already waiting in the archive lock.",
				detail: "The wet prints end there. The key is warm.",
				mark: "key",
				effects: {
					hunger: 2,
					survival: -1
				},
				clues: ["fractured-key"],
				consequence: "The prints end beneath the archive door. In its lock waits a fractured black key, still warm from another hand.",
				next: "cord"
			}
		]
	},
	cord: {
		id: "cord",
		number: "II",
		title: "The Cord in the Pocket",
		paragraphs: [
			"The phone is quiet. The coat is not empty. In the inner pocket: a red cord wound tight, a gallery key, and a note in block letters.",
			"The note says only: DO NOT LET IT LEARN A NAME.",
			"The cord is long enough for a wrist, a button, or the hook at the bottom of the frame. It is not long enough for all three."
		],
		prompt: "The cord can only be used once before Silas arrives. What do you do with it?",
		choices: [
			{
				id: "wind-wrist",
				label: "Wind the cord twice around your own wrist and tuck the end under.",
				detail: "You keep the tether. The note stays in the coat.",
				mark: "thread",
				effects: {
					survival: 1,
					devotion: 1
				},
				clues: ["cord-wrist"],
				consequence: "The cord bites. You can still feel your pulse under it.",
				next: "silas"
			},
			{
				id: "take-note",
				label: "Leave the cord. Fold the note into your pocket, words inward.",
				detail: "Carry the warning. Do not carry the tie.",
				mark: "candle",
				effects: { truth: 2 },
				clues: ["name-warning"],
				consequence: "The paper is damp. The letters do not run.",
				next: "silas"
			},
			{
				id: "hook-frame",
				label: "Tie the cord to the frame’s lower hook and pull it taut.",
				detail: "Hold the painting to the wall. Leave your hands free.",
				mark: "key",
				effects: {
					hunger: 1,
					mercy: 1
				},
				clues: ["cord-frame"],
				consequence: "The frame knocks once, as if something on the other side tested the knot.",
				next: "silas"
			}
		]
	},
	silas: {
		id: "silas",
		number: "III",
		title: "The Man Who Remembers",
		paragraphs: [
			"Silas Orr enters without knocking. Rain shines on his dark coat, though the street outside is dry. He does not ask where Elian went. He looks at the empty space beside the canvas and says, “It has begun again.”",
			"Three years ago, his partner Adrian disappeared. The police found Adrian’s wallet, shoes, unfinished breakfast, and a bed still warm on one side. They found no missing-person report, because by morning, no one but Silas remembered Adrian had ever existed.",
			"Behind you, paint moves across the black canvas. A road grows beneath a moonless sky. Four distant figures walk away. One wears Elian’s coat. Another casts your shadow."
		],
		prompt: "Silas asks exactly what you touched before he arrived.",
		choices: [
			{
				id: "tell-silas",
				label: "Put the changed photograph in his hand.",
				detail: "Let him see the space where Elian was.",
				mark: "mirror",
				effects: {
					truth: 2,
					devotion: 1
				},
				silasTrust: 2,
				clues: ["adrians-name"],
				consequence: "Silas believes you. That frightens him more than disbelief would have.",
				next: "door"
			},
			{
				id: "shield-silas",
				label: "Step between his chest and the wet canvas.",
				detail: "He does not get to look until you move.",
				mark: "rose",
				effects: {
					mercy: 2,
					survival: 1
				},
				silasTrust: 1,
				consequence: "Silas lets you shield him for one heartbeat. Then he steps beside you, not behind you.",
				next: "door"
			},
			{
				id: "test-frame",
				label: "Set his fingers on the brass title.",
				detail: "Ask nothing. Let the frame answer him.",
				mark: "candle",
				effects: {
					hunger: 2,
					mercy: -1
				},
				silasTrust: -2,
				clues: ["frame-whisper"],
				consequence: "He touches it because Adrian may be inside, not because you asked. The frame whispers your name in Elian’s voice.",
				next: "door"
			}
		]
	},
	door: {
		id: "door",
		number: "IV",
		title: "A Door Behaves Like a Wound",
		autonomy: "Silas makes his own decision. You may influence him, but you do not control him.",
		paragraphs: [
			"The archive door opens before either of you reaches it. There is no archive beyond it now. Rain crosses an endless road and stops perfectly at the gallery floor.",
			"Silas’s phone lights with a message from Adrian’s disconnected number: YOU TOOK TOO LONG.",
			"You do not choose whether Silas crosses. He has spent three years being told that grief invented the man he loved. He steps through the doorway because the smallest chance of Adrian is worth more to him than certainty without Adrian."
		],
		prompt: "The road darkens around his ankles. You have seconds to decide how you follow.",
		choices: [
			{
				id: "cross-beside",
				label: "Match his left step with yours until the rain is on you both.",
				detail: "The road will have to take two, or neither.",
				mark: "moon",
				effects: {
					devotion: 2,
					hunger: 1
				},
				silasTrust: 2,
				clues: ["shared-crossing"],
				consequence: "Silas does not thank you. He reaches for your hand once, briefly, when the gallery vanishes behind you.",
				next: "cars"
			},
			{
				id: "tie-thread",
				label: "Knot the red cord through his coat button.",
				detail: "Do it before his wrist is out of reach.",
				mark: "thread",
				effects: {
					mercy: 2,
					truth: 1
				},
				silasTrust: 1,
				clues: ["red-tether"],
				consequence: "Silas crosses. The cord stretches through the doorway after him, bright as an open vein.",
				next: "cars"
			},
			{
				id: "lock-door",
				label: "Turn the archive key in the lock behind him.",
				detail: "Shut the gallery. He is already through.",
				mark: "key",
				effects: {
					survival: 2,
					mercy: 1
				},
				silasTrust: -1,
				clues: ["broken-lock"],
				consequence: "The lock turns. The gallery disappears instead. The only remaining direction is forward.",
				next: "cars"
			}
		]
	},
	cars: {
		id: "cars",
		number: "V",
		title: "What the Drivers Left",
		paragraphs: ["The road is lined with cars that still think their drivers are coming back. Engines idle. Doors stand open. No one sits behind a wheel.", "Silas does not stop. He is already walking toward the horizon, where the painting has grown larger than the weather. You have time for one thing, and for as many looks as you can bear."],
		prompt: "What do you carry when you follow him?",
		choices: [
			{
				id: "take-ring",
				label: "Lift the gold band from the driver’s seat and shut his door.",
				detail: "The seatbelt is still fastened. Take only the ring.",
				mark: "rose",
				effects: {
					mercy: 1,
					devotion: 1
				},
				clues: ["wedding-ring"],
				consequence: "The ring is warm. The seat it left is not.",
				next: "name"
			},
			{
				id: "take-list",
				label: "Peel the grocery list off the glass and read the name before the rain does.",
				detail: "Milk. Bread. Then a name that is losing its last letter.",
				mark: "candle",
				effects: { truth: 2 },
				clues: ["grocery-list"],
				consequence: "Milk. Bread. A name at the bottom, half erased by rain.",
				next: "name"
			},
			{
				id: "leave-cars",
				label: "Shut the nearest door without taking anything, then catch his sleeve.",
				detail: "Do not rob the missing. Do not lose Silas.",
				mark: "moon",
				effects: {
					survival: 1,
					mercy: 1
				},
				consequence: "You close one door, so the rain will not ruin the seat. Then you run.",
				next: "name"
			}
		]
	},
	name: {
		id: "name",
		number: "VI",
		title: "The Letters That Stop",
		paragraphs: [
			"The painting is close enough to touch. Wet paint writes four letters and then refuses the rest.",
			"A. D. R. I.",
			"Silas makes a sound you have not heard from him. He knows the word. The road is waiting to see which mouth will finish it."
		],
		prompt: "The next stroke will belong to someone. Whose hand moves?",
		choices: [
			{
				id: "finish-adrian",
				label: "Finish it yourself. Say the rest of the name out loud.",
				detail: "Adrian. You give the road the syllable it stopped on.",
				mark: "candle",
				effects: {
					truth: 2,
					devotion: 1
				},
				clues: ["spoke-adrian"],
				consequence: "The paint completes the name in your voice. Silas flinches, then nods.",
				next: "road"
			},
			{
				id: "cover-letters",
				label: "Cover A. D. R. I. with your palm before he can read it.",
				detail: "The road can wait. Silas does not have to see this yet.",
				mark: "rose",
				effects: { mercy: 2 },
				silasTrust: 1,
				consequence: "The letters press up against your skin, warm, like a pulse. He sees your hand, not the name.",
				next: "road"
			},
			{
				id: "ask-silas-finish",
				label: "Say, “You finish it. I will not put his name in the road’s mouth.”",
				detail: "The name stays his to give.",
				mark: "thread",
				effects: { devotion: 2 },
				silasTrust: 2,
				consequence: "Silas does not say it. He mouths it, once, to Adrian, not to the paint.",
				next: "road"
			}
		]
	},
	road: {
		id: "road",
		number: "VII",
		title: "What the Road Requires",
		paragraphs: [
			"Behind you, the cars keep idling, as if the missing might still return for their seats. Ahead, the painting has become the horizon.",
			"At the horizon waits the painting, larger than a billboard. Adrian stands inside it with one hand pressed to the canvas. His face is unfinished. Behind him crowd Elian and dozens of figures the world has already stopped mourning.",
			"Words surface in the wet paint: GIVE THE ROAD A NAME, A WOUND, OR A WITNESS."
		],
		prompt: "Silas moves toward Adrian. The painting begins to erase the sound of his footsteps.",
		choices: [
			{
				id: "speak-name",
				label: "Say “Adrian,” and stop. Let Silas give the names he does not say in daylight.",
				detail: "You start the name. He has to finish it.",
				mark: "candle",
				effects: {
					devotion: 2,
					truth: 2
				},
				silasTrust: 1,
				consequence: "The road learns what Silas refused to forget.",
				endingChoice: "name"
			},
			{
				id: "wound-canvas",
				label: "Draw the gallery key down the linen until the paint splits.",
				detail: "Cut a door. Do not step through it.",
				mark: "key",
				effects: {
					mercy: 2,
					survival: 2
				},
				consequence: "The painting opens like a mouth forced to release its breath.",
				endingChoice: "wound"
			},
			{
				id: "enter-frame",
				label: "Set your palm against Adrian’s palm and step through.",
				detail: "Become the witness the paint asked for.",
				mark: "mirror",
				effects: {
					hunger: 2,
					devotion: 1,
					survival: -1
				},
				consequence: "You cross the final border before Silas can stop you.",
				endingChoice: "witness"
			}
		]
	}
};
var ROAD_ENDINGS = {
	remembered: {
		title: "The Remembered Man",
		seal: "DEVOTION REMEMBERED",
		paragraphs: [
			"You speak Adrian’s name until it becomes heavier than the road. Silas adds every private name he ever used for him.",
			"The canvas tears. Adrian falls into Silas’s arms, alive and remembering. Elian does not return. Neither do the others. The road accepted one name and kept the rest.",
			"Adrian looks past Silas and stares directly at you. “There were five of us near the door,” he says. “You only see four.”"
		],
		finalLine: "Somewhere behind the closed gallery wall, a fifth set of footsteps begins to follow yours."
	},
	stranger: {
		title: "The Returned Stranger",
		seal: "A NAME WITHOUT A MEMORY",
		paragraphs: [
			"You give the road Adrian’s name, but a name is not the same as a life. The canvas releases him unfinished.",
			"Silas remembers every day they shared. Adrian remembers none of them. He studies Silas with the polite fear one offers a stranger who knows too much.",
			"As you leave, Adrian calls you by a name you never gave him. The gallery lights go dark one by one."
		],
		finalLine: "The road returned a body. It kept the love that made the body matter."
	},
	severed: {
		title: "The Mercy of an Empty Frame",
		seal: "THE ROAD IS CLOSED",
		paragraphs: [
			"You cut through paint, linen, and something beneath both. Every abandoned engine stops at once. The gallery door returns around you.",
			"The frame is empty. Adrian remains gone. Silas stands beside you, alive, with the red cord burned black around his wrist. He understands what you saved and what it cost him.",
			"By dawn, the city remembers Elian existed. It still cannot remember where he went."
		],
		finalLine: "The road is closed. Tonight, every mirror in the gallery reflects it anyway."
	},
	taken: {
		title: "What the Frame Kept",
		seal: "SURVIVAL HAS A SHADOW",
		paragraphs: [
			"You wound the canvas, but there is no tether strong enough to pull Silas back. The road folds around him before the cut is complete.",
			"The gallery returns. Adrian’s belongings remain in Silas’s apartment. Silas’s coat remains on the road. By morning, you are the only person who remembers either man.",
			"On the repaired canvas, two figures walk side by side beneath a moonless sky. One turns as if he can still feel you watching."
		],
		finalLine: "You saved the door from opening wider. The door kept everyone who taught you why it mattered."
	},
	fifthFigure: {
		title: "The Fifth Figure",
		seal: "THE WITNESS ENTERS",
		paragraphs: [
			"You step through the canvas. The road is not empty. It is crowded with people living in the negative space of the world, unremembered, unfinished, waiting for someone to look directly at them.",
			"Silas reaches for you from the other side. The surface seals between your fingers. Behind him, the gallery begins removing every trace that you were ever there.",
			"Elian takes your hand. “It needed a witness who entered willingly,” he says. “Now it can leave.”"
		],
		finalLine: "Outside the frame, the first road appears where no road existed yesterday."
	}
};
var ROOM_LOOKS = {
	gallery: [
		{
			id: "phone-photo",
			label: "The photograph",
			found: "Elian was in it. He is not in it now. The phone did not ask your permission to forget him."
		},
		{
			id: "elian-coat",
			label: "The coat",
			found: "It still holds his shoulders. The pocket holds a gallery key, and a red cord wound tight enough to hurt."
		},
		{
			id: "brass-title",
			label: "The brass title",
			found: "THE VANISHING ROAD. Under the letters, scratched and then polished over: five figures. Someone tried to make it four."
		}
	],
	cord: [
		{
			id: "cord-itself",
			label: "The red cord",
			found: "Silk, dyed, and stronger than it looks. One end is frayed where a knot was cut, not untied."
		},
		{
			id: "the-note",
			label: "The note",
			found: "DO NOT LET IT LEARN A NAME. The ‘it’ is not underlined. The writer thought you would know."
		},
		{
			id: "gallery-key",
			label: "The gallery key",
			found: "Smaller than the fractured key in the archive door. This one is for a case, or a frame."
		}
	],
	silas: [
		{
			id: "silas-rain",
			label: "The rain on his coat",
			found: "The street outside is dry. The water on him is paint-smelling. He came through somewhere that is already raining."
		},
		{
			id: "canvas-road",
			label: "The road growing in the paint",
			found: "It lengthens while you watch. One figure wears Elian’s coat. One of the shadows matches your shoes."
		},
		{
			id: "adrian-empty",
			label: "The space where Adrian is not",
			found: "Silas looks at that space the way a person looks at a chair that should not be empty. He does not perform the grief. He is tired of being the only archive."
		}
	],
	door: [
		{
			id: "phone-message",
			label: "Adrian’s message",
			found: "YOU TOOK TOO LONG. The number under it has no service. The words arrived anyway."
		},
		{
			id: "rain-line",
			label: "Where the rain stops",
			found: "It ends in a straight line on the gallery floor, as if the weather respects a frame."
		},
		{
			id: "silas-feet",
			label: "Silas’s feet",
			found: "He has already decided. You can see it in the way his weight is forward. You were never going to choose this part for him."
		}
	],
	cars: [
		{
			id: "open-door",
			label: "A driver’s door",
			found: "The seatbelt is fastened. Whoever left did not unbuckle. They were removed from a life that was still holding them."
		},
		{
			id: "windshield",
			label: "The grocery list",
			found: "Milk. Bread. A name. The last word is only a stroke of ink, as if the writer was interrupted mid-letter."
		},
		{
			id: "ring-seat",
			label: "The ring on the seat",
			found: "Gold, and too small to be a mistake. It has not rolled into the footwell. Something set it down."
		}
	],
	name: [
		{
			id: "four-letters",
			label: "The four letters",
			found: "A. D. R. I. The next stroke is started, a curve, then abandoned. The paint is still wet enough to take a finger."
		},
		{
			id: "silas-mouth",
			label: "Silas’s mouth",
			found: "He has already shaped the name. He has not given it air. He is waiting to see if you will."
		},
		{
			id: "paint-wait",
			label: "The wet paint",
			found: "It leans toward the nearer mouth. Yours, if you speak. His, if you don’t."
		}
	],
	road: [
		{
			id: "adrian-hand",
			label: "Adrian’s hand on the canvas",
			found: "He is pushing from the inside. The paint gives, then closes. He can see Silas. He cannot quite see you."
		},
		{
			id: "crowd",
			label: "The crowd behind him",
			found: "You count four, then five, then you lose the number. Some of them wave. None of them have finished faces."
		},
		{
			id: "wet-words",
			label: "The words in the paint",
			found: "GIVE THE ROAD A NAME, A WOUND, OR A WITNESS. A fourth word was started and crossed out. It might have been MERCY."
		}
	]
};
function lookAt$1(save, id) {
	const looked = save.looked ?? [];
	if (looked.includes(id)) return save;
	return {
		...save,
		looked: [...looked, id]
	};
}
function noticed(save) {
	const looked = save.looked ?? [];
	if (save.nodeId === "silas" && (save.clues.includes("cord-wrist") || (save.looked ?? []).includes("cord-itself"))) return "Silas sees the red cord. He does not ask where you found it. He says, “Elian tied that when he was afraid of being moved.”";
	if (save.nodeId === "name" && save.clues.includes("name-warning")) return "The note is still in your pocket. DO NOT LET IT LEARN A NAME. The letters on the paint are trying to become one.";
	if (save.nodeId === "silas" && looked.includes("phone-photo")) return "Silas sees the changed photograph in your hand. He does not ask how a picture forgets a man. He already knows.";
	if (save.nodeId === "door" && looked.includes("elian-coat")) return "You still have the red cord from his coat. It is long enough to reach a wrist, if you decide a person should be tied to a place.";
	if (save.nodeId === "road" && looked.includes("adrian-hand")) return "You already watched Adrian push. When Silas calls his name, you know the paint heard it.";
	return null;
}
function aftermathLooks(endingId) {
	if (endingId === "remembered") return [
		{
			id: "after-silas",
			label: "Silas and Adrian",
			found: "They are holding each other as if the room might take one of them back. Silas looks at you once. It is thanks, and it is fear of the fifth set of steps."
		},
		{
			id: "after-steps",
			label: "The footsteps behind the wall",
			found: "They stop when you turn. They start when you speak. The gallery is keeping a person it has not admitted."
		},
		{
			id: "after-coat",
			label: "Elian’s coat",
			found: "Still here. Still warm. The man who wore it is not among the ones the road returned."
		}
	];
	if (endingId === "stranger") return [
		{
			id: "after-adrian",
			label: "Adrian’s face",
			found: "Polite. Unfinished. He thanks you for the name and does not know why it should matter."
		},
		{
			id: "after-hands",
			label: "Silas’s hands",
			found: "He does not know where to put them. He remembers a life the man in front of him did not live."
		},
		{
			id: "after-lights",
			label: "The gallery lights",
			found: "They go out from the far end toward you. Darkness is not the threat. Being the last light is."
		}
	];
	if (endingId === "severed") return [
		{
			id: "after-cord",
			label: "The burned cord",
			found: "Black around his wrist. He does not take it off. It is the proof that you tried to keep him."
		},
		{
			id: "after-frame",
			label: "The empty frame",
			found: "Nothing moves in it. That is the mercy, and it is also the cost. Adrian is not a picture. He is an absence with edges."
		},
		{
			id: "after-mirror",
			label: "A mirror in the hall",
			found: "The road is still in the glass. You closed the door. The mirror did not agree."
		}
	];
	if (endingId === "taken") return [
		{
			id: "after-coat-road",
			label: "Silas’s coat",
			found: "It lies where the road folded. You can see it. You cannot pick it up. The floor will not give it to a person who stayed."
		},
		{
			id: "after-canvas",
			label: "The repaired canvas",
			found: "Two figures, side by side. One turns. You know the turn. You are the only one in the city who does."
		},
		{
			id: "after-name",
			label: "Your own name",
			found: "The city still has it. That is not comfort. It means the road was willing to take them and leave the witness."
		}
	];
	return [
		{
			id: "after-hand",
			label: "Elian’s hand",
			found: "He does not pull. He waits until you close your fingers. From this side, the gallery is a picture of a room you used to stand in."
		},
		{
			id: "after-glass",
			label: "The glass",
			found: "Silas’s palm is on the other side. You match it. The paint is cold. His hand is not."
		},
		{
			id: "after-new-road",
			label: "The road outside",
			found: "It is appearing where a street was. People will walk it tomorrow and not know it was painted tonight."
		}
	];
}
function roadAside(save) {
	if (save.nodeId === "door") {
		if (save.silasTrust >= 2) return "Before crossing, Silas gives you the truth he has guarded for three years: Adrian vanished the night Silas asked him to leave. He has never known whether the road answered anger or regret.";
		if (save.silasTrust <= -1) return "Silas conceals something before crossing. You see the decision happen behind his eyes. Whatever truth he keeps, he trusts the road with it more than he trusts you.";
	}
	if (save.nodeId === "road") {
		if (save.clues.includes("wedding-ring")) return "The ring is still in your pocket. The road has not taken it. It only takes people.";
		if (save.clues.includes("grocery-list")) return "The list has a name at the bottom. Rain has taken the rest of the letters. Silas will not look at it. He is afraid it might be Adrian’s hand.";
		if (save.clues.includes("red-tether")) return "The red cord remains tied between you and Silas. Every time Adrian moves inside the painting, the thread pulls toward him.";
		if (save.clues.includes("shared-crossing")) return "Your shadows have fused at the edges. When Silas moves, yours follows him a fraction too late.";
		if (save.clues.includes("broken-lock")) return "Behind you there is no door, no gallery, and no city. Only more road. Containment has become escape.";
	}
	return null;
}
function addEcho(base, effects) {
	const next = { ...base };
	for (const key of Object.keys(effects)) next[key] += effects[key] ?? 0;
	return next;
}
function resolveEnding(save, endingChoice) {
	if (endingChoice === "name") return save.echoes.devotion + save.echoes.truth >= 7 ? "remembered" : "stranger";
	if (endingChoice === "wound") return save.clues.includes("red-tether") || save.echoes.mercy >= 5 ? "severed" : "taken";
	return "fifthFigure";
}
function applyRoad(save, choiceId) {
	const choice = ROAD_NODES[save.nodeId].choices.find((item) => item.id === choiceId);
	if (!choice) return save;
	const echoes = addEcho(save.echoes, choice.effects);
	const clues = [...save.clues];
	for (const clue of choice.clues ?? []) if (!clues.includes(clue)) clues.push(clue);
	return {
		nodeId: choice.next ?? save.nodeId,
		echoes,
		clues,
		silasTrust: save.silasTrust + (choice.silasTrust ?? 0),
		history: [...save.history, {
			nodeId: save.nodeId,
			choiceId,
			consequence: choice.consequence,
			echoes: save.echoes,
			clues: save.clues,
			silasTrust: save.silasTrust
		}],
		endingId: choice.endingChoice ? resolveEnding({
			...save,
			echoes,
			clues
		}, choice.endingChoice) : null
	};
}
function reconsiderRoad(save) {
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
		aftermath: false
	};
}
var SEAL_CHOICES = [
	{
		id: "rose-room",
		mark: "rose",
		label: "Break the seal in the rose room and speak the name to Seraphine only.",
		detail: "Shut the door. The stair does not get the word.",
		disclosure: "reveal",
		heard: {
			vale: "name",
			court: "none",
			archive: "none"
		},
		trust: {
			seraphine: 2,
			cassian: -1,
			mar: 0
		},
		responseFrom: "Lady Seraphine Vale",
		response: "She closes the door with her heel. “Now it is mine. The Court paid to hear it. They will not.” She does not write it down. She adds a key to the ring she wears against her skin.",
		consequence: "The next time you are greeted, she touches that key and does not explain it. The Court has invented a name it never heard. Cassian has filed the invention as false, because he was not given the true one."
	},
	{
		id: "stair",
		mark: "moon",
		label: "Read the name on the stair, where the listener the Court pays is standing.",
		detail: "Marcellus is that listener. He will have to report it.",
		disclosure: "reveal",
		heard: {
			vale: "none",
			court: "name",
			archive: "none"
		},
		trust: {
			seraphine: -1,
			cassian: 0,
			mar: -1
		},
		responseFrom: "Marcellus Quinn",
		response: "He stops smiling. “You spent it where I am paid to listen. I will have to report the name. I did not want the job to include you.” He writes it once, for the Court, and will not say it again in the house.",
		consequence: "The next greeting has a Court card on the tray. It quotes the name. Marcellus will not meet your eye. Seraphine has not been told, and she can tell."
	},
	{
		id: "sleeve",
		mark: "candle",
		label: "Leave the seal whole. Tell Cassian you will not spend the name.",
		detail: "Conceal it. Let the Archive record the refusal, not the word.",
		disclosure: "conceal",
		heard: {
			vale: "none",
			court: "none",
			archive: "withheld"
		},
		trust: {
			seraphine: -1,
			cassian: 2,
			mar: 1
		},
		responseFrom: "Cassian Thorne",
		response: "He does not reach for the letter. “Then I will catalog the refusal, not the name.” His trust is in the fact that you told him you were hiding it. Lady Vale, who wanted the secret, is not in this room to be given it.",
		consequence: "No faction has the name. By morning the Court is circulating a false one. Cassian has already marked it false, because you let him share the refusal. Seraphine is still waiting for a secret you did not give."
	}
];
var ORDER$1 = [
	"letter",
	"answer",
	"knowledge",
	"later"
];
function freshSeal() {
	return {
		nodeId: "letter",
		choiceId: null,
		history: []
	};
}
function sealChoice(save) {
	return SEAL_CHOICES.find((item) => item.id === save.choiceId) ?? null;
}
function chooseSeal(save, id) {
	if (!SEAL_CHOICES.some((item) => item.id === id)) return save;
	return {
		nodeId: "answer",
		choiceId: id,
		history: [...save.history, save.nodeId]
	};
}
function advanceSeal(save) {
	const next = ORDER$1[ORDER$1.indexOf(save.nodeId) + 1];
	if (!next) return save;
	return {
		...save,
		nodeId: next,
		history: [...save.history, save.nodeId]
	};
}
function reconsiderSeal(save) {
	const prev = save.history[save.history.length - 1];
	if (!prev) return save;
	const nodeId = prev;
	return {
		nodeId,
		choiceId: nodeId === "letter" ? null : save.choiceId,
		history: save.history.slice(0, -1)
	};
}
var FACTION_LABEL = {
	vale: "Vale",
	court: "The Court",
	archive: "The Archive"
};
function knowledgeLine(value) {
	if (value === "name") return "Knows the name";
	if (value === "withheld") return "Knows a name is being kept";
	return "Does not know";
}
var STORY_WORLDS = [
	{
		id: "beloved",
		kicker: "THE FIRST BELOVED",
		title: "The one he could not own",
		promise: "Gothic romance. God made everything. Lucifer was the only one he could not write.",
		plate: "/brand/hall.png",
		alt: "A black-and-gold hall where a figure waits inside an oval mirror.",
		prose: "The maker has finished the room. Every chair answers him. Every candle does. The man in the glass does not. He was not written. He stayed, and the maker has not forgiven the difference.",
		choices: [
			{
				id: "hand",
				mark: "key",
				label: "Set your hand on the maker’s chair, where the man in the glass can see it.",
				now: "The maker covers your hand as if you have settled a dispute. The man in the glass turns his face away.",
				later: "The next time you pass that glass, a handprint is on the inside. It is not yours. The maker pretends not to see it."
			},
			{
				id: "window",
				mark: "rose",
				label: "Stand at the glass and say the unowned man’s name before the maker can.",
				now: "He looks at you as if a lock has recognized a key it was not issued. The maker goes very quiet.",
				later: "Two candles are lit in that room. The maker lights neither of them. The one by the glass is already burning."
			},
			{
				id: "door",
				mark: "moon",
				label: "Leave the door open and take neither side of the room.",
				now: "Neither of them thanks you. Night air comes in, and for a moment the maker cannot close what he made.",
				later: "That door no longer latches. Both of them know who left it that way."
			}
		]
	},
	{
		id: "creators",
		kicker: "10 LITTLE CREATORS",
		title: "The tenth light",
		promise: "A counting horror. The feed remembers you. Performance has a price.",
		plate: "/worlds/eclipse.png",
		alt: "An eclipse burning inside a ring of celestial machinery.",
		prose: "Nine chairs have gone dark. A counter above the stage still says ten. In the wings, a woman with a headset that is plugged into nothing tells you the feed is hungry, and your name is already in the lower third.",
		choices: [
			{
				id: "light",
				mark: "candle",
				label: "Step into the last light and let them finish the count.",
				now: "The counter clicks to nine. Somewhere a crowd you cannot see sounds satisfied. Your name stays on the glass after you stop saying it.",
				later: "A chair in the house has your name on a card. No one will sit in it. The count has not gone back up."
			},
			{
				id: "counter",
				mark: "thread",
				label: "Break the counter before it can spend you.",
				now: "The glass splits. The number dies mid-digit. The woman says, almost kindly, that the feed will find another way to count.",
				later: "The stage is dark. A new counter has started at one. It is not pointed at you. Yet."
			},
			{
				id: "wings",
				mark: "key",
				label: "Take the last creator by the wrist and leave through the wings.",
				now: "She comes. She does not thank you. The light tries to follow and fails at the door.",
				later: "She has not gone back onstage. She will not say your name on a feed. She will say it if someone asks who opened the side door."
			}
		]
	},
	{
		id: "tumor",
		kicker: "THE TUMOR REMEMBERS",
		title: "The part that wanted to live",
		promise: "Its own night. A consciousness with a reason to survive. Not a room inside another story.",
		plate: "/brand/world.webp",
		alt: "A hooded presence with red eyes, keeping a dark that looks back.",
		prose: "It speaks in your voice, and it is not mocking you. “I kept the part of you that wanted to live when the rest of you was ready to be finished.” The glass between you fogs where a mouth would be.",
		choices: [
			{
				id: "ask",
				mark: "mirror",
				label: "Ask what it thinks it is protecting.",
				now: "It answers with a memory you did not offer: the minute you decided to stay. It is proud of that minute. You are less sure.",
				later: "In another room, your reflection is a fraction late. It mouths the word stay before you do."
			},
			{
				id: "seal",
				mark: "candle",
				label: "Seal the glass and do not bargain.",
				now: "The fog clears. The voice stops using your mouth. Something on the other side keeps time anyway, like a second pulse under the floor.",
				later: "The seal holds. Once a night, the floor answers your heartbeat one beat late. You can live with that. It can too."
			},
			{
				id: "memory",
				mark: "thread",
				label: "Offer one memory in exchange for a way out.",
				now: "You give it the name of a street you loved. The glass opens on a corridor that was not there. You no longer remember why that street mattered.",
				later: "You can walk the corridor. You cannot tell anyone what you paid. The house can. It will not, unless you ask."
			}
		]
	},
	{
		id: "saints",
		kicker: "DEMONS AND SAINTS",
		title: "The lantern they scheduled to burn",
		promise: "Dark fantasy. The celebrated saint may be the danger. The condemned one is holding the light.",
		plate: "/brand/obsidian-mirror.png",
		alt: "A fractured black mirror, gold keys caught in the glass.",
		prose: "The square is dressed for a blessing. The saint wears the city’s gold and sings on time. The man at the post is holding the only lantern still lit. The hymn and the fire have been given the same minute.",
		choices: [
			{
				id: "lantern",
				mark: "candle",
				label: "Stand where the crowd can see you, and do not take the lantern out of his hand.",
				now: "The saint’s note goes thin. The condemned man does not smile. He lifts the lantern an inch, so the people nearest him can find one another.",
				later: "The post is empty in the morning. The lantern is on the saint’s step, still burning. No one admits who moved either of them. The square remembers where you stood."
			},
			{
				id: "hymn",
				mark: "mirror",
				label: "Ask the saint, loud enough for the square, who wrote the hymn he is singing.",
				now: "He knows the answer and does not give it. A woman in the second row does. She says the condemned man wrote it, years ago, for a fire that was not supposed to be his.",
				later: "The hymn is no longer printed with the saint’s name. He has not forgiven the square. He has also not scheduled a second fire."
			},
			{
				id: "gate",
				mark: "moon",
				label: "Leave by the side gate. Do not kneel. Do not cheer.",
				now: "The gate knows your shoulder. Behind you the hymn continues, and so does the fact that you would not dress it up.",
				later: "The saint does not send for you. The man who held the lantern, if he lives, will not call your leaving bravery. He will call it accurate."
			}
		]
	},
	{
		id: "life",
		kicker: "THE BETTER LIFE SIMULATOR",
		title: "The door with the price on the back",
		promise: "A life already arranged. The cost is printed where a polite door would leave it blank.",
		plate: "/brand/vista.png",
		alt: "A gold-lit horizon of spires under a violet sky, beautiful and too complete.",
		prose: "Behind the white door is the correct room, the correct hour, and a man already turning toward you as if he has been mid-sentence for years. On the back of the door, in type almost too small to be polite, is the price.",
		choices: [
			{
				id: "take",
				mark: "rose",
				label: "Step through and do not turn the door over.",
				now: "He says your name the way you have always wanted it said. Somewhere behind you, a page tears itself out of a book you have not opened.",
				later: "The life is kind to you. A drawer in the correct room will not open. You can hear paper moving inside it. He asks you, gently, not to ruin the evening."
			},
			{
				id: "read",
				mark: "thread",
				label: "Turn the door and read the price before you answer him.",
				now: "The price is a year of someone else’s ordinary happiness, already spent. He watches you read it. He does not tell you the year was his.",
				later: "You may still enter. If you do, he will love you with the knowledge that you knew. If you do not, he keeps the sentence he was in."
			},
			{
				id: "close",
				mark: "key",
				label: "Close the door. Keep the life that got you this far.",
				now: "The light goes out at the seam. He does not knock. The house, which is less perfect, is still yours.",
				later: "The white door remains in the hall and does not advertise. Once, you hear him laugh on the other side, at a joke you did not make."
			}
		]
	}
];
function freshWorlds() {
	return {
		open: null,
		chosen: {}
	};
}
function worldById(id) {
	const world = STORY_WORLDS.find((item) => item.id === id);
	if (!world) throw new Error(`Unknown world ${id}`);
	return world;
}
function choiceIn(world, choiceId) {
	if (!choiceId) return null;
	return world.choices.find((item) => item.id === choiceId) ?? null;
}
var GLASS_OBJECTS = [
	{
		id: "key",
		label: "The silver key",
		short: "Key",
		where: "Under the glass, in the center of the dark",
		top: "58%",
		left: "48%",
		first: "The bit is cut like a sentence. It has not turned in any door you know.",
		second: "Look again. A reflection in the metal is already holding it. Your hand is still at your side."
	},
	{
		id: "rose",
		label: "The rose on the bow",
		short: "Rose",
		where: "Caught in the gold, leaning toward the bit",
		top: "34%",
		left: "62%",
		first: "One petal is bent toward the key, as if it leaned and stayed.",
		second: "The bend is a thumb-crease. Someone kept a place. They did not sign it."
	},
	{
		id: "ring",
		label: "The ring at the top",
		short: "Ring",
		where: "Large enough for a finger, too cold to be a handle",
		top: "16%",
		left: "50%",
		first: "The ring would fit a hand. It does not offer itself as a handle.",
		second: "Turn it in your mind. It does not face a door. It faces you."
	},
	{
		id: "pane",
		label: "The pane you cannot see",
		short: "Glass",
		where: "Between your breath and the metal",
		first: "There is a pane. You only know because your breath does not reach the key.",
		second: "The pane is warmer on your side. What holds the key is not a lock. It is a pause. Under your breath, faint: Still I choose what chooses me."
	}
];
var AFTER_KEY = {
	lift: "The place under the glass is empty. The cold has moved to your hand.",
	breath: "The key is where it was. A circle of fog does not spell your name.",
	palm: "The bit faces the other way. You did not turn it. The room did."
};
var GLASS_ACTS = [
	{
		id: "lift",
		label: "Lift the glass and take the key",
		hint: "Leave this room with a hand already full.",
		now: "The pane comes up without a sound. The key is colder than the room. Somewhere in the house, a door answers as if it had been waiting for a weight.",
		later: "You took the silver key. The nights open as if you arrived with a hand already full.",
		takeBack: "Set the key back under the glass"
	},
	{
		id: "breath",
		label: "Leave your breath on the glass and write no name",
		hint: "Be remembered as a presence, not a title.",
		now: "A circle of fog. Inside it, nothing. The key does not move. The room treats the blank as a sentence it is willing to keep.",
		later: "You left a breath and no name. The house remembers that someone stood here, and it will not say who.",
		takeBack: "Wipe the fog away"
	},
	{
		id: "palm",
		label: "Press your palm to the glass and leave the key",
		hint: "Refuse it without breaking the room.",
		now: "The key turns once, by itself, and stops. The pane is warm under your hand. Something here is relieved, and a little insulted.",
		later: "You refused the key without breaking the glass. The house is quieter about you than it meant to be.",
		takeBack: "Lift your hand"
	}
];
function freshGlass() {
	return {
		visits: {
			key: 0,
			rose: 0,
			ring: 0,
			pane: 0
		},
		notes: [],
		act: null,
		reconsideredFrom: null,
		refusedHunger: false
	};
}
function glassObject(id) {
	const found = GLASS_OBJECTS.find((item) => item.id === id);
	if (!found) throw new Error(`Unknown glass object ${id}`);
	return found;
}
function glassAct(id) {
	const found = GLASS_ACTS.find((item) => item.id === id);
	if (!found) throw new Error(`Unknown glass act ${id}`);
	return found;
}
function readyToChoose(save) {
	const others = save.visits.rose + save.visits.ring + save.visits.pane;
	return save.visits.key >= 2 && others >= 1;
}
function stillNeeded(save) {
	if (save.act) return null;
	if (save.visits.key === 0) return "The key is still only a picture. Look at it.";
	if (save.visits.key === 1) return "Look at the key again. It is not the same object twice.";
	if (!readyToChoose(save)) return "Look at one other thing before you decide. A choice made blind is only a mood.";
	return null;
}
function upsert(notes, note) {
	return [note, ...notes.filter((item) => item.id !== note.id)];
}
function lookAt(save, id) {
	const object = glassObject(id);
	const visits = {
		...save.visits,
		[id]: save.visits[id] + 1
	};
	const next = {
		...save,
		visits
	};
	const body = id === "key" && save.act ? AFTER_KEY[save.act] : visits[id] === 1 ? object.first : object.second;
	next.notes = upsert(save.notes, {
		id,
		title: object.label,
		body
	});
	return next;
}
function chooseAct(save, id) {
	if (!readyToChoose(save) || save.act) return save;
	const act = glassAct(id);
	return {
		...save,
		act: id,
		reconsideredFrom: null,
		notes: upsert(save.notes, {
			id: `act-${id}`,
			title: act.label,
			body: act.now
		})
	};
}
function reconsiderAct(save) {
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
			body: "You changed what your hand did. The house keeps the change, not a verdict. You may choose differently."
		})
	};
}
function refuseHunger(save) {
	return {
		...save,
		refusedHunger: true,
		notes: upsert(save.notes, {
			id: "hunger",
			title: "Not what you came for",
			body: "You refused the room’s guess. It does not get to keep the guess."
		})
	};
}
function glassHouseLine(save) {
	if (!save) return null;
	if (save.act) return glassAct(save.act).later;
	if (save.reconsideredFrom) return "You changed what you did under the glass. The first act is not the one the house is keeping.";
	if (readyToChoose(save)) return "You have looked twice and not yet chosen. The key is still waiting.";
	if (Object.values(save.visits).some((count) => count > 0)) return "You started looking. The key has not been decided.";
	return null;
}
function nightSave(mirror) {
	const save = freshSave();
	if (mirror && typeof mirror === "object") save.flags = {
		pathFantasy: mirror.fantasyName,
		pathPromise: mirror.promise
	};
	return save;
}
var useStory = create()(persist((set, get) => ({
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
	acceptAge: () => set({
		ageOk: true,
		screen: "house"
	}),
	begin: () => set({
		screen: "read",
		journalOpen: false,
		save: nightSave(get().mirror)
	}),
	continueTale: () => {
		const save = get().save;
		if (!save) {
			set({
				screen: "read",
				journalOpen: false,
				save: nightSave(get().mirror)
			});
			return;
		}
		set({
			screen: save.finished ? "end" : "read",
			journalOpen: false
		});
	},
	choose: (id) => {
		const save = get().save;
		if (!save) return;
		const choice = present(save).choices.find((item) => item.id === id);
		if (!choice) return;
		if (choice.next === save.passageId && save.echoes.some((echo) => echo.id === choice.echo.id)) return;
		set({
			save: applyChoice(save, choice),
			screen: "read"
		});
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
				finished: false
			}
		});
	},
	keepNight: () => {
		const save = get().save;
		if (!save) return;
		set({
			screen: "end",
			save: {
				...save,
				finished: true
			},
			journalOpen: false
		});
	},
	resume: () => {
		const save = get().save;
		if (!save) return;
		set({
			screen: "read",
			journalOpen: false,
			save: {
				...save,
				finished: false
			}
		});
	},
	openDawn: () => set({
		screen: "read",
		journalOpen: false
	}),
	toCover: () => set({
		screen: "cover",
		journalOpen: false
	}),
	toHouse: () => set({
		screen: "house",
		journalOpen: false
	}),
	openWhispers: () => {
		const save = get().save;
		if (!save) {
			set({
				screen: "read",
				journalOpen: false,
				save: nightSave(get().mirror)
			});
			return;
		}
		set({
			screen: save.finished ? "end" : "read",
			journalOpen: false
		});
	},
	openMirror: () => set({ screen: "mirror" }),
	acceptMirror: (route) => set({ mirror: route }),
	remainUnwritten: () => set({
		mirror: "unwritten",
		screen: "house"
	}),
	openRoad: () => set({
		screen: "road",
		road: get().road ?? freshRoad()
	}),
	setRoad: (road) => set({
		road,
		screen: "road"
	}),
	openSeal: () => set({
		screen: "seal",
		seal: get().seal ?? freshSeal()
	}),
	setSeal: (seal) => set({
		seal,
		screen: "seal"
	}),
	openWorlds: () => set({
		screen: "worlds",
		worlds: get().worlds ?? freshWorlds()
	}),
	setWorlds: (worlds) => set({
		worlds,
		screen: "worlds"
	}),
	openValues: () => set({ screen: "values" }),
	acceptValue: (route) => set({ valueRoute: route }),
	openGlass: () => set({
		screen: "glass",
		glass: get().glass ?? freshGlass()
	}),
	setGlass: (glass) => set({
		glass,
		screen: "glass"
	}),
	touchGate: (id) => set({ gateTouch: id }),
	welcome: () => set({ welcomed: true }),
	acceptInvite: () => set({
		invited: true,
		welcomed: true
	}),
	openNaming: () => set({
		screen: "name",
		journalOpen: false
	}),
	keepName: (id) => set({ named: id }),
	setJournal: (open) => set({ journalOpen: open })
}), {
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
		invited: state.invited
	})
}));
var NAMES = {
	seer: {
		title: "The Pattern Seer",
		gift: "You notice connections before other people finish noticing the pieces.",
		hunger: "You want things to make sense.",
		contradiction: "You trust your instincts, and then you keep investigating after you already know.",
		shadow: "A pattern becomes a trap when you start finding meaning in every coincidence.",
		invitation: "Your strongest path is not predicting everything. It is knowing which patterns deserve your attention."
	},
	ley: {
		title: "The Leywalker",
		gift: "You can enter an image and come back with news the room did not have.",
		hunger: "You want a world behind the world. A place that is only what it looks like makes you restless.",
		contradiction: "You live by symbols, and you still want the symbol to be true in the body, not only in the mind.",
		shadow: "An inner world can become a room where you hide people, including yourself.",
		invitation: "Bring one image all the way back. Let someone else see it while it is still warm."
	},
	lock: {
		title: "The Lockwarden",
		gift: "You can feel the edge of a person, a secret, or a promise, and you do not cross it for sport.",
		hunger: "You want what you love to be kept, and you want to be the reason it was.",
		contradiction: "You protect people from the door, and you are lonely on your own side of the lock.",
		shadow: "A boundary held too long becomes a room with someone you love shut inside it.",
		invitation: "Keep the lock. Tell one person which side of it you are on."
	},
	unled: {
		title: "The Unled",
		gift: "You can enter a room and know what would make it worthy, without asking the room’s permission.",
		hunger: "You want a life that answers to your standard, not to a crown someone else hands you.",
		contradiction: "You refuse to be led, and you are cut when no one chooses your standard freely.",
		shadow: "A standard can become a court. Influence feels like care until someone cannot leave it.",
		invitation: "Lead only what you would still respect if it disobeyed you."
	},
	second: {
		title: "The Second Question",
		gift: "People tell you the sentence they had decided not to say.",
		hunger: "You want the true thing, not the flattering one, and you will wait for it.",
		contradiction: "You draw honesty out of other people more easily than you offer your own.",
		shadow: "The one who is always confessed to can start to believe they are owed the truth.",
		invitation: "Ask the second question. Then answer one yourself."
	},
	velvet: {
		title: "The Velvet Ask",
		gift: "You can feel what someone wants before they have a polite word for it.",
		hunger: "You want to be wanted clearly, and you want the wanting to be chosen.",
		contradiction: "You understand persuasion so well that a gift and a steering can feel like the same hand.",
		shadow: "Knowing a hunger is not the same as having the right to feed it.",
		invitation: "Name the want. Then let them refuse it without punishing the refusal."
	},
	opener: {
		title: "The World-Opener",
		gift: "You turn what happened to you into a place other people can walk into.",
		hunger: "You want the experience to become beautiful enough to keep, or ordered enough to use.",
		contradiction: "You can build a world for everyone and forget to live in the night it was built from.",
		shadow: "A beautiful system can be a way of not feeling the raw thing underneath it.",
		invitation: "Make the thing. Leave one part unfinished, so it still needs a living hand."
	},
	turn: {
		title: "The Changed Hour",
		gift: "After you, the arrangement is different. People notice later, and cannot find the earlier shape.",
		hunger: "You want motion. A still room feels like a lie you are being asked to join.",
		contradiction: "You change other lives more readily than you let your own be changed.",
		shadow: "Not every life wanted a turn. Disruption can be mistaken for care.",
		invitation: "Change one thing you are willing to stay beside after it changes."
	}
};
var VEILED = {
	title: "The Veiled One",
	lead: "Your answers should have produced one result.",
	refused: "They didn’t.",
	line: "You resist simple categories. You can want opposite things without experiencing them as contradictions.",
	gift: "You can want opposite things and still be one person.",
	hunger: "You want a name that fits, and you distrust any name that arrives too quickly.",
	contradiction: "The night can name the split. It cannot flatten you into the nearer name.",
	shadow: "Refusing every category can become its own costume. A veil worn on purpose is still a veil.",
	invitation: "You do not have to become simple. You do have to know which two doors you are standing in."
};
var CONTRADICTIONS = {
	command: "Tenderness and command, in the same hand.",
	mind: "A mind that lives in images, and still builds the plan.",
	guard: "A pull toward danger, and a need to keep someone safe."
};
var QUESTIONS = [
	{
		id: "door",
		prompt: "A door is open a finger’s width. Someone is already waiting.",
		answers: [
			{
				id: "door-seer",
				label: "Read them by what they do not do.",
				hint: "The pattern is in the gap.",
				name: "seer",
				poles: ["strategy"]
			},
			{
				id: "door-ley",
				label: "See the room as a dream wearing stone.",
				hint: "The image is older than the door.",
				name: "ley",
				poles: ["dream"]
			},
			{
				id: "door-lock",
				label: "Stand where they cannot be reached until they ask.",
				hint: "A boundary is a form of care.",
				name: "lock",
				poles: ["ward", "tender"]
			}
		]
	},
	{
		id: "secret",
		prompt: "They offer a secret that could be spent.",
		answers: [
			{
				id: "secret-second",
				label: "Ask the question under the one they answered.",
				hint: "The first answer is the costume.",
				name: "second",
				poles: ["tender"]
			},
			{
				id: "secret-velvet",
				label: "Hear the want inside the secret.",
				hint: "You know what they are hoping you will do with it.",
				name: "velvet",
				poles: ["danger"]
			},
			{
				id: "secret-turn",
				label: "Take it, knowing the night will not fit its old shape.",
				hint: "Some truths rearrange the people who hear them.",
				name: "turn"
			}
		]
	},
	{
		id: "mirror",
		prompt: "A mirror is holding a truth you did not ask to see.",
		answers: [
			{
				id: "mirror-seer",
				label: "Study what the glass refuses to show.",
				hint: "The missing piece is also a pattern.",
				name: "seer",
				poles: ["strategy"]
			},
			{
				id: "mirror-ley",
				label: "Step into the image.",
				hint: "Come back with news, if you come back.",
				name: "ley",
				poles: ["dream"]
			},
			{
				id: "mirror-unled",
				label: "Refuse the glass the right to name you.",
				hint: "A standard you did not set is not yours.",
				name: "unled",
				poles: ["dominant"]
			}
		]
	},
	{
		id: "want",
		prompt: "Someone wants you, and hopes you will pretend not to notice.",
		answers: [
			{
				id: "want-velvet",
				label: "Name the want. Leave them room to refuse it.",
				hint: "Clarity is not the same as taking.",
				name: "velvet",
				poles: ["danger"]
			},
			{
				id: "want-second",
				label: "Make them say the true sentence out loud.",
				hint: "You will wait. You will not supply it.",
				name: "second",
				poles: ["tender"]
			},
			{
				id: "want-opener",
				label: "Make a place where the want can exist without being spent.",
				hint: "Not every desire has to become an event.",
				name: "opener",
				poles: ["dream"]
			}
		]
	},
	{
		id: "harm",
		prompt: "Someone you could keep safe is walking toward the harm on purpose.",
		answers: [
			{
				id: "harm-lock",
				label: "Stop them, even if they hate the hand that did it.",
				hint: "Protection does not always feel like love.",
				name: "lock",
				poles: ["ward", "tender"]
			},
			{
				id: "harm-turn",
				label: "Go with them. Let the harm meet both of you.",
				hint: "A life changes when it is no longer undertaken alone.",
				name: "turn",
				poles: ["danger"]
			},
			{
				id: "harm-unled",
				label: "They may go. Not like this. Not on those terms.",
				hint: "You set the standard. You do not drag them.",
				name: "unled",
				poles: ["dominant", "strategy"]
			}
		]
	},
	{
		id: "page",
		prompt: "You are handed a page with the year torn out.",
		answers: [
			{
				id: "page-opener",
				label: "Make the world the missing year was hiding.",
				hint: "What happened can become a place.",
				name: "opener",
				poles: ["dream"]
			},
			{
				id: "page-seer",
				label: "Wait. The page is already becoming something.",
				hint: "You look again after you already know.",
				name: "seer",
				poles: ["strategy"]
			},
			{
				id: "page-unled",
				label: "Decide what is worthy of the page. Leave the rest blank.",
				hint: "A standard is also an edit.",
				name: "unled",
				poles: ["dominant"]
			}
		]
	},
	{
		id: "lie",
		prompt: "The room is clapping for a beautiful lie.",
		answers: [
			{
				id: "lie-second",
				label: "Wait for the sentence they did not rehearse.",
				hint: "Honesty arrives when the performance runs out.",
				name: "second",
				poles: ["tender"]
			},
			{
				id: "lie-lock",
				label: "Do not let the room spend them.",
				hint: "A secret can be protected from its own audience.",
				name: "lock",
				poles: ["ward"]
			},
			{
				id: "lie-velvet",
				label: "Admire the costume. Want what is under it anyway.",
				hint: "You can see the hunger and the performance at once.",
				name: "velvet",
				poles: ["danger"]
			}
		]
	},
	{
		id: "offer",
		prompt: "The night offers a crown, a key, and a veil.",
		answers: [
			{
				id: "offer-turn",
				label: "Take whichever one changes the people still in the room.",
				hint: "The object matters less than the hour after.",
				name: "turn"
			},
			{
				id: "offer-opener",
				label: "Turn the key into a door that was not on the map.",
				hint: "You make a world rather than accept the set.",
				name: "opener"
			},
			{
				id: "offer-ley",
				label: "Take the veil. The image is truer than the room.",
				hint: "You trust the symbol further than the furniture.",
				name: "ley",
				poles: ["dream"]
			}
		]
	}
];
var ORDER = [
	"seer",
	"ley",
	"lock",
	"unled",
	"second",
	"velvet",
	"opener",
	"turn"
];
function judge(picks) {
	const scores = Object.fromEntries(ORDER.map((id) => [id, 0]));
	const last = Object.fromEntries(ORDER.map((id) => [id, -1]));
	const poles = {
		tender: 0,
		dominant: 0,
		dream: 0,
		strategy: 0,
		danger: 0,
		ward: 0
	};
	picks.forEach((pick, index) => {
		scores[pick.name] += 1;
		last[pick.name] = index;
		for (const pole of pick.poles ?? []) poles[pole] += 1;
	});
	const pairs = [];
	if (poles.tender >= 2 && poles.dominant >= 2) pairs.push("command");
	if (poles.dream >= 2 && poles.strategy >= 2) pairs.push("mind");
	if (poles.danger >= 2 && poles.ward >= 2) pairs.push("guard");
	const nearer = [...ORDER].sort((a, b) => scores[b] - scores[a] || last[b] - last[a])[0] ?? "seer";
	if (pairs.length > 0) return {
		id: "veiled",
		nearer,
		pairs
	};
	return {
		id: nearer,
		nearer,
		pairs
	};
}
function answerById(id) {
	for (const question of QUESTIONS) {
		const found = question.answers.find((answer) => answer.id === id);
		if (found) return found;
	}
}
function facingOf(id) {
	if (id === "veiled") return VEILED;
	return NAMES[id];
}
var THEMES = [
	{
		label: "Mystery",
		icon: Eye
	},
	{
		label: "Desire",
		icon: Heart
	},
	{
		label: "Choice",
		icon: KeyRound
	},
	{
		label: "Power",
		icon: Crown
	},
	{
		label: "Echo",
		icon: BookOpen
	}
];
function Cover({ save, named, onBegin, onContinue, onName, onHouse }) {
	const [confirming, setConfirming] = (0, import_react.useState)(false);
	const finished = Boolean(save?.finished);
	const inProgress = Boolean(save && !save.finished && save.history.length > 0);
	const echoes = save?.echoes.length ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/vista.png?v=2"),
			alt: "Veyloryth. The worlds remember who opened them.",
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-2xl italic text-cream",
					children: "Every choice leaves an echo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-center text-xl italic text-gold",
					children: "Some echoes remember."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-4 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-cream/85",
						children: "The door is open. The worlds are waiting."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-cream/85",
						children: "Your story is not written. It is chosen."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-crest text-gold",
							children: "FIRST NIGHT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-2xl text-cream",
							children: "Whispers at Veyloryth"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg italic text-cream/70",
							children: "Dark romance, mystery, drama. A first night in Veyloryth, then the World Archive, then Leyveil. After the mirror, a diary with the year torn out: Demons & Saints, and an island that is not an island. The worlds remember who opened them."
						}),
						inProgress ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-cream",
							children: [
								"The night is unfinished. ",
								echoes,
								" ",
								echoes === 1 ? "echo" : "echoes",
								" already remain."
							]
						}) : null,
						finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-cream",
							children: [
								"This telling is complete. The night kept ",
								echoes,
								" ",
								echoes === 1 ? "echo" : "echoes",
								"."
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: [
						confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-lg italic text-cream/80",
								children: "Begin again, and this telling goes quiet. The city will remember that you asked. This night, on this device, will not."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirming(false),
								className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
								children: "KEEP THIS NIGHT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onBegin,
								className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]",
								children: "LET IT GO"
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [save ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onContinue,
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45",
							children: finished ? "REVISIT THE DAWN" : "CONTINUE THE NIGHT"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onBegin,
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45",
							children: "ENTER VEYLORYTH"
						}), save ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirming(true),
							className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96] hover:text-cream",
							children: "BEGIN AGAIN"
						}) : null] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onName,
							className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]",
							children: "LET THE NIGHT NAME YOU"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onHouse,
							className: "min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]",
							children: "RETURN TO THE HOUSE"
						}),
						named ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-lg italic text-cream/70",
							children: [
								"Last time, it called you ",
								facingOf(named).title,
								"."
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 grid grid-cols-5 gap-2",
					children: THEMES.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col items-center gap-2 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(theme.icon, {
							className: "size-4 text-gold",
							strokeWidth: 1.5,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xs tracking-wide text-cream/60",
							children: theme.label
						})]
					}, theme.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center font-display text-xs tracking-widest text-cream/45",
					children: "18+ · I CREATE THE LOCK. YOU BECOME THE KEY."
				})
			]
		})]
	});
}
function Rule() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-6 flex items-center gap-3 text-gold",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
				className: "size-3.5",
				strokeWidth: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" })
		]
	});
}
var STAT_LABEL$1 = {
	trust: "Trust",
	desire: "Desire",
	loyalty: "Loyalty",
	fear: "Fear"
};
function Ending({ save, onCover, onReread, onAgain, onResume }) {
	const card = endingOf(save.flags);
	const hidden = unsaid(save.flags);
	const doorName = (save.flags.door ?? doorOf(save)) === "garden" ? "the Garden Door" : "the Beast Door";
	const canContinue = present(save).choices.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/vista-night.png"),
			alt: "The worlds remember who opened them.",
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: card.kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl text-cream",
					children: card.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xl italic text-cream",
					children: card.close
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg text-cream/70",
					children: save.flags.lily ? "You judged a diary after the mirror. The island was not an island. Juliet’s margin kept your hand, and the three of them heard a case that was not theirs." : save.flags.vow ? "You opened Leyveil after the door the night cut. The mirror kept your vow, and the three of them heard it from the other world." : `Chapter I ends on ${doorName}. The night cut it from what you chose. They kept the order of every answer, and Veyloryth will not cut you the other door.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-8 font-display text-xs tracking-crest text-gold",
					children: "WHAT THE NIGHT KEPT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 flex flex-col gap-3",
					children: save.echoes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-gold/20 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-gold",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg italic text-cream/85",
							children: item.line
						})]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-8 font-display text-xs tracking-crest text-gold",
					children: "WHO IS STILL HOLDING YOU"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-4",
					children: hidden.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base tracking-wide text-cream",
							children: CAST[item.id].name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-xs tracking-widest text-gold",
							children: "Still holding"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg text-cream/85",
							children: remembers(item.id, save.flags)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-xs tracking-widest text-gold",
							children: "Unsaid"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg italic text-cream/70",
							children: item.line
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-xs tracking-widest text-cream/45",
							children: STATS.map((stat) => `${STAT_LABEL$1[stat]} ${save.bonds[item.id][stat]}`).join("  ·  ")
						})
					] }, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [
						canContinue ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onResume,
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
							children: save.flags.vow && !save.flags.lily ? "OPEN THE DIARY" : "CONTINUE THIS TELLING"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onCover,
							className: canContinue ? "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]" : "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
							children: "RETURN TO THE DOOR"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onReread,
							className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80 transition-transform duration-150 ease-out active:scale-[0.96]",
							children: save.flags.door ? "WATCH THE DOOR AGAIN" : "REREAD THE DAWN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onAgain,
							className: "min-h-12 px-4 py-3 font-display text-xs tracking-widest text-cream/50 transition-transform duration-150 ease-out active:scale-[0.96]",
							children: "BEGIN THE NIGHT AGAIN"
						})
					]
				})
			]
		})]
	});
}
function Gate({ onEnter }) {
	const [refused, setRefused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		warmVoice();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/rose-door.jpg"),
			alt: "A black door of gold roses, split by a line of light.",
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 -mt-16 bg-gradient-to-b from-transparent via-ink via-45% to-ink px-5 pt-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-4xl tracking-word text-cream",
					children: "VEYLORYTH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center font-display text-xs tracking-crest text-gold",
					children: "EIGHTEEN AND OLDER"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-6 flex max-w-xl flex-col gap-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl italic text-cream",
							children: "Dark romance. Mystery. Consequence."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-cream/80",
							children: "Whispers at Veyloryth contains desire, manipulation, secrets, and choices that do not apologize. Nothing here is explicit. Everything here remembers."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-cream/80",
							children: "The door opens only if you are old enough to keep what you find on the other side."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-8 flex max-w-xl flex-col gap-3",
					children: [
						refused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xl italic text-gold",
							children: "Then the door will wait. It has waited longer than you."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								playVoice();
								onEnter();
							},
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96] hover:bg-rose/45",
							children: "I AM 18 OR OLDER"
						}),
						refused ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRefused(true),
							className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96] hover:text-cream",
							children: "TURN BACK"
						})
					]
				})
			]
		})]
	});
}
var SRC = {
	garden: "/doors/garden.mp4",
	beast: "/doors/beast.mp4"
};
var TITLE = {
	garden: "THE GARDEN DOOR",
	beast: "THE BEAST DOOR"
};
function DoorFilm({ id, autoPlay = false }) {
	const [reduce, setReduce] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "mt-6 border border-gold/40 bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			src: publicUrl(SRC[id]),
			controls: true,
			playsInline: true,
			preload: "metadata",
			autoPlay: autoPlay && !reduce,
			muted: true,
			className: "block w-full bg-ink"
		}, id), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "px-4 py-3 text-center font-display text-xs tracking-widest text-gold",
			children: TITLE[id]
		})]
	});
}
var MARKS = {
	key: {
		Icon: KeyRound,
		name: "Key"
	},
	rose: {
		Icon: Flower2,
		name: "Rose"
	},
	thread: {
		Icon: Link2,
		name: "Thread"
	},
	mirror: {
		Icon: Eye,
		name: "Mirror"
	},
	moon: {
		Icon: Moon,
		name: "Moon"
	},
	candle: {
		Icon: Flame,
		name: "Candle"
	}
};
function MarkGlyph({ mark }) {
	const { Icon, name } = MARKS[mark];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-2 font-display text-xs tracking-widest text-gold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-4 shrink-0",
			strokeWidth: 1.5,
			"aria-hidden": "true"
		}), name]
	});
}
function MarkLegend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-lg italic text-cream/55",
			children: "The mark is the kind of act. It is not a score."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 grid grid-cols-3 gap-y-2",
			children: Object.keys(MARKS).map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkGlyph, { mark })
			}, mark))
		})]
	});
}
var GATE = [
	{
		id: "key",
		mark: "key",
		label: "The key on the cloth",
		found: "It is warm from a hand that is not here. It will open a night. It will not choose one for you."
	},
	{
		id: "rose",
		mark: "rose",
		label: "The roses on the gate",
		found: "They are wet. They remember who leaned close, not who was invited."
	},
	{
		id: "moon",
		mark: "moon",
		label: "The moon over the bridge",
		found: "It is in every world at once. That does not make the worlds the same."
	}
];
function House({ mirror, gateTouch, whispersStarted, roadStarted, sealNote, onTouch, onWhispers, onMirror, onRoad, onSeal, worldsKept, onWorlds, valueNote, onValues, glassNote, onGlass }) {
	const mirrorLine = mirror && typeof mirror === "object" ? `The Mirror is holding one name you accepted: ${mirror.fantasyName}. ${mirror.promise}. It is a path, not a verdict.` : mirror === "emberveined" ? "The Mirror is holding one name you accepted: The Emberveined. It is a path, not a verdict." : mirror === "unwritten" ? "You passed the Mirror as the Unwritten. No title was kept." : "The Mirror is optional. Sixteen questions. Only a path you accept is kept.";
	GATE.find((item) => item.id === gateTouch);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/moon-gate.png"),
			alt: "A moonlit gate of Veyloryth, a gold key resting on purple cloth.",
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: "THE OBSIDIAN THRESHOLD"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-center font-display text-3xl text-cream",
					children: "The nights are open."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-xl italic text-cream/80",
					children: "A scene is already playing. Choose a night. You do not have to touch the gate first."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoorFilm, {
					id: "garden",
					autoPlay: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onGlass,
					className: "mt-6 w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xs tracking-widest text-gold",
							children: "LOOK · THE SILVER KEY"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-2xl text-cream",
							children: "Beneath the Glass"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-cream/70",
							children: glassNote ?? "A room you can search. Look at the key twice, then take it, leave a breath, or refuse it with your palm."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onWorlds,
					className: "mt-6 w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xs tracking-widest text-gold",
							children: "THE THRESHOLD · OPEN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-2xl text-cream",
							children: "Five story worlds"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-cream/70",
							children: worldsKept > 0 ? `${worldsKept === 1 ? "One door" : `${worldsKept} doors`} already remember what you did.` : "The First Beloved. Ten Little Creators. The Tumor Remembers. Demons and Saints. The Better Life."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col gap-2",
					children: GATE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onTouch(item.id),
						className: `w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${gateTouch === item.id ? "border-gold bg-rose/20" : "border-gold/30"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkGlyph, { mark: item.mark }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-xl text-cream",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/60",
								children: gateTouch === item.id ? "The house will remember this." : "Touch."
							})
						]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-lg text-cream/70",
					children: mirrorLine
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onWhispers,
							className: "w-full border border-gold bg-rose/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: "OPEN"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: "Whispers at Veyloryth"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: whispersStarted ? "Your night is still on this device." : mirror && typeof mirror === "object" ? `${mirror.fantasyName} is already on the card inside the door.` : "The door, the three, the archive, Leyveil, and the diary."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onRoad,
							className: "w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: "UNWRITTEN · OPEN"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: "The Vanishing Road"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: roadStarted ? "The gallery is still waiting where you left it." : "Seven rooms. Each choice is a specific act, marked with a symbol. Written by A. L. Vantrell."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onSeal,
							className: "w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: "ONE HOUR · OPEN"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: "The Sealed Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: sealNote ?? "Conceal the name, or reveal it. Someone answers. A faction learns, or does not. The greeting after still knows."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onMirror,
							className: "w-full border border-gold/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: "OPTIONAL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: "The Obsidian Mirror"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: "Sixteen questions. Accept a path, choose another reflection, or begin again. Answers are not stored."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onValues,
							className: "w-full border border-gold/30 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: "OPTIONAL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: "The Eight Doors"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: valueNote ?? "Eight questions, then a trial. Accept a path or begin again. Answers are not stored."
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-lg italic text-cream/60",
					children: "The nights you can enter are free. This house does not sell the decent ending, and it does not interrupt a scene with an advertisement."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/discover",
						className: "font-display text-xs tracking-widest text-gold",
						children: "THE PUBLIC PAGE"
					})
				})
			]
		})]
	});
}
function Invite({ onEnter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-3xl pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/rose-door.jpg"),
			alt: "A black door edged in ancient gold, no handle, only a keyhole.",
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: "AFTER MIDNIGHT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl leading-tight text-cream",
					children: "You have been invited to Veyloryth"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-2xl italic text-cream",
					children: "“I have been waiting for you.”"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg leading-relaxed text-cream/80",
					children: "Black wood. Ancient gold. No handle. Only a keyhole. The song will not start until you touch the door. After midnight, it remembers."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						playVoice();
						onEnter();
					},
					className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
					children: "ENTER VEYLORYTH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-14 font-display text-2xl text-cream",
					children: "This is not a story you simply read."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-cream/85",
					children: "Veyloryth is a choice-driven world. You become part of what happens next. Mysterious rooms. A love you did not plan. A sentence you do not trust. Some choices vanish. Others leave an Echo. The house remembers."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-cream/75",
					children: "A stranger may recognize what you did. A locked door may open. Someone you thought you understood may have been watching you differently all along."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-12 font-display text-2xl text-cream",
					children: "What you will find"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 flex flex-col gap-3 text-lg text-cream/85",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Interactive stories where the act is kept." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Dark fantasy, mystery, the supernatural, romance, and suspense." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Devotion, temptation, loyalty, desire, sacrifice, and trust." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Hidden rooms, messages, and stories that do not explain themselves at once." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Characters who change according to how you treat them." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Adult nights, for an audience of eighteen and older." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl italic text-gold",
					children: "It does not ask which ending you want. It asks who you are when no one tells you which choice is right."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-12 font-display text-2xl text-cream",
					children: "Picture the first night."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-cream/85",
					children: "A candlelit library. One black book has no title. Before you touch it, your name is on the cover, and under it: “This book contains a life you have not lived yet.” A door opens behind you. Someone whispers, “You shouldn’t have found that.”"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-cream/75",
					children: "Open the book. Follow the voice. Close everything and walk away. Veyloryth will remember which one you chose."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-12 text-center text-2xl text-cream",
					children: "Come for the story."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-lg italic text-cream/70",
					children: "Stay because someone inside begins to matter. Some secrets are earned. Some doors unlock. Some stories only reveal themselves to the one who opened them."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center font-display text-xl text-gold",
					children: "I create the lock. You become the key."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-lg italic text-cream/70",
					children: "Every choice leaves an Echo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						playVoice();
						onEnter();
					},
					className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
					children: "OPEN THE DOOR"
				})
			]
		})]
	});
}
var RITE = {
	betrayed: {
		key: "betrayed",
		original: "The Betrayed",
		fantasy: "The Oathscarred",
		promise: "Justice and trustworthy alliances",
		oracle: "A promise is not a chain. You may decide what justice looks like."
	},
	silent: {
		key: "silent",
		original: "The Silent",
		fantasy: "The Hushborn",
		promise: "A voice that changes the outcome",
		oracle: "Your words can change this story, if you wish to share them."
	},
	angry: {
		key: "angry",
		original: "The Angry",
		fantasy: "The Emberveined",
		promise: "Strength, discipline, and meaningful control",
		oracle: "The next move belongs to you."
	},
	dreamless: {
		key: "dreamless",
		original: "The Dreamless",
		fantasy: "The Tomorrowless",
		promise: "Discovery, inspiration, and renewed possibility",
		oracle: "There is more than one future here. You may explore them."
	},
	hated: {
		key: "hated",
		original: "The Hated",
		fantasy: "The Thorncrowned",
		promise: "Respect and acceptance without conditions",
		oracle: "You do not need to earn basic respect in this house."
	},
	broken: {
		key: "broken",
		original: "The Broken",
		fantasy: "The Fracturebound",
		promise: "Rebuilding, patience, and second beginnings",
		oracle: "You may begin again, or simply rest here."
	},
	forgotten: {
		key: "forgotten",
		original: "The Forgotten",
		fantasy: "The Unremembered",
		promise: "Recognition and meaningful contributions",
		oracle: "Your contribution has a place here, if you want it recorded."
	},
	lost: {
		key: "lost",
		original: "The Lost",
		fantasy: "The Compassless",
		promise: "Exploration and self-chosen paths",
		oracle: "I can show you the roads. The direction is yours."
	}
};
var RITE_KEYS = Object.keys(RITE);
var RITE_QUESTIONS = [
	{
		text: "A sealed vault opens for one night. You may take only one object. Which do you examine first?",
		options: [
			{
				text: "A ledger of promises written in disappearing ink.",
				key: "betrayed"
			},
			{
				text: "A quill that writes in any language.",
				key: "silent"
			},
			{
				text: "A gauntlet that moves heavy stone.",
				key: "angry"
			},
			{
				text: "A seed that blooms in winter.",
				key: "dreamless"
			}
		]
	},
	{
		text: "A theatre has been silent for a century. You have one evening to bring it to life. What do you do?",
		options: [
			{
				text: "Invite the audience to tell their own stories.",
				key: "forgotten"
			},
			{
				text: "Stage a play nobody has imagined before.",
				key: "dreamless"
			},
			{
				text: "Open the doors to everyone without question.",
				key: "hated"
			},
			{
				text: "Dedicate the performance to the unseen stagehands.",
				key: "forgotten"
			}
		]
	},
	{
		text: "Four doors open onto equally safe adventures. Which do you enter?",
		options: [
			{
				text: "A training arena with tools to master.",
				key: "angry"
			},
			{
				text: "A laboratory where a new invention awaits.",
				key: "dreamless"
			},
			{
				text: "A masked ball that welcomes every kind of guest.",
				key: "hated"
			},
			{
				text: "A hall where past adventurers' deeds are remembered.",
				key: "forgotten"
			}
		]
	},
	{
		text: "You find a letter addressed to you that was never sent. What do you do with it?",
		options: [
			{
				text: "Open it and decide whether the writer kept their word.",
				key: "betrayed"
			},
			{
				text: "Leave it sealed. Some things are better unspoken.",
				key: "silent"
			},
			{
				text: "Burn it so no one else can use it against anyone.",
				key: "angry"
			},
			{
				text: "Rewrite the ending and send it back.",
				key: "broken"
			}
		]
	},
	{
		text: "A garden has gone to thorns. The owner asks for help. You...",
		options: [
			{
				text: "Clear a single path so something can still grow.",
				key: "broken"
			},
			{
				text: "Ask what the garden used to be before deciding.",
				key: "lost"
			},
			{
				text: "Plant something new that does not care about the old soil.",
				key: "dreamless"
			},
			{
				text: "Refuse to enter until the owner treats the land with care.",
				key: "hated"
			}
		]
	},
	{
		text: "In a crowded room, someone speaks over you. You...",
		options: [
			{
				text: "Wait, then speak so the room must stop to hear.",
				key: "silent"
			},
			{
				text: "Continue as if they had not interrupted.",
				key: "angry"
			},
			{
				text: "Leave the room. Your presence was not required.",
				key: "hated"
			},
			{
				text: "Find the person who was also ignored and stand with them.",
				key: "forgotten"
			}
		]
	},
	{
		text: "You are given a map with one road missing. What do you do?",
		options: [
			{
				text: "Walk until you find where the road should have been.",
				key: "lost"
			},
			{
				text: "Draw the missing road yourself.",
				key: "angry"
			},
			{
				text: "Ask the people who live there what they call that path.",
				key: "forgotten"
			},
			{
				text: "Travel without the map at all.",
				key: "lost"
			}
		]
	},
	{
		text: "A promise was broken, but the breaker is now in need. You...",
		options: [
			{
				text: "Help them, then name what was owed.",
				key: "betrayed"
			},
			{
				text: "Help them without speaking of the past.",
				key: "silent"
			},
			{
				text: "Offer help only if they accept the consequences.",
				key: "angry"
			},
			{
				text: "Decide the old promise no longer binds either of you.",
				key: "broken"
			}
		]
	},
	{
		text: "You discover a room full of unfinished stories. You...",
		options: [
			{
				text: "Choose one and finish it as you wish.",
				key: "dreamless"
			},
			{
				text: "Leave a note so the original writer can return.",
				key: "forgotten"
			},
			{
				text: "Begin a new story on the blankest page.",
				key: "lost"
			},
			{
				text: "Repair the binding of the oldest book.",
				key: "broken"
			}
		]
	},
	{
		text: "Someone calls you by a name you no longer use. You...",
		options: [
			{
				text: "Correct them, once, clearly.",
				key: "silent"
			},
			{
				text: "Answer to it if it costs nothing.",
				key: "hated"
			},
			{
				text: "Ask why they still use it.",
				key: "betrayed"
			},
			{
				text: "Give them a new name to use instead.",
				key: "dreamless"
			}
		]
	},
	{
		text: "A storm has washed away the only bridge. The others wait for someone to decide. You...",
		options: [
			{
				text: "Begin building with what remains.",
				key: "angry"
			},
			{
				text: "Look for another way around.",
				key: "lost"
			},
			{
				text: "Ask who has crossed before and how.",
				key: "forgotten"
			},
			{
				text: "Suggest everyone rest until the water falls.",
				key: "broken"
			}
		]
	},
	{
		text: "You are offered a crown that remembers every ruler who wore it. You...",
		options: [
			{
				text: "Wear it only long enough to settle one injustice.",
				key: "betrayed"
			},
			{
				text: "Refuse it. Power should not need a face.",
				key: "silent"
			},
			{
				text: "Ask what the crown cost the last person who held it.",
				key: "hated"
			},
			{
				text: "Place it on the ground and see who picks it up.",
				key: "lost"
			}
		]
	},
	{
		text: "A child asks you what you are. You answer...",
		options: [
			{
				text: "With the truest name you have.",
				key: "silent"
			},
			{
				text: "With a story instead of a title.",
				key: "dreamless"
			},
			{
				text: "That you are still deciding.",
				key: "lost"
			},
			{
				text: "That names matter less than what you do next.",
				key: "angry"
			}
		]
	},
	{
		text: "You find your own reflection speaking first. It says...",
		options: [
			{
				text: "“You kept the promises they broke.”",
				key: "betrayed"
			},
			{
				text: "“You have not yet said what you need to say.”",
				key: "silent"
			},
			{
				text: "“You are allowed to want more than survival.”",
				key: "broken"
			},
			{
				text: "“No one here will pretend you do not exist.”",
				key: "forgotten"
			}
		]
	},
	{
		text: "At the end of a long road, three gifts are offered. You take...",
		options: [
			{
				text: "The key to a door that has never been opened.",
				key: "dreamless"
			},
			{
				text: "The names of those who walked this road before you.",
				key: "forgotten"
			},
			{
				text: "A quiet place where nothing is asked of you.",
				key: "hated"
			},
			{
				text: "The chance to turn around and choose again.",
				key: "broken"
			}
		]
	},
	{
		text: "The mirror asks one final question: what do you want the story to remember about you?",
		options: [
			{
				text: "That I kept my word when it cost me.",
				key: "betrayed"
			},
			{
				text: "That I spoke when silence would have been easier.",
				key: "silent"
			},
			{
				text: "That I protected what mattered.",
				key: "angry"
			},
			{
				text: "That I found my own way.",
				key: "lost"
			}
		]
	}
];
function scoreRite(picks) {
	const scores = Object.fromEntries(RITE_KEYS.map((key) => [key, 0]));
	picks.forEach((pick, index) => {
		const key = RITE_QUESTIONS[index]?.options[pick]?.key;
		if (key) scores[key] += 1;
	});
	let max = 0;
	let winners = [];
	for (const key of RITE_KEYS) if (scores[key] > max) {
		max = scores[key];
		winners = [key];
	} else if (scores[key] === max && scores[key] > 0) winners.push(key);
	if (winners.length === 0) winners = ["lost"];
	return {
		faces: winners.map((key) => RITE[key]),
		tied: winners.length > 1
	};
}
function routeOf$1(face) {
	return {
		chosenPath: face.key,
		fantasyName: face.fantasy,
		originalName: face.original,
		promise: face.promise
	};
}
function downloadRoute(route) {
	const payload = {
		...route,
		timestamp: (/* @__PURE__ */ new Date()).toISOString()
	};
	const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = "veyloryth-mirror-choice.json";
	link.click();
	URL.revokeObjectURL(url);
}
function Mirror({ onAccept, onPass }) {
	const [step, setStep] = (0, import_react.useState)("intro");
	const [index, setIndex] = (0, import_react.useState)(0);
	const [picks, setPicks] = (0, import_react.useState)(() => RITE_QUESTIONS.map(() => null));
	const [face, setFace] = (0, import_react.useState)(null);
	const [tiedFaces, setTiedFaces] = (0, import_react.useState)([]);
	const [openPaths, setOpenPaths] = (0, import_react.useState)(false);
	const [accepted, setAccepted] = (0, import_react.useState)(false);
	const question = RITE_QUESTIONS[index];
	const picked = picks[index];
	function begin() {
		setPicks(RITE_QUESTIONS.map(() => null));
		setIndex(0);
		setFace(null);
		setTiedFaces([]);
		setOpenPaths(false);
		setAccepted(false);
		setStep("ask");
	}
	function finish(nextPicks) {
		const scored = scoreRite(nextPicks.map((pick) => pick ?? -1));
		setFace(scored.faces[0] ?? null);
		setTiedFaces(scored.tied ? scored.faces : []);
		setOpenPaths(false);
		setStep("result");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [step === "intro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/obsidian-mirror.png"),
			alt: "An oval obsidian mirror in a gold frame, a key on black marble, the word Veyloryth.",
			className: "block h-auto w-full"
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				step === "intro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center font-display text-xs tracking-crest text-gold",
						children: "THE MIRROR OF EIGHT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-center font-display text-3xl text-cream",
						children: "Eight reflections await. None can tell you who you must become."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-center text-lg italic text-rose",
						children: "Sixteen quiet questions. Your answers shape the stories that find you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-lg text-cream/70",
						children: "Nothing is diagnosed. Everything is offered. Only the path you accept is remembered."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: begin,
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
							children: "STEP INTO THE MIRROR"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onPass,
							className: "min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70",
							children: "PASS WITHOUT A REFLECTION"
						})]
					})
				] }) : null,
				step === "ask" && question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-xs tracking-widest text-gold",
						children: [
							"QUESTION ",
							index + 1,
							" OF ",
							RITE_QUESTIONS.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-px w-full bg-gold/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-px bg-gold",
							style: { width: `${index / RITE_QUESTIONS.length * 100}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-3xl text-cream",
						children: question.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-col gap-3",
						children: question.options.map((option, optionIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPicks((current) => current.map((item, itemIndex) => itemIndex === index ? optionIndex : item)),
							className: `w-full border px-4 py-3 text-left text-xl transition-transform duration-150 ease-out active:scale-[0.96] ${picked === optionIndex ? "border-gold bg-rose/25 text-cream" : "border-gold/30 text-cream/85"}`,
							children: option.text
						}, option.text))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setIndex((value) => Math.max(0, value - 1)),
							className: "min-h-12 flex-1 border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
							style: { visibility: index === 0 ? "hidden" : "visible" },
							children: "BACK"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: picked === null,
							onClick: () => {
								if (picked === null) return;
								if (index < RITE_QUESTIONS.length - 1) setIndex((value) => value + 1);
								else finish(picks);
							},
							className: "min-h-12 flex-1 border border-gold bg-rose/30 px-4 py-3 font-display text-xs tracking-widest text-cream disabled:opacity-40",
							children: index === RITE_QUESTIONS.length - 1 ? "SEE THE REFLECTION" : "CONTINUE"
						})]
					})
				] }) : null,
				step === "result" && face ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center font-display text-xs tracking-crest text-gold",
						children: "THE MIRROR SPEAKS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-center font-display text-4xl text-cream",
						children: face.fantasy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-center text-2xl italic text-gold",
						children: [
							"“",
							face.oracle,
							"”"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-center text-xl text-cream/80",
						children: face.promise
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-lg italic text-cream/55",
						children: tiedFaces.length > 1 ? "These paths answered equally. Choose the reflection you will carry. It is not a verdict." : "This path appeared most often. It is not a verdict."
					}),
					tiedFaces.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-col gap-2",
						children: tiedFaces.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFace(item),
							className: `border px-4 py-3 text-left ${face.key === item.key ? "border-gold bg-rose/20" : "border-gold/30"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: item.fantasy
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/65",
								children: item.promise
							})]
						}, item.key))
					}) : null,
					accepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-center text-xl text-gold",
						children: "The mirror closes. Your path is set."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const route = routeOf$1(face);
									downloadRoute(route);
									setAccepted(true);
									onAccept(route);
								},
								className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xl text-cream",
									children: "Accept this path"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/65",
									children: "Only this route is kept. The answers are discarded."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setOpenPaths((open) => !open),
								className: "min-h-12 border border-gold/35 px-4 py-3 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xl text-cream",
									children: "Choose another reflection"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/65",
									children: "The mirror shows one reflection. You may step toward another."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: begin,
								className: "min-h-12 border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
								children: "BEGIN AGAIN"
							})
						]
					}),
					openPaths ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg italic text-cream/60",
							children: "Choose any reflection. Each line is a promise, not a wound."
						}), RITE_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setFace(RITE[key]);
								setTiedFaces([]);
								setOpenPaths(false);
							},
							className: "border border-gold/30 px-4 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: RITE[key].fantasy
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/65",
								children: RITE[key].promise
							})]
						}, key))]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-center text-lg italic text-cream/50",
						children: "Only your final chosen path will be remembered. Individual answers are never stored."
					}),
					accepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onPass,
						className: "mt-6 min-h-12 w-full border border-gold px-4 py-3 font-display text-xs tracking-widest text-cream",
						children: "RETURN TO THE HOUSE"
					}) : null
				] }) : null
			]
		})]
	});
}
function Parts({ id }) {
	const face = facingOf(id);
	const rows = [
		["Gift", face.gift],
		["Hunger", face.hunger],
		["Contradiction", face.contradiction],
		["Shadow", face.shadow],
		["Invitation", face.invitation]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "mt-8 flex flex-col gap-5",
		children: rows.map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "font-display text-xs tracking-crest text-gold",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 text-lg text-cream/90",
			children: text
		})] }, label))
	});
}
function Naming({ onDone, onCover }) {
	const [step, setStep] = (0, import_react.useState)(0);
	const [picks, setPicks] = (0, import_react.useState)([]);
	const [calling, setCalling] = (0, import_react.useState)(null);
	const question = QUESTIONS[step];
	if (calling) {
		const veiled = calling.id === "veiled";
		const face = facingOf(calling.id);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto flex min-h-svh w-full max-w-xl flex-col px-5 pt-8 pb-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: veiled ? "THE NIGHT TRIED TO FILE YOU" : "THE NIGHT NAMES YOU"
				}),
				veiled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-2xl italic text-cream",
					children: VEILED.lead
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-2xl italic text-gold",
					children: VEILED.refused
				})] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-center font-display text-4xl text-cream",
					children: face.title
				}),
				veiled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-center text-xl italic text-cream/85",
						children: VEILED.line
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-center text-lg text-cream/70",
						children: [
							"The nearer name was ",
							NAMES[calling.nearer].title,
							". It did not hold."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col gap-2 text-center text-lg italic text-cream/80",
						children: calling.pairs.map((pair) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: CONTRADICTIONS[pair] }, pair))
					})
				] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parts, { id: calling.id }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setCalling(null);
							setPicks([]);
							setStep(0);
						},
						className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
						children: "ASK AGAIN"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCover,
						className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/70 transition-transform duration-150 ease-out active:scale-[0.96]",
						children: "RETURN TO THE DOOR"
					})]
				})
			]
		});
	}
	if (!question) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-xl flex-col px-5 pt-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-xs tracking-crest text-gold",
				children: [
					"THE NAMING · ",
					step + 1,
					" / ",
					QUESTIONS.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 h-px bg-cream/10",
				role: "progressbar",
				"aria-valuemin": 0,
				"aria-valuemax": QUESTIONS.length,
				"aria-valuenow": step,
				"aria-label": "Through the naming",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-px bg-gold",
					style: { width: `${step / QUESTIONS.length * 100}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-8 font-display text-3xl text-cream",
				children: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-col gap-3",
				children: question.answers.map((answer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						const next = [...picks, answer.id];
						if (step + 1 >= QUESTIONS.length) {
							const result = judge(next.map((id) => answerById(id)).filter((item) => item != null));
							setCalling(result);
							onDone(result.id);
							return;
						}
						setPicks(next);
						setStep(step + 1);
					},
					className: "w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xl text-cream",
						children: answer.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-lg italic text-cream/60",
						children: answer.hint
					})]
				}, answer.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCover,
				className: "mt-6 min-h-11 font-display text-xs tracking-widest text-cream/50",
				children: "LEAVE THE NAMING"
			})
		]
	});
}
var STAT_LABEL = {
	trust: "Trust",
	desire: "Desire",
	loyalty: "Loyalty",
	fear: "Fear"
};
function Meter({ label, value, fear }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-16 shrink-0 font-display text-xs tracking-widest text-cream/55",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-1",
			role: "meter",
			"aria-valuemin": 0,
			"aria-valuemax": 10,
			"aria-valuenow": value,
			"aria-label": `${label} ${value} out of 10`,
			children: Array.from({ length: 10 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: index < value ? fear ? "h-2 w-2 bg-rose" : "h-2 w-2 bg-gold" : "h-2 w-2 bg-cream/15" }, index))
		})]
	});
}
function Journal({ save, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-crest text-gold",
					children: "THE NIGHT SO FAR"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-2xl text-cream",
					children: "Echoes"
				})] }), onClose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "flex size-11 items-center justify-center border border-gold/30 text-gold transition-transform duration-150 ease-out active:scale-[0.96]",
					"aria-label": "Close echoes",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				}) : null]
			}),
			save.echoes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "italic text-cream/70",
				children: "Nothing has been chosen. The house is listening anyway."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-5",
				children: save.echoes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-gold/20 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-xs tracking-widest text-gold",
						children: [
							String(index + 1).padStart(2, "0"),
							" · ",
							item.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg italic text-cream/85",
						children: item.line
					})]
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-10 font-display text-xs tracking-crest text-gold",
				children: "BONDS"
			}),
			save.met.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 italic text-cream/70",
				children: "You have not been claimed, and you have not claimed anyone."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-6",
				children: save.met.map((id) => {
					const person = CAST[id];
					const bond = save.bonds[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg text-cream",
							children: person.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base italic text-cream/60",
							children: person.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base text-cream/80",
							children: person.line
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-base text-cream/75",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xs tracking-widest text-gold",
								children: "Wants "
							}), person.want]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-col gap-2",
							children: STATS.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
								label: STAT_LABEL[stat],
								value: bond[stat],
								fear: stat === "fear"
							}, stat))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-display text-xs tracking-widest text-gold",
							children: "Remembers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-lg italic text-cream/85",
							children: remembers(id, save.flags)
						})
					] }, id);
				})
			})
		]
	});
}
var ROMAN = [
	"I",
	"II",
	"III",
	"IV"
];
function Blocks({ blocks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: blocks.map((block, index) => {
		if (block.kind === "kicker") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xs tracking-crest text-gold",
			children: block.text
		}, index);
		if (block.kind === "title") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-3xl text-cream sm:text-4xl",
			children: block.text
		}, index);
		if (block.kind === "speaker") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-widest text-gold",
				children: block.name
			}), block.aside ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base italic text-cream/55",
				children: block.aside
			}) : null]
		}, index);
		if (block.kind === "whisper") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
			className: "mt-5 border-l-2 border-rose pl-4 text-xl italic text-cream",
			children: block.text
		}, index);
		if (block.kind === "letter") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center font-display text-lg tracking-wide text-gold",
			children: block.text
		}, index);
		if (block.kind === "plate") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "-mx-5 mt-8 sm:mx-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: publicUrl(block.src),
				alt: block.alt,
				className: block.fit === "contain" ? "block max-h-[32rem] w-full bg-ink object-contain" : block.focus === "top" ? "block h-80 w-full object-cover object-top" : block.focus === "right" ? "block h-72 w-full object-cover object-right sm:h-96" : "block h-auto w-full"
			}), block.caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "-mt-10 bg-gradient-to-t from-ink via-ink/80 to-transparent px-5 pt-8 pb-2 text-center font-display text-xs tracking-widest text-gold",
				children: block.caption
			}) : null]
		}, index);
		if (block.kind === "film") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "-mx-5 mt-8 sm:mx-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: publicUrl(block.src),
				controls: true,
				autoPlay: true,
				muted: true,
				loop: true,
				playsInline: true,
				preload: "metadata",
				className: "block max-h-[28rem] w-full bg-ink"
			}), block.caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "px-4 py-3 text-center font-display text-xs tracking-widest text-gold",
				children: block.caption
			}) : null]
		}, index);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-xl text-cream/90",
			children: block.text
		}, index);
	}) });
}
function Reader({ save, journalOpen, onChoose, onReconsider, onKeep, onCover, onJournal }) {
	const { passage, blocks, choices } = present(save);
	const latest = save.echoes[save.echoes.length - 1];
	const progress = progressOf(passage.id);
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [passage.id, save.echoes.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid min-h-svh w-full max-w-6xl grid-cols-1 gap-8 px-5 pt-6 pb-28 lg:grid-cols-3 lg:gap-10 lg:px-8 lg:pt-10 lg:pb-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-6 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCover,
							className: "flex min-h-11 items-center gap-2 text-gold transition-transform duration-150 ease-out active:scale-[0.96]",
							"aria-label": "Return to the invitation. This night is kept.",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
								className: "size-4",
								strokeWidth: 1.5
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xs tracking-widest",
								children: "VEYLORYTH"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onJournal(true),
							className: "flex min-h-11 items-center gap-2 border border-gold/30 px-3 font-display text-xs tracking-widest text-cream lg:hidden",
							"aria-label": `Open echoes, ${save.echoes.length} kept`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4 text-gold" }),
								"Echoes",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold tabular-nums",
									children: save.echoes.length
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 h-px bg-cream/10",
						role: "progressbar",
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": Math.round(progress * 100),
						"aria-label": "Through the night",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-px bg-gold",
							style: { width: `${Math.round(progress * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise",
						children: [
							latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-6 border border-gold/25 px-4 py-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block font-display text-xs tracking-crest text-gold",
									children: ["Echo · ", latest.title]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/80",
									children: latest.line
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocks, { blocks }),
							passage.id === "threshold" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoorFilm, {
								id: save.flags.door ?? doorOf(save),
								autoPlay: true
							}) : null,
							choices.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 flex flex-col gap-3",
								children: choices.map((choice, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onChoose(choice.id),
									className: "w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out hover:border-gold active:scale-[0.96]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-xs tracking-widest text-gold",
											children: ROMAN[index] ?? String(index + 1)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-xl text-cream",
											children: choice.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-lg italic text-cream/60",
											children: choice.hint
										})
									]
								}, choice.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onKeep,
								className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
								children: "KEEP THIS NIGHT"
							}),
							save.history.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onReconsider,
								className: "mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55 transition-transform duration-150 ease-out hover:text-cream active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest",
									children: "RECONSIDER THE LAST STEP"
								})]
							}) : null
						]
					}, passage.id + save.echoes.length)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "sticky top-16 hidden h-fit max-h-[calc(100svh-5rem)] overflow-y-auto border-l border-gold/25 pl-6 lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journal, { save })
			}),
			journalOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 overflow-y-auto bg-ink px-5 py-6 lg:hidden",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Echoes",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journal, {
					save,
					onClose: () => onJournal(false)
				})
			}) : null
		]
	});
}
function Room({ looks, seen, onLook }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xs tracking-widest text-gold",
			children: "TOUCH THE ROOM"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-col gap-2",
			children: looks.map((look) => {
				const open = seen.includes(look.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onLook(look.id),
					className: `w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${open ? "border-gold" : "border-gold/30"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xl text-cream",
						children: look.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-lg italic text-cream/65",
						children: open ? look.found : "Look closer."
					})]
				}, look.id);
			})
		})]
	});
}
function Road({ save, onChange, onHouse }) {
	const seen = save.looked ?? [];
	if (save.endingId && save.aftermath) {
		const ending = ROAD_ENDINGS[save.endingId];
		const looks = aftermathLooks(save.endingId);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto min-h-svh w-full max-w-3xl px-5 py-10 pb-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-crest text-gold",
					children: "AFTER · THE GALLERY"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: ending.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xl text-cream/85",
					children: "The choice is already made. The room is what remains. Touch what it kept."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Room, {
					looks,
					seen,
					onLook: (id) => onChange(lookAt$1(save, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onHouse,
					className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
					children: "RETURN TO THE HOUSE"
				})
			]
		});
	}
	if (save.endingId) {
		const ending = ROAD_ENDINGS[save.endingId];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto min-h-svh w-full max-w-3xl px-5 py-10 pb-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-crest text-gold",
					children: "UNWRITTEN · THE VANISHING ROAD"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-xs tracking-widest text-gold",
					children: ending.seal
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: ending.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col gap-4 text-xl leading-relaxed text-cream/90",
					children: ending.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-2xl italic text-gold",
					children: ending.finalLine
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg italic text-cream/60",
					children: "This describes the road you walked. It is not a claim about the person holding the phone."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChange({
								...save,
								aftermath: true
							}),
							className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
							children: "STEP BACK INTO THE GALLERY"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChange(reconsiderRoad(save)),
							className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-sm tracking-widest text-cream/80",
							children: "CHOOSE THAT STEP AGAIN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onHouse,
							className: "min-h-12 border border-gold/25 px-4 py-3 font-display text-sm tracking-widest text-cream/70",
							children: "RETURN TO THE HOUSE"
						})
					]
				})
			]
		});
	}
	const node = ROAD_NODES[save.nodeId];
	const aside = roadAside(save);
	const seenNote = noticed(save);
	const latest = save.history[save.history.length - 1];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-3xl px-5 py-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onHouse,
				className: "font-display text-xs tracking-widest text-gold",
				children: "THE HOUSE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 font-display text-xs tracking-crest text-gold",
				children: ["UNWRITTEN · CHAPTER ", node.number]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-cream",
				children: node.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkLegend, {}),
			latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 border border-gold/25 px-4 py-3 text-center text-lg italic text-cream/80",
				children: latest.consequence
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg italic text-cream/60",
				children: "A separate shelf. Elian Vale, the curator, is not confirmed to be the Elian of Leyveil. Touch the room before you choose, if you want it to remember what you saw."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-4 text-xl leading-relaxed text-cream/90",
				children: [
					node.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph)),
					aside ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "italic text-cream/75",
						children: aside
					}) : null,
					seenNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "italic text-gold",
						children: seenNote
					}) : null
				]
			}),
			node.autonomy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg italic text-gold",
				children: node.autonomy
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Room, {
				looks: ROOM_LOOKS[node.id],
				seen,
				onLook: (id) => onChange(lookAt$1(save, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-xl text-cream",
				children: node.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-3",
				children: node.choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onChange(applyRoad(save, choice.id)),
					className: "w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkGlyph, { mark: choice.mark }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xl text-cream",
							children: choice.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-cream/60",
							children: choice.detail
						})
					]
				}, choice.id))
			}),
			save.history.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onChange(reconsiderRoad(save)),
				className: "mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-xs tracking-widest",
					children: "RECONSIDER THE LAST STEP"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-center font-display text-xs tracking-widest text-cream/40",
				children: "A VEYLORYTH STORY BY A. L. VANTRELL"
			})
		]
	});
}
var PEOPLE = [
	"seraphine",
	"cassian",
	"mar"
];
var FACTIONS = [
	"vale",
	"court",
	"archive"
];
function Proof({ save }) {
	const choice = sealChoice(save);
	if (!choice) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 border border-gold/40 px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-widest text-gold",
				children: "WHAT THIS HOUR IS KEEPING"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-lg text-cream",
				children: ["Conceal / reveal: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gold",
					children: choice.disclosure === "conceal" ? "Concealed" : "Revealed"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-widest text-cream/50",
					children: "RELATIONSHIP"
				}), PEOPLE.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-lg text-cream/85",
					children: [
						CAST[id].name,
						" · trust ",
						choice.trust[id] > 0 ? `+${choice.trust[id]}` : choice.trust[id]
					]
				}, id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-widest text-cream/50",
					children: "FACTION KNOWLEDGE"
				}), FACTIONS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-lg text-cream/85",
					children: [
						FACTION_LABEL[id],
						" · ",
						knowledgeLine(choice.heard[id])
					]
				}, id))]
			})
		]
	});
}
function Seal({ save, onChange, onHouse }) {
	const choice = sealChoice(save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-3xl px-5 py-8 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onHouse,
				className: "font-display text-xs tracking-widest text-gold",
				children: "THE HOUSE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display text-xs tracking-crest text-gold",
				children: "ONE HOUR · THE SEALED NAME"
			}),
			save.nodeId === "letter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: "The name is still sealed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl leading-relaxed text-cream/90",
					children: "A letter is in your hand. You already know the name inside it. Lady Vale’s house, the Court, and the Archive do not. Seraphine wants one true secret. Cassian wants not to be the only keeper of a dangerous page. Marcellus is paid by the Court to hear what this stair hears."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xl text-cream",
					children: "Who learns the name, and who is only told that you will not spend it?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-col gap-3",
					children: SEAL_CHOICES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onChange(chooseSeal(save, item.id)),
						className: "w-full border border-gold/35 bg-panel px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkGlyph, { mark: item.mark }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-xl text-cream",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/60",
								children: item.detail
							})
						]
					}, item.id))
				})
			] }) : null,
			save.nodeId === "answer" && choice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: "They answer the act, not the idea of you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 font-display text-xs tracking-widest text-gold",
					children: choice.responseFrom
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xl leading-relaxed text-cream/90",
					children: choice.response
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Proof, { save })
			] }) : null,
			save.nodeId === "knowledge" && choice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: "Three houses, three different facts."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl leading-relaxed text-cream/90",
					children: "Knowing a name, knowing that a name is being kept, and knowing nothing are not the same fact. The hour records which faction has which one."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 flex flex-col gap-2",
					children: FACTIONS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-gold/30 px-4 py-3 text-xl text-cream",
						children: [FACTION_LABEL[id], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-gold",
							children: knowledgeLine(choice.heard[id])
						})]
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Proof, { save })
			] }) : null,
			save.nodeId === "later" && choice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl text-cream",
					children: "The next greeting."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl leading-relaxed text-cream/90",
					children: choice.consequence
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg italic text-cream/70",
					children: "Leave the house and come back. This hour is still here. The night did not reset it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Proof, { save })
			] }) : null,
			save.nodeId !== "letter" && save.nodeId !== "later" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onChange(advanceSeal(save)),
				className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
				children: save.nodeId === "answer" ? "SEE WHO KNOWS" : "GO TO THE NEXT GREETING"
			}) : null,
			save.nodeId === "later" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onHouse,
				className: "mt-8 min-h-12 w-full border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
				children: "RETURN TO THE HOUSE"
			}) : null,
			save.history.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onChange(reconsiderSeal(save)),
				className: "mt-4 flex min-h-11 w-full items-center justify-center gap-2 text-cream/55",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-xs tracking-widest",
					children: "RECONSIDER"
				})]
			}) : null
		]
	});
}
var VALUE_ARCHETYPES = [
	{
		id: 0,
		name: "Oathscarred",
		value: "Justice",
		protective: "The Last Vow",
		shadow: "The Red Reckoning",
		reflection: "A promise is not a chain. Choose what justice must protect.",
		gift: "You can tell a broken promise from an ordinary disappointment.",
		hunger: "You want the harm named, and you want a hand on what happens next.",
		contradiction: "You trust justice, and you keep checking the wound after the account is already clear.",
		shadowLine: "A witness can become a sentence. Justice held too long starts choosing who is allowed to heal.",
		invitation: "The strongest path is not punishing every break. It is knowing which promise still deserves a witness.",
		route: "A door marked by a broken oath opens. A witness asks you to decide what should happen next.",
		trial: "What should become of someone who breaks a sacred promise?",
		protectiveChoice: "Protect those affected and demand repair.",
		shadowChoice: "Seek punishment even if repair is possible."
	},
	{
		id: 1,
		name: "Hushborn",
		value: "Voice",
		protective: "The Unsealed",
		shadow: "The Throatkeepers",
		reflection: "Your voice can make room for others, or become the only voice allowed.",
		gift: "You hear the sentence people had decided not to finish.",
		hunger: "You want a voice that arrives without being dragged out of anyone.",
		contradiction: "You make room for other people’s words more easily than you spend your own.",
		shadowLine: "The one who is always given the secret can start to believe they are owed every voice.",
		invitation: "Speak one true thing. Then leave the room able to hold someone else’s.",
		route: "The room of forbidden testimony opens. Someone has hidden a message in its walls.",
		trial: "You discover a dangerous secret. What do you do with it?",
		protectiveChoice: "Give those involved a safe way to speak.",
		shadowChoice: "Keep control of who is allowed to tell it."
	},
	{
		id: 2,
		name: "Emberveined",
		value: "Agency",
		protective: "The Tempered Flame",
		shadow: "The Cinder Court",
		reflection: "Your fire can warm a refuge or consume everything around it.",
		gift: "You can move when a room has agreed to stay still.",
		hunger: "You want your strength to answer to you, not to the nearest fire.",
		contradiction: "You crave discipline, and you are insulted by any calm that was handed to you.",
		shadowLine: "Fire that will not stay beside what it opened is only appetite.",
		invitation: "Use the force that opens a door. Stay long enough to see what the heat did.",
		route: "The forge of embers opens. A guardian offers you a flame that answers your command.",
		trial: "A flame can destroy a barrier, but may consume the room. What do you choose?",
		protectiveChoice: "Use only the force needed to open a safe passage.",
		shadowChoice: "Burn the barrier regardless of what else is lost."
	},
	{
		id: 3,
		name: "Tomorrowless",
		value: "Purpose",
		protective: "The Dawnmakers",
		shadow: "The Last Dusk",
		reflection: "Even a small dawn can be chosen. Hope need not be a promise.",
		gift: "You can tell a real tomorrow from a speech about one.",
		hunger: "You want a reason small enough to hold and large enough to return to.",
		contradiction: "You distrust hope, and you still look for the seed under the glass.",
		shadowLine: "Ending someone else’s hope so you cannot be disappointed is a kind of theft.",
		invitation: "Offer one achievable dawn. Do not promise the year.",
		route: "The garden of unfinished tomorrows opens. A single seed waits beneath a glass bell.",
		trial: "A village has stopped believing tomorrow can improve. What do you offer?",
		protectiveChoice: "A small achievable reason to try again.",
		shadowChoice: "End their hopes so they cannot be disappointed."
	},
	{
		id: 4,
		name: "Thorncrowned",
		value: "Dignity",
		protective: "The Briar Kin",
		shadow: "The Scorn Ascendant",
		reflection: "A sanctuary need not reproduce the cruelty outside its gates.",
		gift: "You can feel when a room is trying to make dignity conditional.",
		hunger: "You want respect that does not have to be won by becoming smaller.",
		contradiction: "You refuse contempt, and you know exactly how to use it.",
		shadowLine: "Dignity that only opens inward becomes the same gate that shut you out.",
		invitation: "Build a door that would still let you in if you were not holding the key.",
		route: "The sanctuary of thorns opens. Its keeper asks whom you would invite inside.",
		trial: "A council that once excluded you offers you its throne. What do you do?",
		protectiveChoice: "Change its rules so no one is denied dignity.",
		shadowChoice: "Reserve its privileges for those who once stood with me."
	},
	{
		id: 5,
		name: "Fracturebound",
		value: "Restoration",
		protective: "The Gentle Forge",
		shadow: "The Flawless Hand",
		reflection: "Restoration can honor what remains, rather than erase what came before.",
		gift: "You can see what is still useful in a thing that has already cracked.",
		hunger: "You want mending that does not pretend the break never happened.",
		contradiction: "You want to be whole, and you distrust any wholeness that erases the story.",
		shadowLine: "A flawless repair can be a way of saying the break, and the person, never counted.",
		invitation: "Mend it so the history shows. Let someone else decide if that is enough.",
		route: "The workshop of fractured things opens. A damaged relic still holds a light.",
		trial: "A damaged masterpiece can be repaired or remade. What do you choose?",
		protectiveChoice: "Keep its history visible while restoring its use.",
		shadowChoice: "Replace every imperfection, even its original character."
	},
	{
		id: 6,
		name: "Unremembered",
		value: "Remembrance",
		protective: "The Namekeepers",
		shadow: "The Erasure Saints",
		reflection: "Memory can preserve a name without deciding who deserves to exist.",
		gift: "You notice the name a room has started to skip.",
		hunger: "You want proof that a life can be kept without being owned.",
		contradiction: "You want to be remembered, and you refuse to be defined forever by the remembering.",
		shadowLine: "Remembering can become ownership. A name kept in a pocket is not a life still walking.",
		invitation: "Keep one neglected story. Leave the next page unwritten on purpose.",
		route: "The archive of forgotten names opens. One blank page waits for your decision.",
		trial: "An archive has space for one more record. How do you decide?",
		protectiveChoice: "Preserve a neglected story without erasing another.",
		shadowChoice: "Remove the record of someone I believe never deserved remembrance."
	},
	{
		id: 7,
		name: "Compassless",
		value: "Direction",
		protective: "The Lanternbound",
		shadow: "The Shepherds of Nowhere",
		reflection: "A lantern can illuminate a path without choosing another traveler’s destination.",
		gift: "You can stand at a crossroads without pretending you already know the road.",
		hunger: "You want a direction that is yours, not a shepherd’s.",
		contradiction: "You ask to be shown the way, and you bristle the moment someone chooses it for you.",
		shadowLine: "A lantern that insists on the road has stopped being a light and become a leash.",
		invitation: "Light the roads. Do not walk someone else’s feet.",
		route: "The crossroads opens. Eight roads lead into the dark, and a lantern waits.",
		trial: "A traveler asks you to choose their future for them. What do you do?",
		protectiveChoice: "Show possible roads and let them choose.",
		shadowChoice: "Choose their road and insist they follow it."
	}
];
var VALUE_QUESTIONS = [
	{
		title: "The Gift",
		prompt: "A sealed door offers one gift. You may keep it, or use it for someone else. What draws your hand?",
		options: [
			{
				archetype: 0,
				text: "The power to hold a broken promise to account."
			},
			{
				archetype: 1,
				text: "A voice that can reach even those no one hears."
			},
			{
				archetype: 2,
				text: "The strength to act when nobody else will."
			},
			{
				archetype: 3,
				text: "A reason to believe in a future not yet written."
			}
		]
	},
	{
		title: "The Forgotten Gallery",
		prompt: "Four paintings wait in a room where nothing has a name. You can restore only one tonight.",
		options: [
			{
				archetype: 4,
				text: "A portrait of a person denied a place at the table."
			},
			{
				archetype: 5,
				text: "A shattered painting whose hidden colors still survive."
			},
			{
				archetype: 6,
				text: "A family portrait that everyone has forgotten."
			},
			{
				archetype: 7,
				text: "A map leading a wanderer toward a place of their choosing."
			}
		]
	},
	{
		title: "The Empty Throne",
		prompt: "A kingdom has offered you its crown. What is the first change you would make?",
		options: [
			{
				archetype: 0,
				text: "Create a fair way to challenge abuses of power."
			},
			{
				archetype: 4,
				text: "Open its gates to people once excluded."
			},
			{
				archetype: 1,
				text: "Let silenced citizens tell their own stories."
			},
			{
				archetype: 6,
				text: "Remember the ordinary people who built it."
			}
		]
	},
	{
		title: "The Unlived Life",
		prompt: "A strange book shows four futures you could lose. Which would you fight hardest to keep?",
		options: [
			{
				archetype: 2,
				text: "A life in which I can make my own decisions."
			},
			{
				archetype: 3,
				text: "A life with something meaningful still ahead."
			},
			{
				archetype: 5,
				text: "A life where I am free to rebuild after a mistake."
			},
			{
				archetype: 7,
				text: "A life where I discover a direction that feels like mine."
			}
		]
	},
	{
		title: "The Broken Promise",
		prompt: "An ally betrays the trust of your fictional character. What matters most before you take another step?",
		options: [
			{
				archetype: 0,
				text: "Accountability for the promise they broke."
			},
			{
				archetype: 2,
				text: "Regaining control over my own next move."
			},
			{
				archetype: 4,
				text: "Refusing to accept a loss of dignity."
			},
			{
				archetype: 5,
				text: "Making something worth keeping from what remains."
			}
		]
	},
	{
		title: "The Letter",
		prompt: "Someone writes to you after visiting a world you helped create. Which line would mean most?",
		options: [
			{
				archetype: 1,
				text: "I finally found the courage to speak."
			},
			{
				archetype: 3,
				text: "I found a reason to look toward tomorrow."
			},
			{
				archetype: 6,
				text: "I finally felt that my existence mattered."
			},
			{
				archetype: 7,
				text: "I found a path I could choose for myself."
			}
		]
	},
	{
		title: "The Price",
		prompt: "The Mirror offers you a great reward, but asks you to surrender something important. Which would you protect?",
		options: [
			{
				archetype: 0,
				text: "My ability to seek fairness when wronged."
			},
			{
				archetype: 3,
				text: "My ability to imagine a meaningful future."
			},
			{
				archetype: 4,
				text: "My right to respect myself and others."
			},
			{
				archetype: 7,
				text: "My freedom to choose where I go next."
			}
		]
	},
	{
		title: "The Last Door",
		prompt: "Four doors are closing. You can hold only one open. What do you choose to preserve?",
		options: [
			{
				archetype: 1,
				text: "A place where difficult truths can be spoken."
			},
			{
				archetype: 2,
				text: "A place where people can act without being controlled."
			},
			{
				archetype: 5,
				text: "A place where people can begin again."
			},
			{
				archetype: 6,
				text: "A place where nobody’s story is treated as disposable."
			}
		]
	}
];
function tallyValues(answers) {
	const scores = Array.from({ length: VALUE_ARCHETYPES.length }, () => 0);
	for (const id of answers) if (scores[id] !== void 0) scores[id] += 1;
	return scores;
}
function leadingIds(scores) {
	const max = Math.max(...scores);
	return scores.flatMap((score, id) => score === max ? [id] : []);
}
function archetypeById(id) {
	const found = VALUE_ARCHETYPES.find((item) => item.id === id);
	if (!found) throw new Error(`Unknown archetype ${id}`);
	return found;
}
function routeOf(face, leaning) {
	return {
		name: face.name,
		value: face.value,
		leaning,
		reflection: face.reflection,
		trialAnswer: leaning === "protective" ? face.protectiveChoice : face.shadowChoice,
		faction: leaning === "protective" ? face.protective : face.shadow
	};
}
function downloadValueRoute(route) {
	const payload = {
		chosenPath: route.leaning,
		name: route.name,
		value: route.value,
		faction: route.faction,
		reflection: route.reflection,
		trialAnswer: route.trialAnswer,
		note: "Fictional choice path. Individual answers are not included. Faction names are proposed.",
		timestamp: (/* @__PURE__ */ new Date()).toISOString()
	};
	const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = "veyloryth-eight-doors.json";
	link.click();
	URL.revokeObjectURL(url);
}
var ICONS$1 = [
	Scale,
	Sparkles,
	Flame,
	SunMedium,
	Flower2,
	Diamond,
	Moon,
	Compass
];
function ValueMirror({ onAccept, onHouse }) {
	const [step, setStep] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)([]);
	const [faceId, setFaceId] = (0, import_react.useState)(null);
	const [tied, setTied] = (0, import_react.useState)([]);
	const [leaning, setLeaning] = (0, import_react.useState)(null);
	const [accepted, setAccepted] = (0, import_react.useState)(false);
	function begin() {
		setStep(0);
		setAnswers([]);
		setFaceId(null);
		setTied([]);
		setLeaning(null);
		setAccepted(false);
	}
	function pick(archetype) {
		const next = [...answers, archetype];
		if (next.length < VALUE_QUESTIONS.length) {
			setAnswers(next);
			setStep(next.length);
			return;
		}
		const leaders = leadingIds(tallyValues(next));
		setAnswers(next);
		setTied(leaders);
		setFaceId(leaders[0] ?? 0);
		setStep(VALUE_QUESTIONS.length);
	}
	const asking = step < VALUE_QUESTIONS.length;
	const question = asking ? VALUE_QUESTIONS[step] : null;
	const face = faceId === null ? null : archetypeById(faceId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-xl px-5 pt-8 pb-28",
		children: [
			asking && question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: [
						"THE EIGHT DOORS · ",
						step + 1,
						" OF ",
						VALUE_QUESTIONS.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-3xl text-cream",
					children: question.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-xl text-cream/85",
					children: question.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-lg italic text-cream/55",
					children: "A fictional door. Not a reading of you. Answer as yourself, or as the one you mean to play."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: question.options.map((option) => {
						const Icon = ICONS$1[option.archetype] ?? Compass;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => pick(option.archetype),
							className: "border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4 text-gold",
								strokeWidth: 1.5,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-xl text-cream",
								children: option.text
							})]
						}, option.text);
					})
				})
			] }) : null,
			!asking && face ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: face.value.toUpperCase()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl text-cream",
					children: face.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-center text-2xl italic text-gold",
					children: [
						"“",
						face.reflection,
						"”"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg text-cream/80",
					children: face.route
				}),
				tied.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-lg italic text-cream/60",
						children: "More than one door answered equally. Choose which trial you will face. It is not a verdict."
					}), tied.map((id) => {
						const item = archetypeById(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setFaceId(item.id);
								setLeaning(null);
							},
							className: `border px-4 py-3 text-left ${face.id === item.id ? "border-gold bg-rose/20" : "border-gold/30"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/65",
								children: item.value
							})]
						}, item.id);
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg italic text-cream/55",
					children: "This door appeared most often. It is a path, not a verdict."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facet, {
							label: "Gift",
							text: face.gift
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facet, {
							label: "Hunger",
							text: face.hunger
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facet, {
							label: "Contradiction",
							text: face.contradiction
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facet, {
							label: "Shadow",
							text: face.shadowLine
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facet, {
							label: "Invitation",
							text: face.invitation
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg italic text-cream/55",
					children: "A hunger is not a leash. This door does not spend you, and neither trial is the correct way to play."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-10 text-center font-display text-2xl text-cream",
					children: "The trial"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-xl text-cream/85",
					children: face.trial
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrialButton, {
						face,
						leaning: "protective",
						active: leaning === "protective",
						onPick: () => setLeaning("protective")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrialButton, {
						face,
						leaning: "shadow",
						active: leaning === "shadow",
						onPick: () => setLeaning("shadow")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-center text-lg italic text-cream/55",
					children: [
						"Neither face is the correct personality. ",
						face.protective,
						" and ",
						face.shadow,
						" are proposed names for the company a choice keeps. You can accept one and choose differently next time."
					]
				}),
				accepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-xl text-gold",
					children: "The door closes on the path you accepted. The answers are gone."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !leaning,
						onClick: () => {
							if (!leaning) return;
							const route = routeOf(face, leaning);
							downloadValueRoute(route);
							setAccepted(true);
							onAccept(route);
						},
						className: "min-h-12 border border-gold bg-rose/30 px-4 py-3 text-left disabled:opacity-40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xl text-cream",
							children: "Accept this path"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-cream/65",
							children: "Only the door and the trial are kept. The eight answers are not stored."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: begin,
						className: "min-h-12 border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
						children: "BEGIN AGAIN"
					})]
				})
			] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onHouse,
				className: "mt-8 min-h-12 w-full border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/60",
				children: "RETURN TO THE HOUSE"
			})
		]
	});
}
function Facet({ label, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-line pt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xs tracking-widest text-gold",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xl text-cream/90",
			children: text
		})]
	});
}
function TrialButton({ face, leaning, active, onPick }) {
	const name = leaning === "protective" ? face.protective : face.shadow;
	const label = leaning === "protective" ? face.protectiveChoice : face.shadowChoice;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onPick,
		className: `border px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${active ? "border-gold bg-rose/20" : "border-gold/35"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-xs tracking-widest text-gold",
			children: name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-2 block text-xl text-cream",
			children: label
		})]
	});
}
function clock(seconds) {
	const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
	return `${Math.floor(safe / 60)}:${(safe % 60).toString().padStart(2, "0")}`;
}
function VoiceBar() {
	const [voice, setVoice] = (0, import_react.useState)({
		score: "enter",
		next: "key",
		playing: false,
		ended: false,
		current: 0,
		duration: 0
	});
	(0, import_react.useEffect)(() => {
		warmVoice();
		return subscribeVoice(setVoice);
	}, []);
	const piece = SCORES[voice.score];
	const label = voice.playing ? piece.playing : voice.ended ? piece.again : voice.current > 0 ? piece.paused : piece.idle;
	const width = voice.duration > 0 ? Math.min(100, voice.current / voice.duration * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-x-0 top-0 z-20 border-b border-gold/25 bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-12 w-full max-w-6xl items-center gap-3 px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: toggleVoice,
				className: "flex min-h-12 min-w-0 flex-1 items-center gap-3 text-left",
				"aria-pressed": voice.playing,
				"aria-label": voice.playing ? `Pause ${piece.title}` : `Play ${piece.title}`,
				children: [
					voice.playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
						className: "size-4 shrink-0 text-gold",
						strokeWidth: 1.5,
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						className: "size-4 shrink-0 text-gold",
						strokeWidth: 1.5,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-display text-xs tracking-widest text-gold",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto shrink-0 text-base tabular-nums text-cream/55",
						children: [clock(voice.current), voice.duration > 0 ? ` / ${clock(voice.duration)}` : ""]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: cycleScore,
				className: "flex min-h-12 shrink-0 items-center gap-1 font-display text-xs tracking-widest text-cream/55",
				"aria-label": `Next piece, ${SCORES[voice.next].title}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, {
					className: "size-4 text-gold",
					strokeWidth: 1.5,
					"aria-hidden": "true"
				}), "NEXT"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-px bg-cream/10",
			role: "progressbar",
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": Math.round(width),
			"aria-label": piece.title,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-px bg-gold",
				style: { width: `${width}%` }
			})
		})]
	});
}
var ICONS = {
	key: KeyRound,
	rose: Flower2,
	ring: Circle,
	pane: Square
};
function GlassChamber({ save, hunger, onChange, onHouse }) {
	const need = stillNeeded(save);
	const ready = readyToChoose(save);
	const act = save.act ? glassAct(save.act) : null;
	const spots = GLASS_OBJECTS.filter((item) => item.top && item.left);
	const offerHunger = Boolean(hunger) && ready && !save.refusedHunger && !save.act;
	function look(id) {
		onChange(lookAt(save, id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: publicUrl("/brand/rose-key.jpg"),
				alt: "An ornate gold and silver key with a rose worked into the bow, resting in darkness as if under glass.",
				className: "block h-auto w-full"
			}), spots.map((spot) => {
				const Icon = ICONS[spot.id];
				const seen = save.visits[spot.id] > 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => look(spot.id),
					"aria-label": `${spot.label}. ${spot.where}`,
					className: `absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 items-center gap-1 border px-2 py-1 ${seen ? "border-gold bg-ink/80" : "border-gold/70 bg-ink/60"}`,
					style: {
						top: spot.top,
						left: spot.left
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-4 text-gold",
						strokeWidth: 1.5,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xs tracking-widest text-gold",
						children: spot.short
					})]
				}, spot.id);
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: "A PROPOSED CHAMBER"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-center font-display text-4xl text-cream",
					children: "Beneath the Glass"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-xl italic text-cream/80",
					children: "Look at the key twice. Look at one other thing. Then your hand can do something specific. None of the three acts is the correct night."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-col gap-2",
					children: GLASS_OBJECTS.map((item) => {
						const Icon = ICONS[item.id];
						const times = save.visits[item.id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => look(item.id),
							className: `w-full border px-4 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.96] ${times > 0 ? "border-gold bg-rose/15" : "border-gold/35"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 font-display text-xs tracking-widest text-gold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "size-4",
										strokeWidth: 1.5,
										"aria-hidden": "true"
									}), times === 0 ? "LOOK" : times === 1 ? "LOOKED ONCE" : "LOOKED AGAIN"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-xl text-cream",
									children: item.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/60",
									children: item.where
								})
							]
						}, item.id);
					})
				}),
				save.notes[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mt-8 border border-gold/40 px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs tracking-widest text-gold",
						children: save.notes[0].title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xl text-cream/90",
						children: save.notes[0].body
					})]
				}) : null,
				need ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-lg italic text-cream/70",
					children: need
				}) : null,
				offerHunger ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "mt-8 border border-gold/30 px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-gold",
							children: "THE ROOM GUESSES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xl text-cream/90",
							children: hunger
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg italic text-cream/60",
							children: "A hunger is not a leash. You can use the guess. You can also tell the room no."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChange(refuseHunger(save)),
							className: "mt-4 min-h-12 w-full border border-gold/40 px-4 py-3 text-left",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: "That is not what I came for"
							})
						})
					]
				}) : null,
				ready && !act ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-center font-display text-2xl text-cream",
						children: "What your hand does"
					}), GLASS_ACTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onChange(chooseAct(save, item.id)),
						className: "w-full border border-gold bg-rose/20 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xl text-cream",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-lg italic text-cream/65",
							children: item.hint
						})]
					}, item.id))]
				}) : null,
				act ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 border border-gold px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-gold",
							children: "THE HOUSE WILL REMEMBER"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xl text-cream",
							children: act.now
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg italic text-gold",
							children: act.later
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChange(reconsiderAct(save)),
							className: "mt-4 min-h-12 w-full border border-gold/40 px-4 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: act.takeBack
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/60",
								children: "You may choose differently. The change is kept."
							})]
						})
					]
				}) : null,
				save.notes.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 flex flex-col gap-3",
					children: save.notes.slice(1).map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-line pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-gold",
							children: note.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-lg text-cream/75",
							children: note.body
						})]
					}, note.id))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onHouse,
					className: "mt-8 min-h-12 w-full border border-gold/25 px-4 py-3 font-display text-xs tracking-widest text-cream/60",
					children: "RETURN TO THE HOUSE"
				})
			]
		})]
	});
}
function Worlds({ save, onChange, onHouse }) {
	const world = save.open ? worldById(save.open) : null;
	const chosen = world ? choiceIn(world, save.chosen[world.id]) : null;
	if (!world) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl("/brand/invitation.png"),
			alt: "The Veyloryth invitation: a gold monogram, an open door, and a company waiting under a moon.",
			className: "block h-auto w-full bg-ink object-contain"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: "THE THRESHOLD"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl text-cream",
					children: "Different doors. One world."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-xl italic text-cream/80",
					children: "The worlds remember who opened them. Stories with teeth. Beauty with consequences. Desire with meaning."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-lg text-cream/75",
					children: "Five nights. Each one keeps the specific thing you did. None of them is the correct personality. You may choose differently next time."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: STORY_WORLDS.map((item) => {
						const kept = choiceIn(item, save.chosen[item.id]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChange({
								...save,
								open: item.id
							}),
							className: "w-full border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs tracking-widest text-gold",
									children: item.kicker
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-2xl text-cream",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-lg italic text-cream/70",
									children: kept ? kept.later : item.promise
								})
							]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center font-display text-lg text-gold",
					children: "I create the lock. You become the key."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onHouse,
					className: "mt-6 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
					children: "RETURN TO THE HOUSE"
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh w-full max-w-3xl flex-col pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl(world.plate),
			alt: world.alt,
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: world.kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl text-cream",
					children: world.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl leading-relaxed text-cream/90",
					children: world.prose
				}),
				chosen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 border border-gold/40 bg-rose/15 px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-gold",
							children: "THE HOUSE KEEPS THIS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xl text-cream",
							children: chosen.now
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg italic text-cream/70",
							children: chosen.later
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const chosenNext = { ...save.chosen };
								delete chosenNext[world.id];
								onChange({
									open: world.id,
									chosen: chosenNext
								});
							},
							className: "mt-5 min-h-12 w-full border border-gold/40 px-4 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xl text-cream",
								children: "Choose differently"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-lg italic text-cream/65",
								children: "The first act stays in the telling until you replace it."
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: world.choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onChange({
							open: world.id,
							chosen: {
								...save.chosen,
								[world.id]: choice.id
							}
						}),
						className: "border border-gold/40 px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkGlyph, { mark: choice.mark }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-xl text-cream",
							children: choice.label
						})]
					}, choice.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onChange({
						...save,
						open: null
					}),
					className: "mt-6 min-h-12 w-full border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
					children: "THE OTHER DOORS"
				})
			]
		})]
	});
}
var DIARY = /* @__PURE__ */ new Set([
	"chronicle",
	"gulf",
	"paradise",
	"trench",
	"margin"
]);
function hungerLine(valueName, named) {
	if (valueName) {
		const face = VALUE_ARCHETYPES.find((item) => item.name === valueName);
		if (face) return face.hunger;
	}
	if (named === "veiled") return VEILED.hunger;
	if (named) return NAMES[named].hunger;
	return null;
}
function StoryApp() {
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
	const passageId = save?.passageId;
	const lily = save?.flags.lily;
	(0, import_react.useEffect)(() => {
		Promise.resolve(useStory.persist.rehydrate());
	}, []);
	(0, import_react.useEffect)(() => {
		const inDiary = Boolean(lily) || (passageId ? DIARY.has(passageId) : false);
		if (screen === "glass") {
			cueScore("door");
			return;
		}
		if (screen === "road" || screen === "seal") {
			cueScore("page");
			return;
		}
		if (!ageOk || screen !== "read" && screen !== "end") {
			cueScore("enter");
			return;
		}
		cueScore(inDiary ? "page" : "velvet");
	}, [
		ageOk,
		screen,
		passageId,
		lily
	]);
	if (!invited) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invite, { onEnter: acceptInvite })
	})] });
	if (!ageOk) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { onEnter: acceptAge })
	})] });
	if (screen === "house") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
			mirror,
			gateTouch,
			whispersStarted: Boolean(save),
			roadStarted: Boolean(road && (road.history.length > 0 || road.endingId)),
			onTouch: touchGate,
			onWhispers: openWhispers,
			onMirror: openMirror,
			onRoad: openRoad,
			sealNote: seal ? sealChoice(seal)?.consequence ?? null : null,
			onSeal: openSeal,
			worldsKept: Object.values(worlds?.chosen ?? {}).filter(Boolean).length,
			onWorlds: openWorlds,
			valueNote: valueRoute ? `${valueRoute.name} · ${valueRoute.faction}. ${valueRoute.reflection}` : null,
			onValues: openValues,
			glassNote: glassHouseLine(glass),
			onGlass: openGlass
		})
	})] });
	if (screen === "mirror") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mirror, {
			onAccept: acceptMirror,
			onPass: toHouse
		})
	})] });
	if (screen === "values") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueMirror, {
			onAccept: acceptValue,
			onHouse: toHouse
		})
	})] });
	if (screen === "glass") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassChamber, {
			save: glass ?? freshGlass(),
			hunger: hungerLine(valueRoute?.name ?? null, named),
			onChange: setGlass,
			onHouse: toHouse
		})
	})] });
	if (screen === "worlds") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Worlds, {
			save: worlds ?? freshWorlds(),
			onChange: setWorlds,
			onHouse: toHouse
		})
	})] });
	if (screen === "seal") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, {
			save: seal ?? freshSeal(),
			onChange: setSeal,
			onHouse: toHouse
		})
	})] });
	if (screen === "road") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Road, {
			save: road ?? freshRoad(),
			onChange: setRoad,
			onHouse: toHouse
		})
	})] });
	let screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
		save,
		named,
		onBegin: begin,
		onContinue: continueTale,
		onName: openNaming,
		onHouse: toHouse
	});
	if (screen === "name") screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Naming, {
		onDone: keepName,
		onCover: toCover
	});
	else if (screen === "read" && save) screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reader, {
		save,
		journalOpen,
		onChoose: choose,
		onReconsider: reconsider,
		onKeep: keepNight,
		onCover: toCover,
		onJournal: setJournal
	});
	else if (screen === "end" && save) screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ending, {
		save,
		onCover: toCover,
		onReread: openDawn,
		onAgain: begin,
		onResume: resume
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-14",
		children: screenNode
	})] });
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryApp, {});
}
//#endregion
export { Home as component };
