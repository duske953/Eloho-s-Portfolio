import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '~/components/Navbar';
import { RailTicks } from '~/components/Motion';

export const metadata: Metadata = {
  title: 'Page Not Found | Eloho Kennedy',
  description: 'The page you requested could not be found on eloho.dev.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="pt-28 sm:pt-36">
        <section className="relative section-rails bg-[#F5F4F0] py-24 sm:py-32 border-b border-[#141513]/[0.12]">
          <div className="dossier-container">
            <div className="max-w-xl space-y-6">
              <h1 className="display-h1">
                Page not found <span className="text-[#646159]">(404).</span>
              </h1>
              <p className="text-base sm:text-lg text-[#4A4943] leading-[1.65]">
                The link you followed may have moved or no longer exists. Head
                back to the homepage to view selected work or get in touch.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-deep text-[#FCFBFA] px-6 py-3 text-sm font-semibold transition-colors"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Return to home
                </Link>
                <Link
                  href="/#proof"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141513] hover:text-brand underline decoration-[#141513]/35 hover:decoration-brand px-1 py-2 transition-colors"
                >
                  View selected work
                </Link>
              </div>
            </div>
          </div>
          <RailTicks />
        </section>
      </main>
    </>
  );
}
