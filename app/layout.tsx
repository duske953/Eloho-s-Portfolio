import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import './tailwind.css';
import { GoogleTagManager } from '@next/third-parties/google';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.min.css';
import { BottomNavBar } from './components/Navbar';
import ClientProviders from './ClientProviders';
import {
  Bricolage_Grotesque,
  Public_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import NowPlaying from './components/NowPlaying';
import CommandPalette from './components/CommandPalette';
import Maintenance from './components/Maintenance';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eloho Kennedy | Building Internal Web Applications',
  description:
    'Software developer building internal web applications that replace manual workflows, shared spreadsheets, and slow paper or email handoffs.',
  keywords:
    'Eloho Kennedy, Software Developer, Internal Web Applications, Manual Workflow Replacement, Internal Tools Developer, Full Stack Developer',
  authors: [{ name: 'Eloho Kennedy', url: 'https://eloho.dev' }],
  metadataBase: new URL('https://eloho.dev'),
  openGraph: {
    title: 'Eloho Kennedy | Building Internal Web Applications',
    description:
      'Software developer building internal web applications that replace manual workflows, shared spreadsheets, and slow paper or email handoffs.',
    url: 'https://eloho.dev',
    siteName: 'eloho.dev',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eloho Kennedy | Building Internal Web Applications',
    description:
      'Software developer building internal web applications that replace manual workflows.',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://eloho.dev/#person',
      name: 'Eloho Kennedy',
      alternateName: 'eloho.dev',
      url: 'https://eloho.dev',
      mainEntityOfPage: {
        '@id': 'https://eloho.dev/#webpage',
      },
      image: 'https://eloho.dev/Eloho-OG.png',
      jobTitle: 'Software Developer',
      description:
        'Software developer building internal web applications that replace manual workflows.',
      knowsAbout: [
        'Internal Web Applications',
        'Manual Workflow Replacement',
        'Full Stack Web Development',
        'Operations Dashboards',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Gopsal Global Limited',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Benin',
      },
      sameAs: [
        'https://linkedin.com/in/eloho-kennedy-65b731139',
        'https://github.com/duske953',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://eloho.dev/#website',
      name: 'Eloho Kennedy',
      alternateName: 'eloho.dev',
      url: 'https://eloho.dev',
      publisher: {
        '@id': 'https://eloho.dev/#person',
      },
      about: {
        '@id': 'https://eloho.dev/#person',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://eloho.dev/#webpage',
      url: 'https://eloho.dev',
      name: 'Eloho Kennedy | Building Internal Web Applications',
      isPartOf: {
        '@id': 'https://eloho.dev/#website',
      },
      mainEntity: {
        '@id': 'https://eloho.dev/#person',
      },
    },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <GoogleTagManager gtmId="GTM-5W8WTZ8S" />
        <meta name="apple-mobile-web-app-title" content="Eloho Kennedy" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans bg-[#F5F4F0] text-[#141513] min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {process.env.TYPE === 'MAINTENANCE' ? (
            <Maintenance />
          ) : (
            <ClientProviders>
              <div className="flex-1">{children}</div>
              <ToastContainer
                bodyClassName="font-sans text-sm"
                autoClose={5000}
                hideProgressBar={true}
                theme="light"
              />
              <NowPlaying />
              <CommandPalette />
              <Footer />
              <BottomNavBar />
            </ClientProviders>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
