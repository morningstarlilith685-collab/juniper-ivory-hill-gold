import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, c as Heart, d as BookOpen, i as SkipForward, l as Eye, n as Undo2, o as Pause, s as KeyRound, t as X, u as Crown } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-C519A0vy.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DN8mqrAP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Public asset path, including the preview host's port prefix when one exists. */
function publicUrl(path) {
	if (typeof window === "undefined") return path;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? `${prefix}${path}` : path;
}
var SCORES = {
	door: {
		src: "/enter-veyloryth.mp3",
		title: "Enter Veyloryth",
		idle: "HEAR THE DOOR",
		playing: "THE DOOR IS SPEAKING",
		paused: "THE DOOR WAITS",
		again: "HEAR IT AGAIN"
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
	}
};
var ORDER = [
	"door",
	"velvet",
	"page"
];
var audio = null;
var active = "door";
var suggested = "door";
var pinned = false;
var wants = false;
var listeners = /* @__PURE__ */ new Set();
function playingNow() {
	return Boolean(audio && !audio.paused && !audio.ended);
}
function snap() {
	const a = audio;
	const duration = a && Number.isFinite(a.duration) ? a.duration : 0;
	const next = ORDER[(ORDER.indexOf(active) + 1) % ORDER.length] ?? "velvet";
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
	const next = ORDER[(ORDER.indexOf(from) + 1) % ORDER.length] ?? "velvet";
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
var STATS = [
	"trust",
	"desire",
	"loyalty",
	"fear"
];
var CAST = {
	seraphine: {
		name: "Lady Seraphine Vale",
		title: "Locks the door from her side",
		line: "Warmth, worn like a decision. The city once kept a name she loved and left her only the handwriting.",
		want: "One true secret, kept where no invoice can reach it.",
		subject: "She",
		object: "her"
	},
	cassian: {
		name: "Cassian Thorne",
		title: "Archivist of what he stole",
		line: "Ink to the wrist. He numbered your past, hid the page, and has not been brave enough to open the drawer.",
		want: "To stop being the only one who knows he signed the margin.",
		subject: "He",
		object: "him"
	},
	mar: {
		name: "Marcellus Quinn",
		title: "Sent to deliver you unnamed",
		line: "He laughs first. The knife arrives as a compliment, and the laugh is starting to mean what he was not paid for.",
		want: "One night he can mean, even though the court is paying him not to.",
		subject: "He",
		object: "him"
	}
};
var NIGHT_STEPS = [
	"door",
	"greeting",
	"whisper",
	"second",
	"bargain",
	"night",
	"dawn",
	"threshold",
	"archive",
	"leyveil",
	"eclipse",
	"vow",
	"chronicle",
	"gulf",
	"paradise",
	"trench",
	"margin"
];
function emptyBonds() {
	const zero = {
		trust: 0,
		desire: 0,
		loyalty: 0,
		fear: 0
	};
	return {
		seraphine: { ...zero },
		cassian: { ...zero },
		mar: { ...zero }
	};
}
function freshSave() {
	return {
		passageId: "door",
		flags: {},
		bonds: emptyBonds(),
		echoes: [],
		met: [],
		history: [],
		finished: false
	};
}
function clamp(n) {
	return Math.max(0, Math.min(10, n));
}
function shift(bonds, id, delta) {
	const current = bonds[id];
	const next = { ...current };
	for (const stat of STATS) {
		if (delta[stat] == null) continue;
		next[stat] = clamp(current[stat] + (delta[stat] ?? 0));
	}
	return {
		...bonds,
		[id]: next
	};
}
function primaryOf(arrival) {
	if (arrival === "received") return "seraphine";
	if (arrival === "uninvited") return "cassian";
	if (arrival === "named") return "mar";
	return null;
}
var THIRD = {
	seraphine: "mar",
	cassian: "seraphine",
	mar: "cassian"
};
function secondOf(flags) {
	const primary = primaryOf(flags.arrival);
	if (!primary || !flags.memory) return null;
	const want = {
		seeker: "cassian",
		warded: "seraphine",
		asked: "mar"
	}[flags.memory];
	if (want !== primary) return want;
	return THIRD[primary];
}
function progressOf(id) {
	const index = NIGHT_STEPS.indexOf(id);
	if (index < 0) return 0;
	return (index + 1) / NIGHT_STEPS.length;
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
/** What this person is holding, in the order you gave it to them. */
function remembers(id, flags) {
	return [
		earlyHold(id, flags),
		memoryNote(id, flags),
		stanceNote(id, flags),
		lateHold(id, flags),
		worldHold(id, flags),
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
	blocks: () => [
		kicker("Prologue"),
		title("The Open Door"),
		plate("/brand/rose-door.jpg", "A black door of gold roses, split by a line of light, with a keyhole at its heart.", "A FINGER'S WIDTH OF GOLD"),
		prose("The rain in Veyloryth does not fall so much as it negotiates. It beads on black iron, hesitates on the roses, and refuses to touch the door."),
		prose("The door is open. Not wide. A finger’s width of gold light, and in that width a keyhole shaped like a promise. Beyond it, spires are awake under a moon that has no interest in setting."),
		letter("I create the lock. You become the key."),
		hush("Say the house like a locked door. It turns the key. The velvet does not burn."),
		prose("Your name is already on the inside of the card. You did not write it. You arrived with a past you cannot fully carry and cannot put down. The house has opinions about which one you try. So will the person who answers. They keep the order of things, and they will not let you pretend, later, that the order was different.")
	],
	choices: () => [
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
			prose("“Tell me what you are, before it does the same to you.”")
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
			next: "leyveil"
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
			next: "leyveil"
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
			next: "leyveil"
		}
	]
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
			prose("“Claim it, or leave it, or say him,” Elian says. “I will not choose for you. I have already chosen to be here when you do. He has been in that glass because someone loved him and then tried to make a secret of it. Secrets in Leyveil do not die. They pulse.”")
		];
	},
	choices: () => [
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
	leyveil,
	eclipse,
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
var useStory = create()(persist((set, get) => ({
	ageOk: false,
	screen: "gate",
	save: null,
	journalOpen: false,
	acceptAge: () => set({
		ageOk: true,
		screen: "cover"
	}),
	begin: () => set({
		screen: "read",
		journalOpen: false,
		save: freshSave()
	}),
	continueTale: () => {
		const save = get().save;
		if (!save) {
			set({
				screen: "read",
				journalOpen: false,
				save: freshSave()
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
	setJournal: (open) => set({ journalOpen: open })
}), {
	name: "veyloryth-whispers-v1",
	skipHydration: true,
	partialize: (state) => ({
		ageOk: state.ageOk,
		screen: state.screen,
		save: state.save
	})
}));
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
function Cover({ save, onBegin, onContinue }) {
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col gap-3",
					children: confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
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
					}) : null] })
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
				playsInline: true,
				preload: "metadata",
				muted: true,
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
function clock(seconds) {
	const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
	return `${Math.floor(safe / 60)}:${(safe % 60).toString().padStart(2, "0")}`;
}
function VoiceBar() {
	const [voice, setVoice] = (0, import_react.useState)({
		score: "door",
		next: "velvet",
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
var DIARY = /* @__PURE__ */ new Set([
	"chronicle",
	"gulf",
	"paradise",
	"trench",
	"margin"
]);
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
	const setJournal = useStory((state) => state.setJournal);
	const passageId = save?.passageId;
	const lily = save?.flags.lily;
	(0, import_react.useEffect)(() => {
		Promise.resolve(useStory.persist.rehydrate());
	}, []);
	(0, import_react.useEffect)(() => {
		const inDiary = Boolean(lily) || (passageId ? DIARY.has(passageId) : false);
		if (!ageOk || screen !== "read" && screen !== "end") {
			cueScore("door");
			return;
		}
		cueScore(inDiary ? "page" : "velvet");
	}, [
		ageOk,
		screen,
		passageId,
		lily
	]);
	if (!ageOk) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, { onEnter: acceptAge });
	let screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
		save,
		onBegin: begin,
		onContinue: continueTale
	});
	if (screen === "read" && save) screenNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reader, {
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
