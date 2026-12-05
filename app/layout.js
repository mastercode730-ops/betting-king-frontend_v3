import Script from 'next/script';
import './globals.css';

const SITE_TITLE = 'Satta King Live Results 2026 | Gali Desawar Matka Chart';
const SITE_DESC =
  'Check fast Satta King Live results 2026 for Gali, Desawar, Faridabad, and Ghaziabad with updated historical charts, daily schedules, and verification guides.';

export const metadata = {
  metadataBase: new URL('https://fastmatkasatta.com'),
  title: SITE_TITLE,
  description: SITE_DESC,
  keywords: [
    'Satta King Live',
    'Gali Desawar result',
    'Faridabad Ghaziabad chart',
    'Fast Matka Satta',
    'historical charts 2026',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    url: 'https://fastmatkasatta.com',
    siteName: 'Fast Matka Satta',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'Fast Matka Satta Live Results',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESC,
    images: ['/favicon.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  verification: {
    google: 'U-5Zhz65SxIHA9xDAUnqZWXKc3cYdAvBfTzIIweGOEU',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Fast Matka Satta',
  url: 'https://fastmatkasatta.com',
  description: SITE_DESC,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="alternate" type="text/plain" title="LLMs Guide" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Google Tag Manager (non-blocking) */}
        <Script
          id="gtm-src"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5FKGC596"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="central-admin-client"
          src="https://central-admin-system.onrender.com/client.js"
          data-site-id="betting-king-frontend_v3"
          strategy="lazyOnload"
        />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5FKGC596"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
      </body>
    </html>
  );
}
