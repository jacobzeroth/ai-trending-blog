import { INSTAGRAM_THUMBNAILS } from "./curation";

/**
 * Turn a title into a URL-friendly slug.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70);
}

/**
 * Create a unique slug by appending a short random suffix.
 */
export function makeSlug(title: string): string {
  const base = slugify(title) || "post";
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base}-${suffix}`;
}

/**
 * Extract a YouTube video id from common URL shapes.
 */
export function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return u.pathname.slice(1).split("/")[0] || null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const shorts = u.pathname.match(/^\/shorts\/([^/?#]+)/);
      if (shorts) return shorts[1];
      const embed = u.pathname.match(/^\/embed\/([^/?#]+)/);
      if (embed) return embed[1];
    }
    return null;
  } catch {
    return null;
  }
}

const IG_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
  "instagr.am",
]);

/**
 * Extract an Instagram shortcode from public reel / p / tv URLs, including
 * user-scoped forms (/<username>/reel/<code>/).
 */
export function getInstagramCode(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (!IG_HOSTS.has(u.hostname.toLowerCase())) return null;
    const match = u.pathname.match(
      /^\/(?:[A-Za-z0-9._]+\/)?(?:reel|reels|p|tv)\/([A-Za-z0-9_-]{5,20})(?:\/|$)/
    );
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export type VideoPlatform = "youtube" | "instagram" | "other";

export function getVideoPlatform(url: string): VideoPlatform {
  if (getYouTubeId(url)) return "youtube";
  if (getInstagramCode(url)) return "instagram";
  return "other";
}

export function getPlatformLabel(url: string): string {
  const platform = getVideoPlatform(url);
  if (platform === "youtube") return "YouTube";
  if (platform === "instagram") return "Instagram Reel";
  return "External video";
}

/**
 * Embed URL for an Instagram Reel / post (official embed page, no script needed).
 * Regular posts use /p/<code>/embed/; everything else uses /reel/<code>/embed/.
 */
export function getInstagramEmbedUrl(url: string): string | null {
  const code = getInstagramCode(url);
  if (!code) return null;
  let pathname = "";
  try {
    pathname = new URL(url).pathname;
  } catch {
    return null;
  }
  const isFeedPost = /^\/(?:[^/]+\/)?(?:p|tv)\//.test(pathname);
  return isFeedPost
    ? `https://www.instagram.com/p/${code}/embed/`
    : `https://www.instagram.com/reel/${code}/embed/`;
}

/**
 * Thumbnail URL for a post's video (YouTube thumbnail, or the locally cached
 * Instagram Reel cover when a slug is provided).
 */
export function getVideoThumbnail(
  videoUrl: string,
  slug?: string | null
): string | null {
  const id = getYouTubeId(videoUrl);
  if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  if (slug && getInstagramCode(videoUrl)) {
    return INSTAGRAM_THUMBNAILS[slug] ?? null;
  }
  return null;
}

/**
 * Domain of an external link, e.g. "youtube.com".
 */
export function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "external site";
  }
}

/**
 * Human friendly date.
 */
export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

/**
 * Accepts a full URL (http/https) only.
 */
export function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Pick a deterministic gradient for a title (used when there is no thumbnail).
 */
const GRADIENTS = [
  "linear-gradient(135deg, #16224a 0%, #0e5e63 100%)",
  "linear-gradient(135deg, #2a1745 0%, #6b2347 100%)",
  "linear-gradient(135deg, #0e3433 0%, #0c5f78 100%)",
  "linear-gradient(135deg, #1b1746 0%, #45207a 100%)",
  "linear-gradient(135deg, #33240c 0%, #8a6915 100%)",
  "linear-gradient(135deg, #0b1f3f 0%, #1c3f9e 100%)",
];

export function gradientFor(text: string): string {
  let sum = 0;
  for (let i = 0; i < text.length; i++) sum += text.charCodeAt(i);
  return GRADIENTS[sum % GRADIENTS.length];
}

/**
 * Normalize a comma-separated tag string into a clean array.
 */
export function parseTags(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(",")) {
    const t = part.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 30);
    if (t && !seen.has(t)) {
      seen.add(t);
      out.push(t);
    }
  }
  return out;
}
