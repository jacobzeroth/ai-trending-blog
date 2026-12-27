import Link from "next/link";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="AI TrendBlog home">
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

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/" className="nav-link hide-mobile">
            Home
          </Link>
          <Link href="/categories" className="nav-link">
            Categories
          </Link>
          <Link href="/tools" className="nav-link hide-mobile">
            Tools
          </Link>
          <Link href="/about" className="nav-link hide-mobile">
            About
          </Link>
          <Link
            href="/submit"
            className="btn btn-primary btn-sm nav-cta"
            style={{ marginLeft: 8 }}
          >
            <span className="nav-cta-full">+ Submit Video</span>
            <span className="nav-cta-short">+ Submit</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
