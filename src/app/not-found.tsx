import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty" style={{ marginTop: 80, marginBottom: 80 }}>
        <div
          className="grad-text"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1,
            marginBottom: 8,
          }}
        >
          404
        </div>
        <h3>This page doesn&apos;t exist</h3>
        <p>The video may have been removed, or the link is wrong.</p>
        <Link href="/" className="btn btn-primary">
          Back to trending videos
        </Link>
      </div>
    </div>
  );
}
