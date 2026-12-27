import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AI TrendBlog handles your data and advertising cookies.",
};

export default function PrivacyPage() {
  return (
    <div className="article-wrap">
      <div className="page-head" style={{ paddingTop: 8 }}>
        <div className="eyebrow">Legal</div>
        <h1>Privacy Policy</h1>
        <p>
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="prose" style={{ marginTop: 16 }}>
        <p>
          This Privacy Policy explains how AI TrendBlog (&quot;we&quot;,
          &quot;us&quot;) handles information when you visit this website.
        </p>

        <h2>Information we collect</h2>
        <p>
          You can browse AI TrendBlog without creating an account. If you submit
          a video, we store the title, description, video link, tags and the
          optional display name you provide, so the post can be shown on the
          site.
        </p>

        <h2>Advertising and cookies</h2>
        <p>
          We use Google AdSense to display ads. Google and its partners may use
          cookies and similar technologies to serve ads based on your prior
          visits to this or other websites. You can learn more about how Google
          uses data from sites that use its services at{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&apos;s Privacy &amp; Terms
          </a>
          .
        </p>
        <p>
          You can opt out of personalised advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <h2>Referral links</h2>
        <p>
          Some links to AI tools may be referral or affiliate links. If you sign
          up through them, we may earn a commission at no extra cost to you.
        </p>

        <h2>Third-party links</h2>
        <p>
          Posts may link to external websites and video platforms. We are not
          responsible for the privacy practices or content of those sites.
        </p>

        <h2>Contact</h2>
        <p>
          If you have any questions about this policy, please contact us through
          the site&apos;s owner.
        </p>
      </div>
    </div>
  );
}
