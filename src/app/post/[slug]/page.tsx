import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AdSlot from "@/components/AdSlot";
import PostCard from "@/components/PostCard";
import { getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { formatDate, getDomain, getYouTubeId } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post, 3);
  const youtubeId = getYouTubeId(post.video_url);
  const domain = getDomain(post.video_url);

  return (
    <>
      <div className="article-wrap">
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
          <span className="dot" />
          <span>Source: {domain}</span>
          {post.author ? (
            <>
              <span className="dot" />
              <span>Shared by {post.author}</span>
            </>
          ) : null}
        </div>

        {post.tags.length > 0 && (
          <div className="card-tags" style={{ marginBottom: 22 }}>
            {post.tags.map((tag) => (
              <Link key={tag} href={`/tag/${encodeURIComponent(tag)}`} className="tag">
                #{tag}
              </Link>
            ))}
          </div>
        )}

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

        <div className="prose">
          <p>{post.description}</p>
        </div>

        {youtubeId && (
          <div style={{ marginTop: 24 }}>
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

        <AdSlot minHeight={120} />
      </div>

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