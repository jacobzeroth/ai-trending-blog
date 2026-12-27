import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import PostCard from "@/components/PostCard";
import { getPosts, getTagsWithCounts } from "@/lib/posts";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, tags] = await Promise.all([getPosts(), getTagsWithCounts()]);
  const configured = isSupabaseConfigured;

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 99,
                background: "#10b981",
                display: "inline-block",
              }}
            />
            Updated daily by the community
          </span>
          <h1>
            The best <span className="grad-text">AI-generated videos</span>{" "}
            trending right now
          </h1>
          <p className="lead">
            A curated feed of viral AI videos, creative tools and prompts. Browse
            what&apos;s hot, or share your own find in under a minute.
          </p>
          <div className="hero-cta">
            <Link href="#latest" className="btn btn-primary">
              Browse trending videos
            </Link>
            <Link href="/submit" className="btn btn-ghost">
              Submit a video
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{posts.length}</strong>
              <span>Videos</span>
            </div>
            <div className="hero-stat">
              <strong>{tags.length}</strong>
              <span>Categories</span>
            </div>
            <div className="hero-stat">
              <strong>100%</strong>
              <span>Free to read</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <AdSlot minHeight={90} />
      </div>

      <section className="section" id="latest">
        <div className="container">
          {!configured && (
            <div className="alert alert-error" style={{ marginBottom: 24 }}>
              Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and
              NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables.
            </div>
          )}

          <div className="section-head">
            <div>
              <div className="eyebrow">Fresh finds</div>
              <h2>Latest trending AI videos</h2>
              <p>Hand-picked by the community. New posts appear instantly.</p>
            </div>
            {tags.length > 0 && (
              <Link href="/categories" className="read-link">
                All categories →
              </Link>
            )}
          </div>

          {posts.length === 0 ? (
            <div className="empty">
              <h3>No videos yet</h3>
              <p>
                Be the first to share an AI video that&apos;s trending right now.
              </p>
              <Link href="/submit" className="btn btn-primary">
                Submit the first video
              </Link>
            </div>
          ) : (
            <div className="grid-posts">
              {posts.map((post, i) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {tags.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Explore</div>
                <h2>Browse by category</h2>
              </div>
            </div>
            <div className="chips">
              {tags.slice(0, 14).map((tag) => (
                <Link
                  key={tag.name}
                  href={`/tag/${encodeURIComponent(tag.name)}`}
                  className="chip"
                >
                  #{tag.name}
                  <span className="chip-count">{tag.count}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="watch-card">
            <div>
              <h3>Found a trending AI video?</h3>
              <p>
                Share it with the community in under a minute — no account needed.
              </p>
            </div>
            <Link href="/submit" className="btn btn-primary">
              Submit a video
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}