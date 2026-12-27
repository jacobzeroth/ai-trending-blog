import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About AI TrendBlog — the luxury index of trending AI videos, each with a free and pro step-by-step making guide.",
};

export default function AboutPage() {
  return (
    <div className="article-wrap">
      <div className="page-head" style={{ paddingTop: 8 }}>
        <div className="eyebrow">About</div>
        <h1>About AI TrendBlog</h1>
      </div>

      <div className="prose" style={{ marginTop: 16 }}>
        <p>
          AI TrendBlog is a curated feed of the most viral AI-made videos on
          YouTube and Instagram. Every day, new tools and models make it easier
          than ever to create stunning films, reels, music videos and memes —
          our job is to surface the best of them, and to show you exactly how
          to make them yourself.
        </p>

        <h2>What you&apos;ll find here</h2>
        <ul>
          <li>
            Trending AI-generated YouTube videos and Instagram Reels, hand-picked
            and community-submitted
          </li>
          <li>
            A gold <strong>Steps</strong> button under every video with the full
            making-of guide: a <strong>free method</strong> (without money) and
            a <strong>pro method</strong> (with money)
          </li>
          <li>Categories and tags so you can jump straight to what interests you</li>
          <li>Direct links to the AI tools used in each video</li>
        </ul>

        <h2>Share a video</h2>
        <p>
          Anyone can submit a video — no account required.{" "}
          <Link href="/submit">Submit a video</Link> and it goes live
          immediately with its own Steps guide.
        </p>

        <h2>How we keep the lights on</h2>
        <p>
          AI TrendBlog is free to read and supported by advertising. We display
          ads served by Google AdSense, which helps us keep the site running
          and the feed fresh. Some tool links may be referral links. We never
          sell your personal information.
        </p>
      </div>
    </div>
  );
}
