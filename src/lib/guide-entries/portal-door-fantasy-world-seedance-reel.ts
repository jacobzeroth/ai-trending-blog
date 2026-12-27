import type { Guide } from "../guide-types";

const guide: Guide = {
  tools: ["higgsfield", "dreamina", "kling", "midjourney", "nanobanana", "capcut", "davinci"],
  free: [
    "Shoot the real door clip — prop your phone at chest height in 9:16 vertical, lock focus and exposure on the door handle, and film three short takes: hand landing on the knob, the door swinging open, and your barefoot first step across the threshold while the camera walks forward with you.",
    "Storyboard fifteen seconds — sketch a simple 0 to 3 second hallway intro, a 3 to 4 second door swing and an 11 second fantasy payoff, so you know exactly how fast the push-in has to move before you generate anything.",
    "Generate the fantasy plate — in Leonardo AI (free daily tokens), Krea or Bing Image Creator, prompt a 9:16 storybook valley with white Victorian houses, colossal sequoia-like trees, upside-down floating landmasses overhead and warm golden-hour light, with a path leading from the bottom center into the distance.",
    "Paint in your own doorway — use free inpainting or image-to-image in Leonardo or Krea to keep your apartment’s door frame, hallway wall and camera perspective in the foreground, then blend the opening into the valley so the edit has a believable hinge.",
    "Animate the valley in Kling — upload the plate to Kling, Hailuo, Wan or PixVerse using free daily credits, choose image-to-video at 5 seconds, and prompt a slow steady camera walk forward along the path, gentle breeze in the trees and drifting clouds around the floating islands.",
    "Try the free video-to-video route — in Dreamina or Kling’s free credits, upload your real door-opening clip as the motion reference, add the fantasy plate as the style frame, and prompt the hallway to transform into the valley while the door frame and handheld camera movement stay intact.",
    "Layer and mask the seam in CapCut — stack the real clip above the fantasy clip on a 9:16 timeline, add a rectangle mask around the door opening, and keyframe its feather and size during the swing so the hallway peeks through until the door is fully open.",
    "Match the cut on the step-through — trim both clips to the exact frame your foot crosses the threshold, add a 0.2 second speed ramp and a subtle zoom punch there, then turn on CapCut’s motion blur so the jump from hallway to golden-hour valley feels like one continuous move.",
    "Add the on-screen hook — type “Creating a portal to Fantasy World” in CapCut with a clean serif or storybook-style font, white fill and soft shadow, fade it in around 0.5 seconds near the top third, and hold it to the end so viewers instantly get the premise.",
    "Post it as a comment-bait Reel — export at 1080×1920, caption it with a question like “Want the prompts? Comment FANTASY and I’ll send them”, toggle Instagram’s AI content label, pin a comment with the prompt list, and reply to early comments fast to feed the algorithm.",
  ],
  paid: [
    "Shoot a clean door plate — film your hallway take on a phone or mirrorless at 4K 60fps vertical, keep the camera at chest height with a slight handheld float, and step through barefoot on a marked floor point so the movement lines up with the fantasy camera later.",
    "Design the world in Midjourney — generate a 9:16 hero plate with prompt weight on white Victorian houses, giant sequoia-like trunks, upside-down floating landmasses, a winding path and golden-hour rim light, then refine with --sref and --cref so every variation stays consistent.",
    "Refine the doorway frame in Nano Banana — feed Midjourney’s plate plus a frame from your real clip into Nano Banana and ask it to extend the composition so the valley begins exactly where your open door ends, adding warm light spill on the threshold and a path aligned to the camera’s forward walk.",
    "Transform with Seedance 2.0 in Higgsfield — upload your door clip as the video-to-video motion source and the Nano Banana plate as the look frame in Higgsfield, prompt the hallway to become the Victorian valley as the door opens, and generate 5 second Seedance takes until the camera speed tracks your original push-in; Dreamina also offers direct Seedance 2.0 credits.",
    "Extend the fantasy run with Higgsfield presets — chain a second Seedance generation driven by a slow push-in or FPV drone preset from Higgsfield’s camera controls to carry viewers past the floating landmasses toward the white houses, or finish the shot in Kling Pro or Runway Gen-4 at 10 seconds and 1080p.",
    "Lock the transition in DaVinci Resolve Studio — track the door frame with the planar tracker in Fusion, rotoscope the opening edges, blend the Seedance and real plates through the matte, and add matched motion blur so the swing reads as a single camera move.",
    "Time the step-through beat — cut exactly as your barefoot foot lands across the threshold, add a 2 to 3 frame speed ramp into the valley, and sync the first fantasy footstep to a musical accent so the jump lands on rhythm.",
    "Score a fifteen-second portal cue — build a harp and string swell in Suno or ElevenLabs Music with a door-creak whoosh at second three and chimes as the floating islands reveal, then mix it under your footsteps in Resolve’s Fairlight page with a gentle limiter.",
    "Grade the golden-hour glow — in Resolve Studio, push warm highlights and teal shadows on the valley plate, add halation and a soft vignette, mask your hallway to cooler tones before the cut, and finish with Topaz Video AI upscaling to crisp 4K at 60fps.",
    "Launch and recycle the format — export 1080×1920 at 30 or 60fps, open with the 28.4 million-view hook, caption it asking viewers to comment FANTASY for prompts, label it AI-generated, and pin a breakdown comment crediting Seedance 2.0 in Higgsfield while posting vertical cutdowns to TikTok and Shorts.",
  ],
};

export default guide;
