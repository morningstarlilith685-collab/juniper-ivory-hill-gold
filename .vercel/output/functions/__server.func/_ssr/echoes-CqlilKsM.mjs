import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as DESCRIPTION$2 } from "./router-DeWqBRWj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/echoes-CqlilKsM.js
var import_jsx_runtime = require_jsx_runtime();
function EchoesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-svh w-full max-w-xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-crest text-gold",
				children: "HOW IT WORKS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl text-cream",
				children: "Where every decision leaves an echo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xl leading-relaxed text-cream/90",
				children: DESCRIPTION$2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg leading-relaxed text-cream/75",
				children: "An echo is the act, not a verdict. Knock, lie, conceal a name, or carry a path through the door. The next scene can quote it. Leaving the house does not erase it. Nothing here is a personality test."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/discover",
				className: "mt-10 flex min-h-12 items-center justify-center border border-gold/30 font-display text-xs tracking-widest text-cream",
				children: "BACK TO THE HOUSE PAGE"
			})
		]
	});
}
//#endregion
export { EchoesPage as component };
