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
  title:
    'Eloho Kennedy | Building Internal Web Applications That Replace Manual Workflows',
  description:
    'Software developer building internal web applications that replace manual workflows across HR onboarding, fleet administration, verification, and operational reporting.',
  keywords:
    'Eloho Kennedy, Software Developer, Internal Web Applications, Business Systems Developer, Workflow Automation, Process Digitisation, Full Stack Developer',
  authors: [{ name: 'Eloho Kennedy' }],
  metadataBase: new URL('https://eloho.dev'),
  manifest: '/favicon/site.webmanifest',
  openGraph: {
    title:
      'Eloho Kennedy | Building Internal Web Applications That Replace Manual Workflows',
    description:
      'Software developer building internal web applications that replace manual workflows across HR, fleet management, verification, and operational reporting.',
    siteName: 'eloho.dev',
    images: [
      {
        url: '/Eloho-OG.png',
        width: 1200,
        height: 630,
        alt: 'Eloho Kennedy - Business Systems Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eloho Kennedy | Business Systems Developer',
    description:
      'Building internal web applications that replace manual workflows.',
    images: ['/Eloho-OG.png'],
    creator: '@elohokennedy',
  },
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
      </head>
      <body className="font-sans bg-[#ECE8DF] text-[#141513] min-h-screen flex flex-col">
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
              <Footer />
              <BottomNavBar />
            </ClientProviders>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
