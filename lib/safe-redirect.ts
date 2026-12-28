// Placeholder origin: only used to see whether a path would leave the site.
const BASE = "http://internal.invalid";

/** Returns the path if it stays on this site, otherwise "/". */
export function safeRedirectPath(path: string | null) {
  if (!path?.startsWith("/")) return "/";
  try {
    // Parsed like a browser would, which catches "//evil.com" and "/\evil.com".
    const url = new URL(path, BASE);
    // Dot segments can leave a leading "//", which would point to another host.
    if (url.origin !== BASE || url.pathname.startsWith("//")) return "/";
    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}
