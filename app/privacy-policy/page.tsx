import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '~/components/Navbar';
import { RailTicks } from '~/components/Motion';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy | Eloho Kennedy',
  description:
    'How Eloho Kennedy collects, uses, and protects information shared on eloho.dev.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Eloho Kennedy',
    description:
      'How Eloho Kennedy collects, uses, and protects information shared on eloho.dev.',
    url: 'https://eloho.dev/privacy-policy',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Eloho Kennedy',
    description:
      'How Eloho Kennedy collects, uses, and protects information shared on eloho.dev.',
    images: ['/Eloho-OG.png'],
  },
};

const policySections = [
  {
    id: 'information-collected',
    title: '1. Information collected',
    bullets: [
      'Contact details you submit through the contact form (your name, email address, and message).',
      'Optional details you enter if you use a tool hosted on this site (such as a website link or email address for a report you request).',
      'Basic visit statistics (such as pages visited, browser type, and device type) to understand how visitors use the site.',
    ],
  },
  {
    id: 'how-information-is-used',
    title: '2. How information is used',
    bullets: [
      'To reply to inquiries about a software role or an internal web application project.',
      'To send any report or guide you request on the site.',
      'To keep the site reliable and improve clarity.',
    ],
  },
  {
    id: 'confidentiality',
    title: '3. Client confidentiality and sample previews',
    paragraphs: [
      'Details you share about your operations, workflows, or business records stay confidential and are not published without your permission.',
      'Interface previews on eloho.dev use sample data so real client records remain private.',
    ],
  },
  {
    id: 'data-sharing',
    title: '4. Data sharing',
    paragraphs: [
      'I do not sell, rent, or trade your personal information. Limited details pass through trusted email and hosting providers strictly to receive messages, send replies, and measure site traffic.',
    ],
  },
  {
    id: 'security',
    title: '5. Data security',
    paragraphs: [
      'Standard safeguards protect information submitted through this site. If a security issue ever affects your submitted details, I will notify you promptly as required by law.',
    ],
  },
  {
    id: 'your-rights',
    title: '6. Your rights',
    bullets: [
      'Ask for a copy of the personal contact details you submitted.',
      'Ask to correct or delete your message history or email address.',
      'Opt out of any optional email updates at any time.',
    ],
  },
  {
    id: 'cookies',
    title: '7. Cookies and site measurement',
    paragraphs: [
      'This site uses standard cookies for basic functionality and traffic measurement. You can disable or clear cookies anytime in your browser settings.',
    ],
  },
  {
    id: 'children',
    title: "8. Children's privacy",
    paragraphs: [
      'This site is for professional and business visitors, not children under 16. I do not knowingly collect information from children.',
    ],
  },
  {
    id: 'updates',
    title: '9. Updates to this policy',
    paragraphs: [
      'This policy may be updated over time. The latest version and update date always appear on this page.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="pt-28 sm:pt-36">
        <section className="relative section-rails bg-[#F5F4F0] pb-14 sm:pb-16 border-b border-[#141513]/[0.12]">
          <div className="dossier-container space-y-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A4943] hover:text-[#141513] transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <h1 className="display-h1">
                  Privacy <span className="text-[#646159]">Policy.</span>
                </h1>
                <p className="text-base sm:text-lg text-[#4A4943] leading-[1.65] max-w-2xl">
                  How information shared on{' '}
                  <strong className="font-semibold text-[#141513]">
                    eloho.dev
                  </strong>{' '}
                  is collected, used, and protected when you visit the site or
                  reach out about a role or project.
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Last updated
                </p>
                <p className="font-mono text-sm font-medium text-[#141513] mt-1 tabular-data">
                  December 2026
                </p>
              </div>
            </div>
          </div>
          <RailTicks />
        </section>

        <section className="relative section-rails bg-[#FCFBFA] py-16 sm:py-24">
          <div className="dossier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                <div className="rounded-2xl bg-[#F5F4F0] border border-[#141513]/[0.12] p-6 space-y-4">
                  <h2 className="font-display font-semibold text-lg text-[#141513]">
                    Summary
                  </h2>
                  <p className="text-sm text-[#4A4943] leading-relaxed">
                    Your email and message are used only to reply to you.
                    Details you share about your work stay private, and your
                    information is never sold.
                  </p>
                  <div className="pt-4 border-t border-[#141513]/[0.12] space-y-1 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                      Contact
                    </p>
                    <p className="font-medium text-[#141513]">Eloho Kennedy</p>
                    <p className="text-xs text-[#4A4943]">Abuja, Nigeria</p>
                    <a
                      href="mailto:web@eloho.dev"
                      className="inline-block text-sm font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand pt-1"
                    >
                      web@eloho.dev
                    </a>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-8 divide-y divide-[#141513]/[0.12] border-t border-b border-[#141513]/[0.12]">
                {policySections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="py-8 space-y-4"
                  >
                    <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#141513]">
                      {section.title}
                    </h2>

                    {section.paragraphs && (
                      <div className="space-y-3 text-sm sm:text-base text-[#4A4943] leading-[1.7]">
                        {section.paragraphs.map((text) => (
                          <p key={text}>{text}</p>
                        ))}
                      </div>
                    )}

                    {section.bullets && (
                      <ul className="space-y-2.5">
                        {section.bullets.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-sm sm:text-base text-[#4A4943] leading-relaxed"
                          >
                            <span
                              className="font-semibold text-brand"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
          <RailTicks />
        </section>
      </main>
    </>
  );
}
