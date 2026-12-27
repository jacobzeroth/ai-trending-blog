import Link from "next/link";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";
import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse trending AI videos by category and tag — YouTube AI films, Instagram Reels, AI music videos and Sora-style memes.",
  alternates: { canonical: "https://ai-trending-blog.vercel.app/categories" },
  openGraph: {
    title: "Categories | AI TrendBlog",
    description:
      "Browse trending AI videos by category and tag — YouTube AI films, Instagram Reels, AI music videos and memes.",
    type: "website",
    url: "https://ai-trending-blog.vercel.app/categories",
  },
};

export default async function CategoriesPage() {
  const tags = await getTagsWithCounts();

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Explore</div>
        <h1>Categories</h1>
        <p>
          Every tag on AI TrendBlog, ranked by how many videos it contains.
          Pick a lane and dive in.
        </p>
      </div>

      {/* Reserved Google AdSense space — only show when categories exist */}
      {tags.length > 0 && <AdSlot variant="leaderboard" />}

      <section className="section" style={{ paddingTop: 8 }}>
        {tags.length === 0 ? (
          <div className="empty">
            <h3>No categories yet</h3>
            <p>Categories appear automatically as videos are published.</p>
            <Link href="/submit" className="btn btn-primary">
              Submit the first video
            </Link>
          </div>
        ) : (
          <div className="tag-grid">
            {tags.map((tag) => (
              <Link
                key={tag.name}
                href={`/tag/${encodeURIComponent(tag.name)}`}
                className="tag-card"
              >
                <strong>{tag.name}</strong>
                <span>
                  {tag.count} {tag.count === 1 ? "video" : "videos"}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
