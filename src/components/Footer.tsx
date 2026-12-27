import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.5l2.4 6.1 6.1 2.4-6.1 2.4L12 19.5l-2.4-6.1L3.5 11l6.1-2.4L12 2.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span>
              AI <span className="brand-gold">TrendBlog</span>
            </span>
          </Link>
          <p>
            Your daily digest of the most-watched AI-generated videos on
            YouTube and Instagram — with step-by-step guides showing exactly
            how to make each one, free or pro.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Explore</h4>
            <Link href="/">Latest videos</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/tools">AI tools</Link>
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
        © {new Date().getFullYear()} AI TrendBlog. All rights reserved. This
        site is supported by advertising.
      </div>
    </footer>
  );
}
