import Link from "next/link";
import type { Post } from "@/lib/types";
import { formatDate, getDomain, getVideoThumbnail, gradientFor } from "@/lib/utils";

export default function PostCard({ post }: { post: Post }) {
  const thumb = getVideoThumbnail(post.video_url);
  const tags = post.tags ?? [];

  return (
    <article className="card">
      <Link
        href={`/post/${post.slug}`}
        className="card-media"
        style={thumb ? undefined : { background: gradientFor(post.title) }}
        aria-label={post.title}
      >
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumb} alt="" loading="lazy" />
        ) : (
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-head)",
              fontSize: 44,
              fontWeight: 700,
              color: "rgba(255,255,255,0.92)",
              textShadow: "0 4px 20px rgba(0,0,0,0.25)",
            }}
          >
            {post.title.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="card-play" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M8 5.5v13l11-6.5L8 5.5Z" fill="currentColor" />
          </svg>
        </span>
      </Link>

      <div className="card-body">
        {tags.length > 0 && (
          <div className="card-tags">
            {tags.slice(0, 3).map((tag) => (
              <Link key={tag} href={`/tag/${encodeURIComponent(tag)}`} className="tag">
                {tag}
              </Link>
            ))}
          </div>
        )}

        <h3 className="card-title">
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="card-desc">{post.description}</p>

        <div className="card-foot">
          <span>
            {formatDate(post.created_at)} · {getDomain(post.video_url)}
          </span>
          <Link href={`/post/${post.slug}`} className="read-link">
            Watch →
          </Link>
        </div>
      </div>
    </article>
  );
}