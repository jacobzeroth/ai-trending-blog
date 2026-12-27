"use client";

import { useState } from "react";
import Link from "next/link";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { isValidUrl, makeSlug, parseTags } from "@/lib/utils";

export default function SubmitPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [author, setAuthor] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setCreatedSlug(null);

    if (!isSupabaseConfigured) {
      setError("Submissions are temporarily unavailable. Please try again later.");
      return;
    }

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    const cleanUrl = videoUrl.trim();

    if (cleanTitle.length < 4) {
      setError("Please enter a title with at least 4 characters.");
      return;
    }
    if (cleanDescription.length < 10) {
      setError("Please write a short description (at least 10 characters).");
      return;
    }
    if (!isValidUrl(cleanUrl)) {
      setError("Please enter a valid video URL starting with http:// or https://");
      return;
    }

    setSubmitting(true);

    try {
      const supa = getSupabase();
      const slug = makeSlug(cleanTitle);
      const tags = parseTags(tagsInput);

      const { error: insertError } = await supa.from("blog_posts").insert({
        title: cleanTitle,
        description: cleanDescription,
        video_url: cleanUrl,
        tags,
        slug,
        author: author.trim() || null,
      });

      if (insertError) throw insertError;

      setCreatedSlug(slug);
      setTitle("");
      setDescription("");
      setVideoUrl("");
      setTagsInput("");
      setAuthor("");
    } catch (err) {
      console.error("Submit error:", err);
      setError(
        err instanceof Error
          ? `Could not publish your post: ${err.message}`
          : "Could not publish your post. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="article-wrap">
      <div className="page-head" style={{ paddingTop: 8 }}>
        <div className="eyebrow">Community</div>
        <h1>Submit an AI trending video</h1>
        <p>
          Share a viral AI-generated video with the community. Your post goes live
          instantly — no account needed.
        </p>
      </div>

      <div className="form-card" style={{ marginTop: 24 }}>
        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {createdSlug && (
          <div className="alert alert-success" role="status">
            🎉 Your video is live!{" "}
            <Link
              href={`/post/${createdSlug}`}
              style={{ fontWeight: 700, textDecoration: "underline" }}
            >
              View your post →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              className="input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. This AI video tool just broke the internet"
              maxLength={120}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              className="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What makes this AI video worth watching? Keep it short and punchy."
              maxLength={600}
              required
            />
            <div className="hint">Up to 600 characters.</div>
          </div>

          <div className="field">
            <label htmlFor="videoUrl">Video URL *</label>
            <input
              id="videoUrl"
              className="input"
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... or https://www.instagram.com/reel/..."
              required
            />
            <div className="hint">
              YouTube and Instagram Reel links are embedded automatically.
              Other links open in a new tab.
            </div>
          </div>

          <div className="field">
            <label htmlFor="tags">Categories / tags</label>
            <input
              id="tags"
              className="input"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="ai, video, sora, trending"
            />
            <div className="hint">
              Separate with commas. Use existing categories when possible.
            </div>
          </div>

          <div className="field">
            <label htmlFor="author">Your name (optional)</label>
            <input
              id="author"
              className="input"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Alex"
              maxLength={40}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner" aria-hidden="true" /> Publishing…
                </>
              ) : (
                "Publish video"
              )}
            </button>
            <Link href="/" className="btn btn-ghost">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}