import Link from "next/link";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";
import PostCard from "@/components/PostCard";
import { getPostsByTag } from "@/lib/posts";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: `#${decoded} AI Videos`,
    description: `Trending AI videos tagged ${decoded} on AI TrendBlog.`,
    openGraph: {
      title: `#${decoded} AI Videos`,
      description: `Trending AI videos tagged ${decoded} on AI TrendBlog.`,
      type: "website",
      url: `https://ai-trending-blog.vercel.app/tag/${encodeURIComponent(decoded)}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const cleanTag = decodeURIComponent(tag).toLowerCase();
  const posts = await getPostsByTag(cleanTag);

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Category</div>
        <h1>#{cleanTag}</h1>
        <p>
          {posts.length} {posts.length === 1 ? "video" : "videos"} tagged with{" "}
          <strong>{cleanTag}</strong>.
        </p>
      </div>

      {/* Reserved Google AdSense space — only show when this tag has videos */}
      {posts.length > 0 && <AdSlot variant="leaderboard" />}

      <section className="section" style={{ paddingTop: 8 }}>
        {posts.length === 0 ? (
          <div className="empty">
            <h3>No videos in this category yet</h3>
            <p>Be the first to submit an AI video tagged #{cleanTag}.</p>
            <Link href="/submit" className="btn btn-primary">
              Submit a video
            </Link>
          </div>
        ) : (
          <div className="grid-posts">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        <div style={{ marginTop: 28, display: "flex", gap: 18 }}>
          <Link href="/categories" className="read-link">
            ← All categories
          </Link>
          <Link href="/" className="read-link">
            Home
          </Link>
        </div>

        {/* Reserved Google AdSense space — bottom leaderboard on fuller tag pages */}
        {posts.length >= 4 && (
          <div className="promo-bottom">
            <AdSlot variant="leaderboard" />
          </div>
        )}
      </section>
    </div>
  );
}