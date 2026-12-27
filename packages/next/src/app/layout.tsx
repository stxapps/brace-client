import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

import './globals.css';
import './loading.css';
import './patterns.css';

import { InnerLayout } from './inner-layout';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: 'rgb(17, 24, 39)' },
  ],
};

// What search results and shared links show. The date is also CLOSURE_DATE in
//   components/ClosureNotice.tsx; change both together.
const TITLE = 'Brace.to is closing — save links with Bracemark';
const DESCRIPTION = 'Brace.to closes on 31 December 2027 and takes no new accounts. Its successor is Bracemark, an end-to-end encrypted bookmark manager that can import your links.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: 'https://brace.to/twitter-card-image-pattern5.png',
      },
    ],
    siteName: 'Brace.to',
    url: 'https://brace.to',
    type: 'website',
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://brace.to/twitter-card-image-pattern5.png'],
    card: 'summary_large_image',
    site: '@bracedotto',
  },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="antialiased">
        <InnerLayout>
          {children}
        </InnerLayout>
        <Script id="ios-viewport-mod" strategy="afterInteractive">{`
          const isIPadIPhoneIPod = () => {
            const ua = navigator.userAgent;
            if (/iPad|iPhone|iPod/.test(ua)) {
              return true;
            }
            if (/Mac OS X/.test(ua) && /Safari/.test(ua) && !/Chrome/.test(ua) && !/Firefox/.test(ua)) {
              return true;
            }
            return false;
          };

          const addMaximumScaleToMetaViewport = () => {
            const el = document.querySelector('meta[name=viewport]');
            if (el !== null) {
              let content = el.getAttribute('content');
              const re = /maximum\-scale=[0-9\.]+/g;

              if (re.test(content)) content = content.replace(re, 'maximum-scale=1.0');
              else content = [content, 'maximum-scale=1.0'].join(', ');

              el.setAttribute('content', content);
            }
          };

          if (isIPadIPhoneIPod()) addMaximumScaleToMetaViewport();
        `}</Script>
        <Script src="https://cdn.paddle.com/paddle/paddle.js" />
      </body>
    </html>
  );
}
