import type { Guide } from "./guide-types";

// Per-post making-of guides for the curated trending AI videos.
// Each entry lives in its own file under ./guide-entries/<slug>.ts.
import aizenYhwach from "./guide-entries/aizen-vs-yhwach-ai-bleach-fight";
import benViltrum from "./guide-entries/ben-10-vs-viltrum-ai-anime-crossover";
import broFisherman from "./guide-entries/bro-fisherman-ai-cat-reel";
import brolyCell from "./guide-entries/broly-vs-perfect-cell-ai-dbz-fight";
import dadFirstBite from "./guide-entries/dad-gets-first-bite-ai-higgsfield-reel";
import higgsfieldMcp from "./guide-entries/higgsfield-mcp-3-0-ai-film-reel";
import kittensHero from "./guide-entries/little-kittens-hero-ai-reel";
import marriageSingle from "./guide-entries/marriage-or-single-life-ai-higgsfield-reel";
import opusRace from "./guide-entries/opus-5-6-blender-ai-game-race-reel";
import painMuzan from "./guide-entries/pain-vs-muzan-ai-anime-fight";
import runwayHappywan from "./guide-entries/runway-happywan-new-year-ai-reel";
import sfVsMk from "./guide-entries/street-fighter-vs-mortal-kombat-ai-short";
import theFall from "./guide-entries/the-fall-2026-ai-sci-fi-short-film";
import yujiroSaitama from "./guide-entries/yujiro-vs-saitama-ai-fan-animation";
import zoroKaiju from "./guide-entries/zoro-vs-kaiju-no-8-ai-fan-animation";

export type { Guide };

/**
 * Built-in step-by-step guides, keyed by post slug.
 * The database table does not have howto_free / howto_paid / tools columns,
 * so the guides live in code and are merged with any DB values that exist.
 */
export const GUIDES: Record<string, Guide> = {
  "aizen-vs-yhwach-ai-bleach-fight": aizenYhwach,
  "ben-10-vs-viltrum-ai-anime-crossover": benViltrum,
  "bro-fisherman-ai-cat-reel": broFisherman,
  "broly-vs-perfect-cell-ai-dbz-fight": brolyCell,
  "dad-gets-first-bite-ai-higgsfield-reel": dadFirstBite,
  "higgsfield-mcp-3-0-ai-film-reel": higgsfieldMcp,
  "little-kittens-hero-ai-reel": kittensHero,
  "marriage-or-single-life-ai-higgsfield-reel": marriageSingle,
  "opus-5-6-blender-ai-game-race-reel": opusRace,
  "pain-vs-muzan-ai-anime-fight": painMuzan,
  "runway-happywan-new-year-ai-reel": runwayHappywan,
  "street-fighter-vs-mortal-kombat-ai-short": sfVsMk,
  "the-fall-2026-ai-sci-fi-short-film": theFall,
  "yujiro-vs-saitama-ai-fan-animation": yujiroSaitama,
  "zoro-vs-kaiju-no-8-ai-fan-animation": zoroKaiju,
};

const GENERIC_FREE = [
  "Pick your concept — ask ChatGPT (free) for a 15-second hook and a 4-shot story outline.",
  "Create key frames — generate 3–5 stills with Leonardo AI or Nano Banana (Gemini) free tiers, keeping the same character description in each prompt.",
  "Animate your stills — upload each frame to Kling AI or Luma Dream Machine (free credits) and add a simple motion prompt like “slow push-in, natural movement”.",
  "Add sound — generate music with Suno’s free credits or narration with ElevenLabs’ free tier.",
  "Edit in CapCut — import the clips, cut on the beat, add bold captions and a hook in the first second.",
  "Polish the look — apply a cinematic colour grade, light film grain and a clean title card.",
  "Export & publish — 1080p MP4, plus a vertical 9:16 crop for Shorts, Reels and TikTok with relevant hashtags.",
];

const GENERIC_PAID = [
  "Subscribe to a pro model — Higgsfield AI, Runway Gen-4 or Google Flow (Veo) unlock longer, watermark-free HD renders.",
  "Lock your characters — design reference sheets in Midjourney v7 and reuse them in every shot.",
  "Use image-to-video — animate each key frame with camera presets (dolly, orbit, zoom) for film-quality motion.",
  "Upgrade the audio — ElevenLabs Creator for voice and Suno Pro for an original score.",
  "Upscale & finish — Topaz Video AI or Runway upscale to 4K, then edit and mix in DaVinci Resolve Studio.",
  "Test variants — render 2–3 hooks and thumbnails and A/B test them across TikTok, Reels and Shorts.",
];

/**
 * Resolve the guide for a post: any non-empty DB values win, then built-in
 * guides by slug, then a generic guide so EVERY post has a working Steps button.
 */
export function getGuide(post: {
  slug: string;
  title?: string;
  howto_free?: string[] | null;
  howto_paid?: string[] | null;
  tools?: string[] | null;
}): Guide {
  const preset = GUIDES[post.slug];
  const free =
    post.howto_free && post.howto_free.length > 0
      ? post.howto_free
      : preset?.free ?? GENERIC_FREE;
  const paid =
    post.howto_paid && post.howto_paid.length > 0
      ? post.howto_paid
      : preset?.paid ?? GENERIC_PAID;
  const tools =
    post.tools && post.tools.length > 0
      ? post.tools
      : preset?.tools ?? ["higgsfield", "kling", "elevenlabs", "suno", "capcut"];
  return { free, paid, tools };
}
