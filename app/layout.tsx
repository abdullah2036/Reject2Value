import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Reject2Value · لرجيعك قيمة', template: '%s · Reject2Value' },
  description: 'منصة سعودية تقيس قيمة رجيع محطات التحلية، وتوثّقها مخبريًا، وتربطها بالشركات والمستثمرين المهتمين',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#0C1975', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
