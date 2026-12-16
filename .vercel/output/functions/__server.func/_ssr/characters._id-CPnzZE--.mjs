import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as CAST, i as Route$2 } from "./router-DeWqBRWj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/characters._id-CPnzZE--.js
var import_jsx_runtime = require_jsx_runtime();
function CharacterPage() {
	const { id } = Route$2.useLoaderData();
	const person = CAST[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-crest text-gold",
				children: "WHISPERS AT VEYLORYTH"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl text-cream",
				children: person.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xl italic text-rose",
				children: person.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xl leading-relaxed text-cream/90",
				children: person.line
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg leading-relaxed text-cream/75",
				children: person.want
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-lg leading-relaxed text-cream/70",
				children: [
					"This is a character in a choice-driven M/M dark romance. What ",
					person.subject.toLowerCase(),
					" remembers depends on what you do, not on a correct way to want ",
					person.object,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-10 flex min-h-12 items-center justify-center border border-gold bg-rose/30 font-display text-sm tracking-widest text-cream",
				children: "ENTER THE NIGHT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/discover",
				className: "mt-3 flex min-h-12 items-center justify-center border border-gold/30 font-display text-xs tracking-widest text-cream/70",
				children: "BACK TO THE HOUSE PAGE"
			})
		]
	});
}
//#endregion
export { CharacterPage as component };
