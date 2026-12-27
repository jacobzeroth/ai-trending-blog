/**
 * Legacy seeded rows that should no longer be shown on the site.
 *
 * The Supabase table is protected by insert/select-only RLS policies, so old
 * seed rows cannot be deleted from the client. Instead they are filtered out
 * everywhere posts are read, leaving only the current trending AI videos
 * (YouTube + Instagram Reels) and genuine community submissions.
 */
export const LEGACY_SLUGS: ReadonlySet<string> = new Set([
  "world-cup-2026-the-ai-football-movie-vv4da",
  "leviathan-ai-short-film-k7f2a",
  "a-little-ponys-big-heart-p3m9x",
  "eugenia-viral-ai-short-film-q8w2e",
  "his-girlfriend-saw-who-he-helped-plane-r5t6y",
  "surreal-ai-film-where-heart-finds-peace-z1x2c",
  "huss-huss-huss-explained-q8w2e",
  "huss-huss-huss-free-method-r5t6y",
  "huss-huss-huss-paid-method-z1x2c",
  "top-5-ai-tools-huss-q8w2e",
  // Scratch row created while probing RLS write access.
  "zz-scratch-test-xyz123",
]);

export function isLegacySlug(slug: string | null | undefined): boolean {
  return Boolean(slug && LEGACY_SLUGS.has(slug));
}

/**
 * Locally cached cover images for Instagram Reels.
 * Instagram CDN thumbnail URLs are signed and expire, so the covers were
 * downloaded once to /public/ig/<slug>.jpg and are served from our own domain.
 */
export const INSTAGRAM_THUMBNAILS: Readonly<Record<string, string>> = {
  "ai-miniature-miami-wave-higgsfield-reel":
    "/ig/ai-miniature-miami-wave-higgsfield-reel.jpg",
  "papasito-ai-cartoon-dad-and-toddler":
    "/ig/papasito-ai-cartoon-dad-and-toddler.jpg",
  "live-action-dragon-ball-z-ai-selfie-reel":
    "/ig/live-action-dragon-ball-z-ai-selfie-reel.jpg",
  "granny-spills-decompress-ai-grandma-reel":
    "/ig/granny-spills-decompress-ai-grandma-reel.jpg",
  "ai-christmas-romcom-boyfriend-at-door-reel":
    "/ig/ai-christmas-romcom-boyfriend-at-door-reel.jpg",
  "dreamina-ai-kittens-park-photoshoot-reel":
    "/ig/dreamina-ai-kittens-park-photoshoot-reel.jpg",
  "portal-door-fantasy-world-seedance-reel":
    "/ig/portal-door-fantasy-world-seedance-reel.jpg",
};
