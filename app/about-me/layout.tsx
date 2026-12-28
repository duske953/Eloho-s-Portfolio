import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Eloho Kennedy',
  description:
    'Background, experience, and approach of Eloho Kennedy, a software developer turning manual and fragmented business processes into unified digital systems.',
  keywords:
    'Eloho Kennedy, Business Systems Developer, Internal Tools Developer, Software Developer Nigeria, Gopsal Global, University of Benin',
  openGraph: {
    url: 'https://eloho.dev/about-me',
  },
};

export default function AboutMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
