export interface Tool {
  key: string;
  name: string;
  /** Official website */
  url: string;
  /**
   * Your referral / affiliate link for this tool.
   * Paste the full link here (e.g. "https://higgsfield.ai/?ref=yourname").
   * When set, every link to this tool on the site uses it instead of `url`.
   * Leave empty to use the official site.
   */
  referralUrl: string;
  /** One-line description shown on the Tools page */
  description: string;
  /** What you get for free */
  freeTier: string;
  category: "video" | "image" | "audio" | "writing" | "editing";
}

export const TOOLS: Record<string, Tool> = {
  higgsfield: {
    key: "higgsfield",
    name: "Higgsfield AI",
    url: "https://higgsfield.ai",
    referralUrl: "",
    description: "Cinematic AI video generator with camera-motion presets. Used for viral AI films.",
    freeTier: "Free trial credits on signup",
    category: "video",
  },
  veo: {
    key: "veo",
    name: "Google Flow (Veo)",
    url: "https://labs.google/flow",
    referralUrl: "",
    description: "Google's Veo video model with native audio generation. Great for realistic scenes.",
    freeTier: "Limited free generations with a Google account",
    category: "video",
  },
  sora: {
    key: "sora",
    name: "Sora (OpenAI)",
    url: "https://sora.com",
    referralUrl: "",
    description: "OpenAI's video model with synced dialogue, cameos and viral remix trends.",
    freeTier: "Limited access with ChatGPT plans",
    category: "video",
  },
  grok: {
    key: "grok",
    name: "Grok Imagine",
    url: "https://grok.com/imagine",
    referralUrl: "",
    description: "xAI's image-to-video generator behind viral dance and meme clips.",
    freeTier: "Limited free generations with an X account",
    category: "video",
  },
  hailuo: {
    key: "hailuo",
    name: "Hailuo AI (MiniMax)",
    url: "https://hailuoai.video",
    referralUrl: "",
    description: "Image-to-video model known for expressive motion and dancing-character memes.",
    freeTier: "Free daily credits",
    category: "video",
  },
  vidu: {
    key: "vidu",
    name: "Vidu AI",
    url: "https://www.vidu.com",
    referralUrl: "",
    description: "Fast image-to-video with strong character consistency and anime styles.",
    freeTier: "Free credits on signup",
    category: "video",
  },
  wan: {
    key: "wan",
    name: "Wan (Alibaba)",
    url: "https://wan.video",
    referralUrl: "",
    description: "Open-weight video model for cinematic shots and meme clips.",
    freeTier: "Free credits on the web app",
    category: "video",
  },
  pixverse: {
    key: "pixverse",
    name: "PixVerse",
    url: "https://pixverse.ai",
    referralUrl: "",
    description: "Viral effect templates and fast image-to-video for Shorts and Reels.",
    freeTier: "Free daily credits",
    category: "video",
  },
  freepik: {
    key: "freepik",
    name: "Freepik AI Video",
    url: "https://www.freepik.com/ai/video-generator",
    referralUrl: "",
    description: "Multi-model AI video generator — Veo, Kling, Wan and more in one place.",
    freeTier: "Free daily credits",
    category: "video",
  },
  firefly: {
    key: "firefly",
    name: "Adobe Firefly",
    url: "https://firefly.adobe.com",
    referralUrl: "",
    description: "Adobe's generative image and video suite, commercially safe to use.",
    freeTier: "Free monthly generative credits",
    category: "image",
  },
  krea: {
    key: "krea",
    name: "Krea AI",
    url: "https://www.krea.ai",
    referralUrl: "",
    description: "Real-time AI image and video creation with built-in enhancement.",
    freeTier: "Free daily credits",
    category: "image",
  },
  topaz: {
    key: "topaz",
    name: "Topaz Video AI",
    url: "https://www.topazlabs.com/topaz-video-ai",
    referralUrl: "",
    description: "AI upscaling and frame interpolation to bring AI clips to crisp 4K.",
    freeTier: "Free trial",
    category: "editing",
  },
  davinci: {
    key: "davinci",
    name: "DaVinci Resolve",
    url: "https://www.blackmagicdesign.com/products/davinciresolve",
    referralUrl: "",
    description: "Professional video editing, colour grading and sound mixing.",
    freeTier: "Free version available",
    category: "editing",
  },
  kling: {
    key: "kling",
    name: "Kling AI",
    url: "https://app.klingai.com",
    referralUrl: "",
    description: "Image-to-video and text-to-video model known for smooth motion and long clips.",
    freeTier: "Free daily credits",
    category: "video",
  },
  dreamina: {
    key: "dreamina",
    name: "Dreamina (Seedance)",
    url: "https://dreamina.capcut.com",
    referralUrl: "",
    description: "ByteDance's video generator behind many Roblox-style and animal AI memes.",
    freeTier: "Free credits on signup",
    category: "video",
  },
  runway: {
    key: "runway",
    name: "Runway",
    url: "https://runwayml.com",
    referralUrl: "",
    description: "Professional AI video suite: Gen-4, video editing, motion brush and more.",
    freeTier: "Free starter credits",
    category: "video",
  },
  luma: {
    key: "luma",
    name: "Luma Dream Machine",
    url: "https://lumalabs.ai/dream-machine",
    referralUrl: "",
    description: "Fast text-to-video and image-to-video with natural camera motion.",
    freeTier: "Free monthly generations",
    category: "video",
  },
  pika: {
    key: "pika",
    name: "Pika",
    url: "https://pika.art",
    referralUrl: "",
    description: "Fun AI video effects and lip-sync — popular for meme videos and shorts.",
    freeTier: "Free credits on signup",
    category: "video",
  },
  pollo: {
    key: "pollo",
    name: "Pollo AI",
    url: "https://pollo.ai",
    referralUrl: "",
    description: "All-in-one AI video platform with templates for viral trends.",
    freeTier: "Free trial credits",
    category: "video",
  },
  midjourney: {
    key: "midjourney",
    name: "Midjourney",
    url: "https://www.midjourney.com",
    referralUrl: "",
    description: "The gold standard for consistent, beautiful AI images and characters.",
    freeTier: "Paid only (no free tier)",
    category: "image",
  },
  leonardo: {
    key: "leonardo",
    name: "Leonardo AI",
    url: "https://leonardo.ai",
    referralUrl: "",
    description: "Free AI image generator with great character and style consistency.",
    freeTier: "Free daily tokens",
    category: "image",
  },
  nanobanana: {
    key: "nanobanana",
    name: "Nano Banana (Gemini)",
    url: "https://gemini.google.com",
    referralUrl: "",
    description: "Google's image model — edit photos, change styles and keep faces consistent.",
    freeTier: "Free with a Google account",
    category: "image",
  },
  chatgpt: {
    key: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    referralUrl: "",
    description: "Write scripts, hooks, storylines and prompts for your AI videos.",
    freeTier: "Free tier available",
    category: "writing",
  },
  claude: {
    key: "claude",
    name: "Claude",
    url: "https://claude.ai",
    referralUrl: "",
    description: "Great for long scripts, stories and step-by-step video planning.",
    freeTier: "Free tier available",
    category: "writing",
  },
  suno: {
    key: "suno",
    name: "Suno",
    url: "https://suno.com",
    referralUrl: "",
    description: "Generate full songs with AI vocals — used for viral AI songs and Roblox tracks.",
    freeTier: "Free daily song credits",
    category: "audio",
  },
  elevenlabs: {
    key: "elevenlabs",
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    referralUrl: "",
    description: "Realistic AI voices and voice cloning for narration and lip-sync.",
    freeTier: "Free monthly character credits",
    category: "audio",
  },
  capcut: {
    key: "capcut",
    name: "CapCut",
    url: "https://www.capcut.com",
    referralUrl: "",
    description: "Free video editor with auto-captions, templates and trending sounds.",
    freeTier: "Free (with optional Pro)",
    category: "editing",
  },
  canva: {
    key: "canva",
    name: "Canva",
    url: "https://www.canva.com",
    referralUrl: "",
    description: "Design thumbnails, lyric videos and social posts in minutes.",
    freeTier: "Free tier available",
    category: "editing",
  },
};

/** Returns the best link for a tool: your referral link when set, official URL otherwise. */
export function toolUrl(tool: Tool): string {
  return tool.referralUrl?.trim() ? tool.referralUrl.trim() : tool.url;
}

/** Resolve tool keys to tool objects (ignores unknown keys). */
export function resolveTools(keys: string[] | null | undefined): Tool[] {
  if (!keys) return [];
  return keys.map((k) => TOOLS[k]).filter((t): t is Tool => Boolean(t));
}

export const TOOL_LIST: Tool[] = Object.values(TOOLS);
