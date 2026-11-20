import './globals.css';

export const metadata = {
  metadataBase: new URL('https://fastmatkasatta.com'),
  title: 'Satta King Live — Superfast Live Results 2026 | Gali Desawar Chart',
  description: 'Satta King Live — Watch real-time Gali, Desawar, Ghaziabad, Faridabad results as they happen. Full monthly chart archive for all satta games 2026.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Satta King Live — Superfast Live Results 2026 | Gali Desawar Chart',
    description: 'Satta King Live — Watch real-time Gali, Desawar, Ghaziabad, Faridabad results as they happen. Full monthly chart archive for all satta games 2026.',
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
    title: 'Satta King Live — Superfast Live Results 2026 | Gali Desawar Chart',
    description: 'Satta King Live — Watch real-time Gali, Desawar, Ghaziabad, Faridabad results as they happen. Full monthly chart archive for all satta games 2026.',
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
  description: 'Satta King Live — Watch real-time Gali, Desawar, Ghaziabad, Faridabad results as they happen. Full monthly chart archive for all satta games 2026.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MLWSH9V8');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script src="https://central-admin-system.onrender.com/client.js" data-site-id="betting-king-frontend_v3" async />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MLWSH9V8"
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
