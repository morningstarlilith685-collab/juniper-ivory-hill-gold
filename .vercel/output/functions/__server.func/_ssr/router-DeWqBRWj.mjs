import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, q as notFound, v as createRootRoute, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/types-_wGoChJc.js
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
	"entry",
	"entry-hand",
	"entry-after",
	"entry-revise",
	"leyveil",
	"eclipse",
	"ember",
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
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-DeWqBRWj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-DDNdYoW3.css";
var TITLE$3 = "Veyloryth: Cinematic M/M Interactive Stories & Dark Romance";
var DESCRIPTION$3 = "Step into Veyloryth — choice-driven M/M interactive stories of dark romance, sensual tension, and emotional intensity. Your decisions leave echoes.";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: TITLE$3 },
			{
				name: "description",
				content: DESCRIPTION$3
			},
			{
				name: "theme-color",
				content: "#0c0a09"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$5 = () => import("./routes-ForW-O-k.mjs");
var Route$5 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var PAGE_TITLE = "Veyloryth: Cinematic M/M Interactive Stories & Dark Romance";
var PAGE_DESCRIPTION = "Step into Veyloryth — choice-driven M/M interactive stories of dark romance, sensual tension, and emotional intensity. Your decisions leave echoes.";
var FAQS = [
	{
		q: "What is the best way to describe Veyloryth?",
		a: "Veyloryth is a dark romance interactive story: cinematic M/M fiction where a choice changes what the house remembers. It is a visual novel in feeling, and a branching story in structure."
	},
	{
		q: "Is Veyloryth an M/M visual novel?",
		a: "Yes. The open nights are choice-based M/M narratives. Some readers look for this as BL or yaoi. The house itself says M/M, dark romance, and interactive fiction."
	},
	{
		q: "Do choices matter, or is it only flavor text?",
		a: "Choices are specific acts. The night keeps them as echoes: who you protected, what you told, what you refused. It does not grade your personality."
	},
	{
		q: "What is a good dark romance interactive story with emotional depth?",
		a: "Veyloryth is a cinematic M/M interactive story: dark romance, sensual tension, and choices that leave echoes. It is closer to a visual novel than a puzzle, and the open nights are free."
	},
	{
		q: "Is Veyloryth free, and who is it for?",
		a: "The nights you can enter are free. Veyloryth is an 18+ experience. Nothing is sold to unlock the decent ending, and scenes are not interrupted by advertisements."
	}
];
var $$splitComponentImporter$4 = () => import("./discover-B-pDAs1V.mjs");
var Route$4 = createFileRoute("/discover")({
	head: () => ({ meta: [
		{ title: PAGE_TITLE },
		{
			name: "description",
			content: PAGE_DESCRIPTION
		},
		{
			property: "og:title",
			content: PAGE_TITLE
		},
		{
			property: "og:description",
			content: PAGE_DESCRIPTION
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var DESCRIPTION$2 = "In Veyloryth, a choice becomes an echo. The house remembers who you protected, what you told, and what you refused. You may choose differently next time.";
var $$splitComponentImporter$3 = () => import("./echoes-CqlilKsM.mjs");
var TITLE$2 = "How Choices Echo — Veyloryth";
var Route$3 = createFileRoute("/echoes")({
	head: () => ({ meta: [
		{ title: TITLE$2 },
		{
			name: "description",
			content: DESCRIPTION$2
		},
		{
			property: "og:title",
			content: TITLE$2
		},
		{
			property: "og:description",
			content: DESCRIPTION$2
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./characters._id-CPnzZE--.mjs");
var IDS = [
	"seraphine",
	"cassian",
	"mar"
];
var Route$2 = createFileRoute("/characters/$id")({
	loader: ({ params }) => {
		if (!IDS.includes(params.id)) throw notFound();
		return { id: params.id };
	},
	head: ({ loaderData }) => {
		const person = loaderData ? CAST[loaderData.id] : null;
		const title = person ? `${person.name} — Veyloryth` : "Veyloryth";
		const description = person ? `${person.name}. ${person.line} ${person.want}` : "A character in Veyloryth.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var DESCRIPTION$1 = "In this M/M interactive story episode, a charged encounter under moonlight tests the boundary between vulnerability and desire. Your choices determine whether the tension remains unspoken or ignites into something darker and more intimate.";
var $$splitComponentImporter$1 = () => import("./stories.echo-CNTR3Z4p.mjs");
var TITLE$1 = "The Echo of the First Touch — Veyloryth";
var Route$1 = createFileRoute("/stories/echo")({
	head: () => ({ meta: [
		{ title: TITLE$1 },
		{
			name: "description",
			content: DESCRIPTION$1
		},
		{
			property: "og:title",
			content: TITLE$1
		},
		{
			property: "og:description",
			content: DESCRIPTION$1
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var DESCRIPTION = "A supernatural temptation unfolds in a luxurious, shadowed space. One man offers devotion; the other offers surrender. Every decision leaves an echo that reshapes the relationship.";
var $$splitComponentImporter = () => import("./stories.shadows-C8eUuXBa.mjs");
var TITLE = "Shadows That Remember — Veyloryth";
var Route = createFileRoute("/stories/shadows")({
	head: () => ({ meta: [
		{ title: TITLE },
		{
			name: "description",
			content: DESCRIPTION
		},
		{
			property: "og:title",
			content: TITLE
		},
		{
			property: "og:description",
			content: DESCRIPTION
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	DiscoverRoute: Route$4.update({
		id: "/discover",
		path: "/discover",
		getParentRoute: () => Route$6
	}),
	EchoesRoute: Route$3.update({
		id: "/echoes",
		path: "/echoes",
		getParentRoute: () => Route$6
	}),
	CharactersIdRoute: Route$2.update({
		id: "/characters/$id",
		path: "/characters/$id",
		getParentRoute: () => Route$6
	}),
	StoriesEchoRoute: Route$1.update({
		id: "/stories/echo",
		path: "/stories/echo",
		getParentRoute: () => Route$6
	}),
	StoriesShadowsRoute: Route.update({
		id: "/stories/shadows",
		path: "/stories/shadows",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { DESCRIPTION$2 as a, CAST as c, primaryOf as d, progressOf as f, Route$2 as i, STATS as l, shift as m, DESCRIPTION as n, FAQS as o, secondOf as p, DESCRIPTION$1 as r, previewPathPrefix as s, router_exports as t, freshSave as u };
