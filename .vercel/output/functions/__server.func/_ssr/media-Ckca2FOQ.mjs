import { s as previewPathPrefix } from "./router-DeWqBRWj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-Ckca2FOQ.js
/** Public asset path, including the preview host's port prefix when one exists. */
function publicUrl(path) {
	if (typeof window === "undefined") return path;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? `${prefix}${path}` : path;
}
//#endregion
export { publicUrl as t };
