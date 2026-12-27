import Link from "next/link";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="AI TrendBlog home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M8 5.5v13l11-6.5L8 5.5Z" fill="currentColor" />
            </svg>
          </span>
          AI TrendBlog
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/categories" className="nav-link">
            Categories
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
          <Link href="/submit" className="btn btn-primary btn-sm" style={{ marginLeft: 8 }}>
            + Submit Video
          </Link>
        </nav>
      </div>
    </header>
  );
}