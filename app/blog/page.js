import Link from 'next/link';
import { BLOG_POSTS, SITE_URL } from '../../lib/blogs';

export const metadata = {
  title: 'Editorial & Consumer Awareness Guides | Fast Matka Satta',
  description:
    'Read independent editorial articles and consumer awareness guides on verifying online result updates, checking timestamps, source transparency, and reading public archives.',
  alternates: {
    canonical: '/blog',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Editorial & Consumer Awareness Guides | Fast Matka Satta',
    description:
      'Independent editorial articles and consumer awareness guides from the Fast Matka Satta Editorial Desk.',
    url: `${SITE_URL}/blog`,
    siteName: 'Fast Matka Satta',
    locale: 'en_IN',
    type: 'website',
  },
};

const blogListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Fast Matka Satta Editorial',
  description:
    'Independent informational journalism and consumer awareness articles on verifying online result pages and archives.',
  url: `${SITE_URL}/blog`,
  publisher: {
    '@type': 'Organization',
    name: 'Fast Matka Satta',
    url: SITE_URL,
  },
  blogPost: BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    url: `${SITE_URL}/${post.slug}`,
    datePublished: `${post.publishedDate}T00:00:00+05:30`,
    dateModified: `${post.updatedDate}T00:00:00+05:30`,
    image: `${SITE_URL}${post.image.src}`,
  })),
};

export default function BlogIndexPage() {
  return (
    <div id="wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
      />

      <header className="appbar">
        <Link
          href="/"
          className="burger"
          style={{ textDecoration: 'none', color: 'var(--gold)', fontSize: '16px', fontWeight: 700 }}
        >
          ← Home
        </Link>
        <span className="title">FASTMATKASATTA.COM</span>
      </header>

      <main className="wrap editorial-page-container">
        <nav aria-label="Breadcrumb" className="editorial-breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Blog</span>
        </nav>

        <section className="editorial-card">
          <div className="legal-header">
            <span className="legal-badge">Editorial &amp; Guides</span>
            <h1 className="editorial-title">Editorial Articles</h1>
            <p className="legal-subtitle">
              Independent informational articles focused on verification habits, source transparency, and consumer awareness.
            </p>
          </div>

          <div className="blog-index-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="blog-index-card">
                <Link href={`/${post.slug}`} className="blog-index-thumb-link">
                  <img
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    loading="lazy"
                    decoding="async"
                    className="blog-index-thumb"
                  />
                </Link>
                <div className="blog-index-content">
                  <div className="blog-index-meta">
                    <span className="blog-index-cat">{post.category}</span>
                    <span>•</span>
                    <time dateTime={post.publishedDate}>{post.publishedDateDisplay}</time>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="blog-index-title">
                    <Link href={`/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-index-desc">{post.metaDescription}</p>
                  <div className="blog-index-footer">
                    <span className="blog-index-author">By {post.author.name}</span>
                    <Link href={`/${post.slug}`} className="blog-read-more">
                      Read article →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="legal-footer-nav">
            <Link href="/" className="app-btn">
              ← Back to Home
            </Link>
            <div className="legal-links-inline">
              <Link href="/privacy">Privacy Policy</Link>
              <span>•</span>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <span>•</span>
              <Link href="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
