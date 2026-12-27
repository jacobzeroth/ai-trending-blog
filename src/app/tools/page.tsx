import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import ToolCard from "@/components/ToolCard";
import { TOOL_LIST } from "@/lib/tools";

export const metadata: Metadata = {
  title: "AI Tools",
  description:
    "The AI tools used to make trending videos — video generators, image models, voices, music and editors, with free tiers listed.",
  alternates: { canonical: "https://ai-trending-blog.vercel.app/tools" },
  openGraph: {
    title: "AI Tools | AI TrendBlog",
    description:
      "The AI tools used to make trending videos — with free tiers and official links.",
    type: "website",
    url: "https://ai-trending-blog.vercel.app/tools",
  },
};

export default function ToolsPage() {
  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Toolkit</div>
        <h1>AI tools used in trending videos</h1>
        <p>
          Every tool we mention in our step-by-step guides, in one place — with
          what you get for free and a direct link to try it.
        </p>
      </div>

      {/* Reserved Google AdSense space — top leaderboard */}
      <AdSlot variant="leaderboard" />

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="tool-grid">
          {TOOL_LIST.map((tool) => (
            <ToolCard key={tool.key} tool={tool} />
          ))}
        </div>

        <p className="guide-note" style={{ marginTop: 26 }}>
          Some links may become referral links — they support AI TrendBlog at
          no extra cost to you.{" "}
          <Link href="/submit">Made something with these? Submit it →</Link>
        </p>

        {/* Reserved Google AdSense space — bottom leaderboard */}
        <div className="promo-bottom">
          <AdSlot variant="leaderboard" />
        </div>
      </section>
    </div>
  );
}
