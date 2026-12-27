import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M8 5.5v13l11-6.5L8 5.5Z" fill="currentColor" />
              </svg>
            </span>
            AI TrendBlog
          </Link>
          <p>
            Your daily digest of the best AI-generated videos trending across the
            internet. Curated by the community, free to read.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Explore</h4>
            <Link href="/">Latest videos</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/submit">Submit a video</Link>
          </div>
          <div className="footer-col">
            <h4>Info</h4>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} AI TrendBlog. All rights reserved. This site
        is supported by advertising.
      </div>
    </footer>
  );
}