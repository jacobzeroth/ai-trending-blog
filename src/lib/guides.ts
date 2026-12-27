import type { Guide } from "./guide-types";

// Per-post making-of guides for the curated trending AI videos.
// Each entry lives in its own file under ./guide-entries/<slug>.ts.
import ageOfBeyond from "./guide-entries/age-of-beyond-ai-sci-fi-short";
import aiChristmasRomcom from "./guide-entries/ai-christmas-romcom-boyfriend-at-door-reel";
import aiMiniatureMiami from "./guide-entries/ai-miniature-miami-wave-higgsfield-reel";
import brainrotRap from "./guide-entries/brainrot-rap-party-tunes-ai-music-video";
import dreaminaKittens from "./guide-entries/dreamina-ai-kittens-park-photoshoot-reel";
import forgottenSoldier from "./guide-entries/forgotten-soldier-ai-action-movie";
import godsDontGiveGifts from "./guide-entries/gods-dont-give-gifts-ai-film-trailer";
import grannySpills from "./guide-entries/granny-spills-decompress-ai-grandma-reel";
import liveActionDragonBallZ from "./guide-entries/live-action-dragon-ball-z-ai-selfie-reel";
import papasito from "./guide-entries/papasito-ai-cartoon-dad-and-toddler";
import portalDoor from "./guide-entries/portal-door-fantasy-world-seedance-reel";
import sheruLovesTara from "./guide-entries/sheru-loves-tara-ai-lion-love-story";
import soraDanielTiger from "./guide-entries/sora-2-daniel-tiger-ai-meme-short";
import valhallaCalling from "./guide-entries/valhalla-calling-ragal-ironbull-ai-music-video";
import worldCup2026 from "./guide-entries/world-cup-2026-ai-football-movie";

export type { Guide };

/**
 * Built-in step-by-step guides, keyed by post slug.
 * The database table does not have howto_free / howto_paid / tools columns,
 * so the guides live in code and are merged with any DB values that exist.
 */
export const GUIDES: Record<string, Guide> = {
  "age-of-beyond-ai-sci-fi-short": ageOfBeyond,
  "ai-christmas-romcom-boyfriend-at-door-reel": aiChristmasRomcom,
  "ai-miniature-miami-wave-higgsfield-reel": aiMiniatureMiami,
  "brainrot-rap-party-tunes-ai-music-video": brainrotRap,
  "dreamina-ai-kittens-park-photoshoot-reel": dreaminaKittens,
  "forgotten-soldier-ai-action-movie": forgottenSoldier,
  "gods-dont-give-gifts-ai-film-trailer": godsDontGiveGifts,
  "granny-spills-decompress-ai-grandma-reel": grannySpills,
  "live-action-dragon-ball-z-ai-selfie-reel": liveActionDragonBallZ,
  "papasito-ai-cartoon-dad-and-toddler": papasito,
  "portal-door-fantasy-world-seedance-reel": portalDoor,
  "sheru-loves-tara-ai-lion-love-story": sheruLovesTara,
  "sora-2-daniel-tiger-ai-meme-short": soraDanielTiger,
  "valhalla-calling-ragal-ironbull-ai-music-video": valhallaCalling,
  "world-cup-2026-ai-football-movie": worldCup2026,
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
