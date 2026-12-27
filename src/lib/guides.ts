export interface Guide {
  /** Steps using only free tools / free tiers ("without money"). */
  free: string[];
  /** Steps using paid / pro tools ("with money"). */
  paid: string[];
  /** Tool keys from src/lib/tools.ts used to make the video. */
  tools: string[];
}

/**
 * Built-in step-by-step guides, keyed by post slug.
 * The database table does not have howto_free / howto_paid / tools columns,
 * so the guides live in code and are merged with any DB values that exist.
 */
export const GUIDES: Record<string, Guide> = {
  "huss-huss-huss-free-method-r5t6y": {
    tools: ["capcut", "elevenlabs", "midjourney", "higgsfield", "runway", "suno"],
    free: [
      "Get a source photo — use your own face, a pet photo, or download a free stock photo from Pexels or Unsplash. Make sure the face is clear and well-lit.",
      "Download and install CapCut — go to capcut.com on your computer or phone and install the free version.",
      "Open CapCut and start a new project — create a blank project and import your chosen photo into the timeline.",
      "Find the “In This Town” template — open the template library or sounds tab inside CapCut and search for “huss huss huss” or “in this town”.",
      "Upload your photo — add your photo to the template slot. CapCut auto-detects the face and maps it to the character.",
      "Wait 3–5 minutes for AI processing — the system syncs the “huss huss huss” audio onto your photo, matching the mouth movements.",
      "Preview the 4-second result — watch the preview to confirm the lip-sync looks natural.",
      "Download the free version — export the 4-second MP4 at no cost (720p, with a small watermark).",
      "Optional: upgrade to HD — pay a one-time fee or use CapCut Pro if you want the watermark-free version.",
      "Share your creation — post it to TikTok, Instagram Reels or YouTube Shorts with #huss #ai #meme #viral.",
    ],
    paid: [
      "Subscribe to Higgsfield AI — go to higgsfield.ai, create an account and pick a paid plan (from around $9/month) for watermark-free HD renders and priority queues.",
      "Open the video generator — from your dashboard click “Create New Video” to start a new project.",
      "Select the “In This Town” template — or start a blank image-to-video project and pick that style from the template library.",
      "Upload your reference photo — JPG or PNG, at least 512×512 px and under 25 MB, with a clear front-facing face.",
      "Enter the town rule prompt — “In this town everybody goes out partying except me, huss huss huss”. Edit the joke to make it yours.",
      "Choose a camera motion — Dolly Left, Dolly Right, Zoom In, Zoom Out, Pan Up, Pan Down or Free Cam.",
      "Pick your duration — 5-second quick clip, 15-second standard or 30-second extended version.",
      "Generate the video — click “Generate Video” and wait 3–5 minutes while the cloud GPU renders it.",
      "Download and repeat — save the watermark-free 720p/1080p MP4, then re-render with different camera presets for A/B variants.",
    ],
  },

  "huss-huss-huss-explained-q8w2e": {
    tools: ["capcut", "higgsfield", "kling", "suno", "elevenlabs"],
    free: [
      "Watch the original trend — study 3–4 “huss huss huss” videos to learn the timing of the line and why the joke lands.",
      "Write a 15-second explainer script — ask ChatGPT (free) to break down the meme: origin, the Roblox character, the “in this town” setup and the punchline.",
      "Collect clips — download the public trend clips you need or generate your own stills with Leonardo AI’s free daily tokens.",
      "Animate your frames — use Kling AI or Luma Dream Machine free credits to turn stills into 5-second image-to-video shots.",
      "Voice-over — record your narration or generate it with ElevenLabs’ free tier.",
      "Edit in CapCut — put the hook in the first second, add captions, and cut every 2–3 seconds to keep retention high.",
      "Add music — use a trending sound from CapCut or a free Suno track under the whole explainer.",
      "Export & post — vertical 9:16, 1080p, with #huss #roblox #explained #ai.",
    ],
    paid: [
      "Subscribe to Higgsfield AI or Kling Pro — paid credits unlock longer 1080p clips and faster rendering.",
      "Generate original trend footage — use Kling Pro image-to-video with your own character so the video is 100% yours.",
      "Midjourney — create a consistent Roblox-style thumbnail and 3–4 supporting shots.",
      "ElevenLabs Creator — clone a clean narrator voice for the full explainer.",
      "Suno Pro — generate an original beat so the video isn’t flagged for copyrighted audio.",
      "Edit in DaVinci Resolve — pro captions, zooms on the punchline and a sharp sound mix.",
      "Thumbnail test — make 2 thumbnails in Canva Pro and swap them if click-through is low.",
    ],
  },

  "huss-huss-huss-paid-method-z1x2c": {
    tools: ["higgsfield", "runway", "suno", "elevenlabs", "midjourney"],
    free: [
      "Start with the free route — CapCut’s “In This Town” template plus the trending “huss huss huss” sound gets you the same meme at zero cost.",
      "Get a source photo — a clear, well-lit face photo from your camera roll or a free Pexels/Unsplash image.",
      "Open CapCut on desktop or mobile — create a blank project and import your photo.",
      "Find the template or sound — search “huss huss huss” in CapCut templates and apply it to your photo.",
      "Check the face mapping — make sure the face is detected and the mouth lines up with the audio.",
      "Render and preview — the AI processing takes 3–5 minutes for the 4-second clip.",
      "Export the free version — download the watermarked MP4 at no cost.",
      "Post with hashtags — #huss #ai #meme #viral on TikTok, Reels and Shorts.",
    ],
    paid: [
      "Subscribe to Higgsfield AI — the paid plan is the engine behind the premium “huss huss huss” videos.",
      "Log in and create a new video — open the dashboard and click “Create New Video”.",
      "Pick the “In This Town” template — this preset is built for the meme format.",
      "Upload a reference photo — JPG/PNG, 512×512 px minimum, 25 MB maximum, clear front-facing face.",
      "Write the town rule prompt — “In this town everybody goes out partying except me, huss huss huss” — or write your own version.",
      "Choose camera motion — Dolly Left/Right, Zoom In/Out, Pan Up/Down or Free Cam.",
      "Select duration — 5s quick clip, 15s standard or 30s extended.",
      "Generate & download — wait 3–5 minutes, preview the result, then download the watermark-free 720p/1080p MP4.",
      "Pro-level extras — add a Suno Pro track, an ElevenLabs voice-over and a Midjourney thumbnail, then cut variants in Runway or CapCut Pro.",
      "Test and post — run 3 camera variants and post the best performer to TikTok, Reels and Shorts.",
    ],
  },

  "top-5-ai-tools-huss-q8w2e": {
    tools: ["capcut", "kling", "luma", "dreamina", "pollo", "higgsfield", "suno"],
    free: [
      "Open a free account on each tool — CapCut, Kling AI, Luma Dream Machine, Dreamina and Pollo AI all give free credits on signup.",
      "Test the same photo on every tool — use one clear face photo so you can compare the results fairly.",
      "Number 1: Kling AI — free daily credits, smooth motion and strong face preservation for image-to-video.",
      "Number 2: Luma Dream Machine — free monthly generations and natural camera moves for cinematic shots.",
      "Number 3: Dreamina (Seedance) — free signup credits and the engine behind many Roblox-style AI memes.",
      "Number 4: Pollo AI — free trial credits and ready-made viral templates so you can skip the prompt writing.",
      "Number 5: CapCut — completely free template editor to assemble, caption and export the final vertical video.",
      "Rank and post — screen-record your best result from each tool, edit a 30-second countdown in CapCut and publish with #huss #aitools.",
    ],
    paid: [
      "Subscribe to Higgsfield AI — the premium pick for camera-motion presets and watermark-free HD “huss huss huss” videos.",
      "Kling Pro — pay-as-you-go credits for longer, higher-resolution clips and faster queues.",
      "Runway Standard — Gen-4 video, motion brush and pro editing tools for polished scenes.",
      "Dreamina Pro — more credits and higher resolution for Roblox-style character shots.",
      "Suno Pro — original music for your countdown so you never lose monetisation to copyright claims.",
      "ElevenLabs Creator — professional voice-over for the ranking video.",
      "Stack the tools — generate in Higgsfield/Kling, finish audio in Suno/ElevenLabs and edit in CapCut Pro or DaVinci Resolve.",
      "Bundle & test — render three countdown variants and A/B test the hook on TikTok and YouTube Shorts.",
    ],
  },

  "world-cup-2026-the-ai-football-movie-vv4da": {
    tools: ["higgsfield", "veo", "kling", "leonardo", "suno", "capcut", "midjourney", "runway", "elevenlabs"],
    free: [
      "Write a 20-second match story — ask ChatGPT (free) for a 4-shot arc: tunnel walk-out, kick-off, the goal, the celebration.",
      "Generate 4 key frames — use Leonardo AI’s free daily tokens or Nano Banana (Gemini) to create cinematic football stills with a consistent kit and stadium.",
      "Animate each frame — upload to Kling AI (free daily credits) or Luma Dream Machine (free monthly generations) with motion prompts like “slow dolly-in, floodlights flare, crowd rises”.",
      "Add stadium sound — pick free crowd and whistle SFX from Pixabay, or generate a chant with Suno’s free credits.",
      "Edit in CapCut — cut on the beat, add a slow-motion replay on the goal and a scoreboard overlay.",
      "Title card — big gold “WORLD CUP 2026” text with a light sweep animation.",
      "Colour grade — teal-and-gold cinematic filter, light film grain and a vignette.",
      "Export & post — 1080p MP4 for YouTube, plus a 9:16 crop for Shorts, Reels and TikTok with #worldcup2026 #aifilm #football.",
    ],
    paid: [
      "Subscribe to Google Flow (Veo) or Higgsfield AI — paid plans unlock longer 1080p clips, native audio and consistent characters.",
      "Design the hero shot in Midjourney — “cinematic night stadium, floodlights, player striking the ball, 35mm film, crowd blurred”.",
      "Animate with Runway Gen-4 or Veo 3 — image-to-video with real camera moves and native stadium sound.",
      "Keep players consistent — reuse the same Midjourney character references in every shot with Runway’s reference feature.",
      "Build the soundtrack — a Suno Pro anthem plus ElevenLabs commentary and crowd layers.",
      "Upscale to 4K — Topaz Video AI or Runway upscale, then finish in DaVinci Resolve Studio.",
      "Render 3 endings — alternate goals/celebrations to A/B test hooks across platforms.",
    ],
  },

  "leviathan-ai-short-film-k7f2a": {
    tools: ["veo", "runway", "kling", "midjourney", "leonardo", "suno", "elevenlabs", "capcut"],
    free: [
      "Write the 60-second treatment — use ChatGPT or Claude free tier to outline a deep-sea reveal with a strong opening hook.",
      "Create 6–8 concept frames — Leonardo AI free tokens or Nano Banana (Gemini) with a consistent prompt: “colossal leviathan rising from an abyss, volumetric light, cinematic”.",
      "Animate the frames — Kling AI free credits or Luma Dream Machine free tier, image-to-video with prompts like “slow push-in, bubbles drift upward, bioluminescence pulses”.",
      "Sound design — free ocean and whale SFX from Pixabay, plus a deep narration from ElevenLabs’ free tier.",
      "Score it — Suno free credits for an orchestral swell that hits on the reveal.",
      "Edit in CapCut — letterbox bars, a slow fade-in title “LEVIATHAN”, and cuts every 3–4 seconds.",
      "Grade — deep blue/cyan shadows, lifted blacks, film grain and vignette.",
      "Export 1080p — upload to YouTube and cut a 30-second vertical teaser for Shorts/Reels.",
    ],
    paid: [
      "Choose a paid video model — Veo 3 via Google Flow, Runway Gen-4 or Kling Pro for 1080p/4K clips with real audio.",
      "Midjourney concept art — lock the leviathan’s design with a reusable character sheet and style references.",
      "Animate hero shots — 8–10 second image-to-video clips with camera presets (dolly, crane, underwater orbit).",
      "Native audio — Veo 3 or ElevenLabs Creator for narration, sub-bass rumbles and creature vocals.",
      "Original score — Suno Pro with stems so you can sync the drop to the reveal.",
      "Finish in DaVinci Resolve Studio — 4K timeline, film emulation, 5.1 mix and HDR grade.",
      "Thumbnail & rollout — Midjourney + Photoshop thumbnail, then a scheduled teaser campaign across platforms.",
    ],
  },

  "a-little-ponys-big-heart-p3m9x": {
    tools: ["veo", "dreamina", "kling", "midjourney", "leonardo", "elevenlabs", "suno", "capcut"],
    free: [
      "Write a gentle 6-shot story — ask ChatGPT (free) for a tiny pony who helps a friend and learns a big lesson.",
      "Design the pony — Leonardo AI free tokens or Bing Image Creator: “cute 3D animated pony, Pixar style, soft meadow light, big eyes”. Reuse the same prompt in every shot.",
      "Animate the stills — Kling AI or Luma Dream Machine free credits, image-to-video with gentle motion: “pony trots through flowers, ears bounce, warm sunlight”.",
      "Warm narration — ElevenLabs free tier for a soft storyteller voice.",
      "Music — Suno free credits for whimsical strings and ukulele.",
      "Edit in CapCut — soft transitions, sparkle overlays and on-screen captions for kids and parents.",
      "Colour — pastel warm grade with a light bloom.",
      "Publish — vertical 9:16 1080p cut for Shorts, Reels and TikTok, plus a 16:9 version for YouTube.",
    ],
    paid: [
      "Subscribe to Veo 3, Dreamina Pro or Kling Pro — longer HD clips and faster renders.",
      "Midjourney character sheet — front, side and close-up views of the pony for consistent character design.",
      "Image-to-video each shot — 1080p clips with gentle camera pushes and parallax.",
      "Runway references — keep the pony’s colours and proportions identical across scenes.",
      "ElevenLabs Creator + Suno Pro — cloned storyteller voice and a full original song with stems.",
      "Finish in Premiere or DaVinci Resolve — 4K timeline, sound mix and subtitles in multiple languages.",
      "Thumbnail & release — Midjourney thumbnail, then schedule a multi-platform release.",
    ],
  },

  "eugenia-viral-ai-short-film-q8w2e": {
    tools: ["higgsfield", "veo", "kling", "midjourney", "leonardo", "elevenlabs", "suno", "capcut"],
    free: [
      "Build the hook — ask ChatGPT (free) for a 3-second hook and a 30-second twist ending.",
      "Create the lead character — Leonardo AI free tokens or Nano Banana (Gemini), using the same character description in every frame.",
      "Generate 5–7 key frames — vary the framing: close-up, over-the-shoulder, wide shot.",
      "Animate in Kling AI or Luma — free credits, image-to-video with slow cinematic camera moves.",
      "Voice & narration — ElevenLabs free tier to give Eugenia a distinctive voice.",
      "Sound & music — Suno free credits plus free SFX from Pixabay.",
      "Edit in CapCut — hook first, fast cuts, bold captions and a beat drop on the twist.",
      "Grade & post — moody teal/orange LUT, grain, and a 9:16 export with hashtags.",
    ],
    paid: [
      "Subscribe to Higgsfield AI or Runway — cinematic camera presets and 1080p renders without watermarks.",
      "Midjourney — a character reference sheet and concept shots for every scene.",
      "Veo 3 / Kling Pro — image-to-video with native sound and longer clip lengths.",
      "ElevenLabs Creator — realistic voice-over and dialogue.",
      "Suno Pro — an original score timed to the twist.",
      "DaVinci Resolve Studio — 4K edit, film emulation and a professional audio mix.",
      "Test 3 hooks — post variants to Shorts, Reels and TikTok and double down on the winner.",
    ],
  },

  "his-girlfriend-saw-who-he-helped-on-the-plane-r5t6y": {
    tools: ["veo", "runway", "higgsfield", "kling", "midjourney", "leonardo", "elevenlabs", "suno", "capcut"],
    free: [
      "Write the twist script — use ChatGPT (free): setup on a plane, a kind act, the girlfriend’s shocked reaction, then the reveal.",
      "Storyboard 6–8 shots — list each camera angle and the emotion of every beat.",
      "Generate the frames — Leonardo AI free tokens or Nano Banana (Gemini) with cinematic cabin lighting and the same character descriptions each time.",
      "Animate with Kling AI or Luma — free credits, image-to-video for subtle head turns, reactions and a slow push-in on the reveal.",
      "Dialogue — ElevenLabs free tier for the two main voices.",
      "Edit in CapCut — vertical 9:16, captions on every line and a dramatic pause before the twist.",
      "Music — Suno free credits for a tension build, plus free cabin ambience from Pixabay.",
      "Publish — end the title with a question to drive comments, then post to Shorts, Reels and TikTok.",
    ],
    paid: [
      "Use Veo 3 with native dialogue, or Kling Pro / Runway Gen-4 — paid tiers give longer, cleaner clips with real speech.",
      "Midjourney reference sheets — hero, girlfriend and the stranger, so faces stay consistent in every shot.",
      "Higgsfield camera presets — dolly-ins on reactions and over-the-shoulder shots.",
      "ElevenLabs voice cloning — natural, emotive line delivery.",
      "Suno Pro — a cinematic score with a sting on the reveal.",
      "DaVinci Resolve Studio — 4K edit, colour grade and dialogue-forward sound mix.",
      "A/B test — two thumbnails and two title hooks across platforms.",
    ],
  },

  "surreal-ai-film-where-heart-finds-peace-z1x2c": {
    tools: ["veo", "runway", "higgsfield", "kling", "midjourney", "leonardo", "elevenlabs", "suno", "capcut"],
    free: [
      "Moodboard & poem — ask ChatGPT (free) for a 6-line poem and six surreal scene ideas.",
      "Generate the stills — Leonardo AI or Dreamina free credits: floating islands, glowing forests, dreamlike oceans, soft golden light.",
      "Animate — Kling AI or Luma free credits with slow, dreamy motion prompts: “clouds drift, light rays breathe, water ripples in slow motion”.",
      "Narration — ElevenLabs free tier whispering the poem over the visuals.",
      "Music — Suno free credits for ambient pads and a soft piano motif.",
      "Edit in CapCut — long dissolves, slow zooms, cinematic bars and the poem as elegant subtitles.",
      "Grade — golden-hour glow, lifted blacks and fine grain.",
      "Export — 1080p 16:9 for YouTube, plus a vertical teaser for Shorts.",
    ],
    paid: [
      "Veo 3 / Runway Gen-4 / Luma Ray2 — paid tiers for 4K surreal renders with fluid camera moves.",
      "Midjourney — a consistent dreamworld palette and style reference across all scenes.",
      "Higgsfield camera presets — sweeping crane and dolly moves for epic transitions.",
      "ElevenLabs Creator + Suno Pro — cinematic narration and a full original score with stems.",
      "Topaz Video AI — upscale to true 4K with detail recovery.",
      "DaVinci Resolve Studio — HDR grade and immersive final mix.",
      "Release — publish as a 4K YouTube film and cut three vertical trailers for social.",
    ],
  },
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
