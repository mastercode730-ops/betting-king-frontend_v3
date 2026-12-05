import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found (404) | Fast Matka Satta',
  description: 'The page you requested could not be found on Fast Matka Satta. Return to live results, monthly charts, or editorial articles.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
        background: 'var(--bg, #190d2e)',
        color: '#ffffff',
      }}
    >
      <div
        style={{
          maxWidth: 520,
          width: '100%',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,215,0,0.28)',
          borderRadius: 16,
          padding: '36px 24px',
        }}
      >
        <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', color: '#facc15', marginBottom: 8 }}>
          ERROR 404
        </p>
        <h1 style={{ fontSize: 30, fontWeight: 800, margin: '0 0 12px' }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.78)', lineHeight: 1.6, marginBottom: 24 }}>
          The page or chart URL you visited may have been moved or does not exist. Use the links below to continue browsing Fast Matka Satta.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          <Link
            href="/"
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              background: '#facc15',
              color: '#111827',
              fontWeight: 800,
              textDecoration: 'none',
            }}
          >
            🏠 Back to Live Results
          </Link>
          <Link
            href="/blog"
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontWeight: 700,
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            📰 Editorial Blog
          </Link>
          <Link
            href="/#monthly-chart"
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontWeight: 700,
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            📊 Monthly Chart
          </Link>
        </div>
      </div>
    </main>
  );
}
