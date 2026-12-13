import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { LangProvider } from '@/components/ui/lang';
import { ExploreLayer } from '@/components/explore/ExploreLayer';
import { LANGS, dirOf, isLang, tr } from '@/lib/i18n';

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const t = tr((await params).lang);
  return {
    title: { default: t('Reject2Value · لرجيعك قيمة', 'Reject2Value · Your brine has value'), template: '%s · Reject2Value' },
    description: t(
      'منصة سعودية تقيس قيمة رجيع محطات التحلية، وتوثّقها مخبريًا، وتربطها بالشركات والمستثمرين المهتمين',
      'A Saudi platform that measures the value in desalination brine, verifies it in the lab, and connects it with the companies and investors who want it',
    ),
    icons: { icon: '/favicon.svg' },
  };
}

export const viewport: Viewport = { themeColor: '#0C1975', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
        />
      </head>
      <body><LangProvider lang={lang}>{children}<ExploreLayer /></LangProvider></body>
    </html>
  );
}
