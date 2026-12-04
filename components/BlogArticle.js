import Link from 'next/link';
import { SITE_URL } from '../lib/blogs';

export default function BlogArticle({ post }) {
  const canonicalUrl = `${SITE_URL}/${post.slug}`;
  const imageUrl = `${SITE_URL}${post.image.src}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: post.image.width,
      height: post.image.height,
      caption: post.image.caption,
    },
    datePublished: `${post.publishedDate}T00:00:00+05:30`,
    dateModified: `${post.updatedDate}T00:00:00+05:30`,
    author: {
      '@type': post.author.type || 'Organization',
      name: post.author.name,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Fast Matka Satta',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    keywords: [post.primaryKeyword, ...post.supportingKeywords].join(', '),
    inLanguage: 'en-IN',
    ...(post.sources?.length
      ? { citation: post.sources.map((source) => source.url) }
      : {}),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_URL}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div id="wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ── EDITORIAL TOP BAR (No H1 here so article title is the sole H1) ── */}
      <header className="appbar">
        <Link
          href="/"
          className="burger"
          style={{ textDecoration: 'none', color: 'var(--gold)', fontSize: '16px', fontWeight: 700 }}
        >
          ← Home
        </Link>
        <Link
          href="/blog"
          className="title"
          style={{ textDecoration: 'none' }}
        >
          FASTMATKASATTA.COM
        </Link>
        <nav aria-label="Editorial Navigation" className="editorial-nav-links">
          <Link href="/blog" className="app-btn editorial-nav-btn">
            Editorial
          </Link>
        </nav>
      </header>

      <main className="wrap editorial-page-container">
        {/* ── BREADCRUMB ── */}
        <nav aria-label="Breadcrumb" className="editorial-breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Editorial Article</span>
        </nav>

        <article className="editorial-card">
          {/* ── ARTICLE HEADER ── */}
          <header className="editorial-header">
            <span className="legal-badge">{post.category}</span>
            <h1 className="editorial-title">{post.title}</h1>

            <div className="editorial-meta">
              <span className="editorial-byline">
                By <strong>{post.author.name}</strong>
              </span>
              <span className="editorial-meta-sep" aria-hidden="true">•</span>
              <span>
                Published{' '}
                <time dateTime={post.publishedDate}>{post.publishedDateDisplay}</time>
              </span>
              {post.updatedDate && post.updatedDate !== post.publishedDate && (
                <>
                  <span className="editorial-meta-sep" aria-hidden="true">•</span>
                  <span>
                    Updated{' '}
                    <time dateTime={post.updatedDate}>{post.updatedDateDisplay}</time>
                  </span>
                </>
              )}
              <span className="editorial-meta-sep" aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
          </header>

          {/* ── FEATURED IMAGE WITH ALT TEXT & CAPTION ── */}
          <figure className="editorial-figure">
            <div className="editorial-image-frame">
              <img
                src={post.image.src}
                alt={post.image.alt}
                width={post.image.width}
                height={post.image.height}
                loading="eager"
                decoding="async"
                className="editorial-image"
              />
            </div>
            <figcaption className="editorial-caption">
              {post.image.caption}
            </figcaption>
          </figure>

          {/* ── ARTICLE BODY SECTIONS (Supplied section titles as H2) ── */}
          <div className="editorial-body">
            {post.sections.map((section, idx) => (
              <section key={idx} className="editorial-section">
                <h2>{section.heading}</h2>

                {section.paragraphs?.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}

                {section.orderedList && (
                  <ol className="editorial-checklist">
                    {section.orderedList.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <strong>{item.lead}</strong> {item.body}
                      </li>
                    ))}
                  </ol>
                )}

                {section.unorderedList && (
                  <ul className="editorial-bullet-list">
                    {section.unorderedList.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* ── SOURCES SECTION (H2) ── */}
            {post.sources && post.sources.length > 0 && (
              <section className="editorial-section editorial-sources-box">
                <h2>Sources</h2>
                <ul className="editorial-sources-list">
                  {post.sources.map((source, idx) => (
                    <li key={idx}>
                      <strong>{source.label}:</strong>{' '}
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.url}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* ── EDITORIAL & INFORMATIONAL NOTES ── */}
          <aside className="editorial-notes-box" aria-label="Editorial Notes">
            {post.editorialNote && (
              <p className="editorial-note-text">{post.editorialNote}</p>
            )}
            {post.disclaimerNote && (
              <p className="editorial-disclaimer-text">{post.disclaimerNote}</p>
            )}
          </aside>

          {/* ── CLEAN EDITORIAL FOOTER NAV ── */}
          <div className="legal-footer-nav">
            <div className="editorial-footer-actions">
              <Link href="/blog" className="app-btn">
                ← All Editorial Articles
              </Link>
              <Link href="/" className="app-btn">
                Home
              </Link>
            </div>
            <div className="legal-links-inline">
              <Link href="/privacy">Privacy Policy</Link>
              <span>•</span>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <span>•</span>
              <Link href="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
