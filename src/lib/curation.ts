/**
 * Legacy seeded rows that should no longer be shown on the site.
 *
 * The Supabase table is protected by insert/select-only RLS policies, so old
 * seed rows cannot be deleted from the client. Instead they are filtered out
 * everywhere posts are read, leaving only the current trending AI videos
 * (YouTube + Instagram Reels) and genuine community submissions.
 *
 * This set holds every curated row that has been rotated out: the scratch
 * probe row, the older random-suffix seed rows, and yesterday's (Dec 27)
 * 15 curated clean-slug rows.
 */
export const LEGACY_SLUGS: ReadonlySet<string> = new Set([
  // Scratch row created while probing RLS write access.
  "zz-scratch-test-xyz123",
  // Older random-suffix seed rows.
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
  // Yesterday's (Dec 27, 2026) 15 curated clean-slug rows, rotated out.
  "world-cup-2026-ai-football-movie",
  "ai-miniature-miami-wave-higgsfield-reel",
  "brainrot-rap-party-tunes-ai-music-video",
  "papasito-ai-cartoon-dad-and-toddler",
  "age-of-beyond-ai-sci-fi-short",
  "live-action-dragon-ball-z-ai-selfie-reel",
  "valhalla-calling-ragal-ironbull-ai-music-video",
  "portal-door-fantasy-world-seedance-reel",
  "forgotten-soldier-ai-action-movie",
  "dreamina-ai-kittens-park-photoshoot-reel",
  "gods-dont-give-gifts-ai-film-trailer",
  "ai-christmas-romcom-boyfriend-at-door-reel",
  "sheru-loves-tara-ai-lion-love-story",
  "granny-spills-decompress-ai-grandma-reel",
  "sora-2-daniel-tiger-ai-meme-short",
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
  "bro-fisherman-ai-cat-reel": "/ig/bro-fisherman-ai-cat-reel.jpg",
  "runway-happywan-new-year-ai-reel": "/ig/runway-happywan-new-year-ai-reel.jpg",
  "little-kittens-hero-ai-reel": "/ig/little-kittens-hero-ai-reel.jpg",
  "marriage-or-single-life-ai-higgsfield-reel":
    "/ig/marriage-or-single-life-ai-higgsfield-reel.jpg",
  "dad-gets-first-bite-ai-higgsfield-reel":
    "/ig/dad-gets-first-bite-ai-higgsfield-reel.jpg",
  "opus-5-6-blender-ai-game-race-reel":
    "/ig/opus-5-6-blender-ai-game-race-reel.jpg",
  "higgsfield-mcp-3-0-ai-film-reel": "/ig/higgsfield-mcp-3-0-ai-film-reel.jpg",
};
