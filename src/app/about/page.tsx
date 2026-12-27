import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About AI TrendBlog — the community feed of trending AI videos.",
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
          AI TrendBlog is a community-powered feed of the most interesting,
          funny and useful AI-generated videos on the internet. Every day, new
          tools and models make it easier than ever to create stunning videos —
          our job is to surface the best of them in one place.
        </p>

        <h2>What you&apos;ll find here</h2>
        <ul>
          <li>Trending AI-generated videos, hand-picked and community-submitted</li>
          <li>Categories and tags so you can jump straight to what interests you</li>
          <li>Quick links to the original creators and tools</li>
        </ul>

        <h2>Share a video</h2>
        <p>
          Anyone can submit a video — no account required.{" "}
          <Link href="/submit" style={{ color: "var(--accent)", fontWeight: 600 }}>
            Submit a video
          </Link>{" "}
          and it goes live immediately.
        </p>

        <h2>How we keep the lights on</h2>
        <p>
          AI TrendBlog is free to read and supported by advertising. We display
          ads served by Google AdSense, which helps us keep the site running
          and the feed fresh. We never sell your personal information.
        </p>
      </div>
    </div>
  );
}