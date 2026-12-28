import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import PostCard from "@/components/PostCard";
import StepsGuide from "@/components/StepsGuide";
import { getPosts, getTagsWithCounts } from "@/lib/posts";
import { getGuide } from "@/lib/guides";
import { resolveTools } from "@/lib/tools";
import { isSupabaseConfigured } from "@/lib/supabase";
import { getYouTubeId } from "@/lib/utils";

export const dynamic = "force-dynamic";

const FEATURED_SLUG = "yujiro-vs-saitama-ai-fan-animation";

export default async function HomePage() {
  const [posts, tags] = await Promise.all([getPosts(), getTagsWithCounts()]);
  const configured = isSupabaseConfigured;

  // Floating gold "swarm" particles for the hero
  const swarm = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 47 + 9) % 100,
    size: 4 + ((i * 7) % 10),
    dur: 13 + ((i * 5) % 11),
    delay: -((i * 3.7) % 17),
    drift: (i % 2 === 0 ? 1 : -1) * (24 + ((i * 13) % 80)),
  }));

  const featured =
    posts.find((p) => p.slug === FEATURED_SLUG && getYouTubeId(p.video_url)) ??
    posts.find((p) => getYouTubeId(p.video_url)) ??
    posts[0];
  const featuredYoutubeId = featured ? getYouTubeId(featured.video_url) : null;
  const featuredGuide = featured ? getGuide(featured) : null;
  const hasFeatured = Boolean(featured && featuredYoutubeId && featuredGuide);

  return (
    <>
      <section className="hero">
        <div className="swarm" aria-hidden="true">
          {swarm.map((dot, i) => (
            <span
              key={i}
              className="swarm-dot"
              style={
                {
                  "--x": `${dot.x}%`,
                  "--s": `${dot.size}px`,
                  "--dur": `${dot.dur}s`,
                  "--delay": `${dot.delay}s`,
                  "--drift": `${dot.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="hero-inner">
          <span className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            The luxury index of viral AI video
          </span>
          <h1>
            Where AI cinema meets{" "}
            <span className="grad-text">the art of going viral</span>
          </h1>
          <p className="hero-lead">
            The most-watched AI films, reels and memes from YouTube and
            Instagram, curated daily — and every single one comes with a
            step-by-step guide to make it yourself, free or pro.
          </p>
          <div className="hero-cta">
            <Link href="#featured" className="btn btn-primary">
              ▶ Watch the premiere
            </Link>
            <Link href="#latest" className="btn btn-ghost">
              Browse all videos
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{posts.length}</strong>
              <span>Trending videos</span>
            </div>
            <div className="hero-stat">
              <strong>{tags.length}</strong>
              <span>Categories</span>
            </div>
            <div className="hero-stat">
              <strong>{posts.length}</strong>
              <span>Free + pro guides</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reserved Google AdSense space — top leaderboard */}
      <div className="container promo-top">
        <AdSlot variant="leaderboard" />
      </div>

      {featured && featuredYoutubeId && featuredGuide && (
        <section className="section" id="featured" style={{ paddingBottom: 16 }}>
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Featured premiere</div>
                <h2>Watch it. Then make it.</h2>
                <p>
                  Hit the gold <strong>Steps</strong> button under the video to
                  open the complete guide — the free route and the pro route.
                </p>
              </div>
              <Link href={`/post/${featured.slug}`} className="read-link">
                Open full breakdown →
              </Link>
            </div>

            <div className="featured-frame">
              <div className="featured-video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${featuredYoutubeId}`}
                  title={featured.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <StepsGuide
                title={featured.title}
                freeSteps={featuredGuide.free}
                paidSteps={featuredGuide.paid}
                tools={resolveTools(featuredGuide.tools)}
              />

              <div className="featured-copy">
                <div>
                  {featured.tags.length > 0 && (
                    <div className="card-tags">
                      {featured.tags.map((tag) => (
                        <Link
                          key={tag}
                          href={`/tag/${encodeURIComponent(tag)}`}
                          className="tag"
                        >
                          #{tag}
                        </Link>
                      ))}
                    </div>
                  )}
                  <h3>
                    <Link href={`/post/${featured.slug}`}>
                      {featured.title}
                    </Link>
                  </h3>
                  <p>{featured.description}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {hasFeatured && (
        <div className="container">
          <AdSlot variant="leaderboard" />
        </div>
      )}

      <section className="section" id="latest" style={{ paddingTop: 36 }}>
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
              <p>
                Hand-picked from YouTube and Instagram, plus community
                submissions. Every post opens with the video and its complete
                making-of guide.
              </p>
            </div>
            <Link href="/categories" className="read-link">
              All categories →
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="empty">
              <h3>No videos yet</h3>
              <p>
                Be the first to share an AI video that&apos;s trending right
                now.
              </p>
              <Link href="/submit" className="btn btn-primary">
                Submit the first video
              </Link>
            </div>
          ) : (
            <div className="grid-posts">
              {posts.map((post, index) => (
                <Fragment key={post.id}>
                  <PostCard post={post} />
                  {/* Reserved Google AdSense space — in-feed after 6th video */}
                  {index === 5 && posts.length > 6 && (
                    <div className="promo-row">
                      <AdSlot variant="infeed" />
                    </div>
                  )}
                </Fragment>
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
              <Link href="/categories" className="read-link">
                View all →
              </Link>
            </div>
            <div className="chips">
              {tags.slice(0, 16).map((tag) => (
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
          <div className="cta-band">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              Join the swarm
            </div>
            <h2>Found a trending AI video?</h2>
            <p>
              Share it with the community in under a minute — no account
              needed. We&apos;ll pair it with a free and pro step-by-step guide.
            </p>
            <div className="hero-cta">
              <Link href="/submit" className="btn btn-primary">
                Submit a video
              </Link>
              <Link href="/tools" className="btn btn-ghost">
                Explore AI tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reserved Google AdSense space — bottom leaderboard */}
      <div className="container promo-bottom">
        <AdSlot variant="leaderboard" />
      </div>
    </>
  );
}
