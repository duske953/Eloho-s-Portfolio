import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'About | Eloho Kennedy',
  description:
    'Background, experience, and approach of Eloho Kennedy, a software developer building internal web applications that replace manual workflows.',
  keywords:
    'Eloho Kennedy, Software Developer, Internal Web Applications, Manual Workflow Replacement, Internal Tools Developer, Gopsal Global, University of Benin',
  alternates: {
    canonical: '/about-me',
  },
  openGraph: {
    title: 'About | Eloho Kennedy',
    description:
      'Background, experience, and approach of Eloho Kennedy, a software developer building internal web applications that replace manual workflows.',
    url: 'https://eloho.dev/about-me',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Eloho Kennedy',
    description:
      'Software developer building internal web applications that replace manual workflows.',
    images: ['/Eloho-OG.png'],
  },
};

export default function AboutMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
