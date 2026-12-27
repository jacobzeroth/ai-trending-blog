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

/**
 * Thumbnail URL for a post's video (YouTube thumbnail when possible).
 */
export function getVideoThumbnail(videoUrl: string): string | null {
  const id = getYouTubeId(videoUrl);
  if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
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
  "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
  "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
  "linear-gradient(135deg, #0f766e 0%, #22d3ee 100%)",
  "linear-gradient(135deg, #1d4ed8 0%, #8b5cf6 100%)",
  "linear-gradient(135deg, #0e7490 0%, #2563eb 100%)",
  "linear-gradient(135deg, #4338ca 0%, #0ea5e9 100%)",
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
