import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty" style={{ marginTop: 80, marginBottom: 80 }}>
        <h3 style={{ fontSize: 48, marginBottom: 4 }}>404</h3>
        <h3>This page doesn&apos;t exist</h3>
        <p>The video may have been removed, or the link is wrong.</p>
        <Link href="/" className="btn btn-primary">
          Back to trending videos
        </Link>
      </div>
    </div>
  );
}