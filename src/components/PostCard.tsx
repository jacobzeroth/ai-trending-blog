import Link from "next/link";
import type { Post } from "@/lib/types";
import {
  formatDate,
  getDomain,
  getVideoPlatform,
  getVideoThumbnail,
  gradientFor,
  type VideoPlatform,
} from "@/lib/utils";

function PlatformBadge({ platform }: { platform: VideoPlatform }) {
  if (platform === "youtube") {
    return (
      <span className="card-platform card-platform--youtube">
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 5.5v13l11-6.5L8 5.5Z" />
        </svg>
        YouTube
      </span>
    );
  }

  if (platform === "instagram") {
    return (
      <span className="card-platform card-platform--instagram">
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        Instagram Reel
      </span>
    );
  }

  return <span className="card-platform">Video</span>;
}

export default function PostCard({ post }: { post: Post }) {
  const platform = getVideoPlatform(post.video_url);
  const thumb = getVideoThumbnail(post.video_url, post.slug);
  const tags = post.tags ?? [];
  const isInstagram = platform === "instagram";

  return (
    <article className="card">
      <Link
        href={`/post/${post.slug}`}
        className={`card-media${isInstagram ? " card-media--ig" : ""}`}
        style={thumb ? undefined : { background: gradientFor(post.title) }}
        aria-label={post.title}
      >
        {thumb ? (
          <>
            {isInstagram && (
              <span
                className="card-media-backdrop"
                style={{ backgroundImage: `url(${thumb})` }}
                aria-hidden="true"
              />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              loading="lazy"
              className={isInstagram ? "card-media-portrait" : undefined}
            />
          </>
        ) : (
          <span className="card-media-letter" aria-hidden="true">
            {post.title.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="card-ribbon">✦ Free + Pro steps</span>
        <PlatformBadge platform={platform} />
        <span className="card-play" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M8 5.5v13l11-6.5L8 5.5Z" fill="currentColor" />
          </svg>
        </span>
      </Link>

      <div className="card-body">
        {tags.length > 0 && (
          <div className="card-tags">
            {tags.slice(0, 3).map((tag) => (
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

        <h3 className="card-title">
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="card-desc">{post.description}</p>

        <div className="card-foot">
          <span>
            {formatDate(post.created_at)} · {getDomain(post.video_url)}
          </span>
          <Link href={`/post/${post.slug}`} className="read-link">
            Watch + Steps →
          </Link>
        </div>
      </div>
    </article>
  );
}
