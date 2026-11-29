import { previewPathPrefix } from "@/lib/preview-path-prefix";

/** Public asset path, including the preview host's port prefix when one exists. */
export function publicUrl(path: string): string {
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
  return prefix ? `${prefix}${path}` : path;
}
