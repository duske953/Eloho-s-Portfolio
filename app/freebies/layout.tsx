import { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Free Tools | Eloho Kennedy',
  description:
    'Archived browser utilities built earlier for checking website performance, security headers, and link previews.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    url: 'https://eloho.dev/freebies',
    images: DEFAULT_OG_IMAGES,
  },
};

export default function FreebiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
