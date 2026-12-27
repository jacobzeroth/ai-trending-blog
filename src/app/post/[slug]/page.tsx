import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";
import PostCard from "@/components/PostCard";
import StepsGuide from "@/components/StepsGuide";
import { getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { getGuide } from "@/lib/guides";
import { resolveTools } from "@/lib/tools";
import {
  formatDate,
  getDomain,
  getInstagramEmbedUrl,
  getYouTubeId,
} from "@/lib/utils";

export const dynamic = "force-dynamic";

const SITE_URL = "https://ai-trending-blog.vercel.app";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const url = `${SITE_URL}/post/${post.slug}`;
  const image = `${SITE_URL}/og-image.png`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post, 3);
  const youtubeId = getYouTubeId(post.video_url);
  const instagramEmbed = getInstagramEmbedUrl(post.video_url);
  const domain = getDomain(post.video_url);
  const guide = getGuide(post);
  const tools = resolveTools(guide.tools);

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to make: ${post.title}`,
    description: post.description,
    step: [
      ...guide.free.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: `Free method — step ${i + 1}`,
        text,
      })),
      ...guide.paid.map((text, i) => ({
        "@type": "HowToStep",
        position: guide.free.length + i + 1,
        name: `Pro method — step ${i + 1}`,
        text,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="article-wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          {post.tags[0] ? (
            <>
              <Link href={`/tag/${encodeURIComponent(post.tags[0])}`}>
                {post.tags[0]}
              </Link>
              <span>/</span>
            </>
          ) : null}
          <span>{post.title}</span>
        </nav>

        <h1 className="article-title">{post.title}</h1>

        <div className="article-meta">
          <span>{formatDate(post.created_at)}</span>
          <span className="dot" aria-hidden="true" />
          <span>Source: {domain}</span>
          {post.author ? (
            <>
              <span className="dot" aria-hidden="true" />
              <span>Shared by {post.author}</span>
            </>
          ) : null}
        </div>

        {post.tags.length > 0 && (
          <div className="article-tags">
            {post.tags.map((tag) => (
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

        {/* Reserved Google AdSense space — top leaderboard, kept above the video */}
        <AdSlot variant="leaderboard" />

        {youtubeId ? (
          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={post.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ) : instagramEmbed ? (
          <div className="ig-frame">
            <iframe
              src={instagramEmbed}
              title={post.title}
              className="ig-embed"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              scrolling="no"
              frameBorder={0}
            />
          </div>
        ) : (
          <div className="watch-card">
            <div>
              <h3>Watch this AI video</h3>
              <p>This video is hosted on {domain}. Opens in a new tab.</p>
            </div>
            <a
              href={post.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Watch on {domain} ↗
            </a>
          </div>
        )}

        {/* Gold "Steps" button — reveals the full free + paid step-by-step guide */}
        <StepsGuide
          title={post.title}
          freeSteps={guide.free}
          paidSteps={guide.paid}
          tools={tools}
        />

        <div className="prose">
          <p>{post.description}</p>
        </div>

        {(youtubeId || instagramEmbed) && (
          <div className="article-actions">
            <a
              href={post.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Open on {domain} ↗
            </a>
          </div>
        )}

        {/* Reserved Google AdSense space — bottom of article, before Related */}
        <AdSlot variant="rectangle" />
      </article>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Keep watching</div>
                <h2>Related AI videos</h2>
              </div>
            </div>
            <div className="grid-posts">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
