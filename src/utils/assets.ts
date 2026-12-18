import { ASSET_ORIGIN } from "../config/site";

/** Resolve a "/wp-content/…" path against the configured asset origin. Full URLs pass through. */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  // Only WordPress media follows ASSET_ORIGIN; this site's own files (e.g. /story/, /events/) stay on its base path.
  if (!p.startsWith("/wp-content/")) return `${(import.meta.env.BASE_URL || "/").replace(/\/$/, "")}${p}`;
  return `${ASSET_ORIGIN}${p}`;
}

/** Rewrite every root-relative /wp-content/ reference inside an HTML string (src, srcset, href). */
export function resolveHtmlAssets(html: string): string {
  return html.replace(/(^|[\s"',(])\/wp-content\//g, `$1${ASSET_ORIGIN}/wp-content/`);
}
