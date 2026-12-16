import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as publicUrl } from "./media-Ckca2FOQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/episode-page-CyMltIRG.js
var import_jsx_runtime = require_jsx_runtime();
function EpisodePage({ kicker, title, night, image, alt, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-3xl pb-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: publicUrl(image),
			alt,
			className: "block h-auto w-full"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto w-full max-w-xl px-5 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-xs tracking-crest text-gold",
					children: kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-4xl leading-tight text-cream",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-center text-lg italic text-rose",
					children: ["Played as ", night]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xl leading-relaxed text-cream/90",
					children: body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-10 flex min-h-12 w-full items-center justify-center border border-gold bg-rose/30 px-4 py-3 font-display text-sm tracking-widest text-cream",
					children: "ENTER THE NIGHT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/discover",
					className: "mt-3 flex min-h-12 w-full items-center justify-center border border-gold/30 px-4 py-3 font-display text-xs tracking-widest text-cream/70",
					children: "BACK TO THE HOUSE PAGE"
				})
			]
		})]
	});
}
//#endregion
export { EpisodePage as t };
