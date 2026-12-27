import Link from "next/link";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";
import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse AI trending videos by category and tag.",
};

export default async function CategoriesPage() {
  const tags = await getTagsWithCounts();

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Explore</div>
        <h1>Categories &amp; tags</h1>
        <p>
          Every topic covered on AI TrendBlog. {tags.length > 0 && `${tags.length} categories and counting.`}
        </p>
      </div>

      <AdSlot minHeight={90} />

      <section className="section" style={{ paddingTop: 8 }}>
        {tags.length === 0 ? (
          <div className="empty">
            <h3>No categories yet</h3>
            <p>Categories appear automatically when videos are submitted with tags.</p>
            <Link href="/submit" className="btn btn-primary">
              Submit a video
            </Link>
          </div>
        ) : (
          <>
            <div className="tag-grid">
              {tags.map((tag) => (
                <Link
                  key={tag.name}
                  href={`/tag/${encodeURIComponent(tag.name)}`}
                  className="tag-card"
                >
                  <strong>#{tag.name}</strong>
                  <span>
                    {tag.count} {tag.count === 1 ? "video" : "videos"}
                  </span>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <Link href="/" className="read-link">
                ← Back to all videos
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}