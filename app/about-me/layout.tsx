import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'About | Eloho Kennedy',
  description:
    'Background, experience, and approach of Eloho Kennedy, a software developer building internal web applications that replace manual workflows.',
  keywords:
    'Eloho Kennedy, Business Systems Developer, Internal Tools Developer, Software Developer Nigeria, Gopsal Global, University of Benin',
  openGraph: {
    url: 'https://eloho.dev/about-me',
    images: DEFAULT_OG_IMAGES,
  },
};

export default function AboutMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
