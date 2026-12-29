'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  FileText,
  Mail,
  FileSpreadsheet,
  AlertCircle,
} from 'lucide-react';
import ContactModal from '~/components/ContactModal';
import SystemUiPreview from '~/components/SystemUiPreview';
import { RailTicks, Reveal, TabPanelFade } from '~/components/Motion';
import { cn } from '~/lib/utils';

const clientPortraits = [
  { src: '/testimonials/Ksenija.jpeg', alt: 'Ksenia Vjazni' },
  { src: '/testimonials/emma.jpg', alt: 'Emmanuel Oghounu' },
  { src: '/testimonials/Natalie.jpeg', alt: 'Natalie Antoshchuk' },
  { src: '/testimonials/Mariia.jpeg', alt: 'Mariia Antoshchuk' },
];

export default function Hero() {
  const [view, setView] = useState<'app' | 'manual'>('app');

  return (
    <section className="relative section-rails bg-[#F5F4F0] pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#141513]/[0.12]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left: Offer + direct action (no kicker/eyebrow above H1) */}
          <div className="lg:col-span-6 space-y-7">
            <h1 className="display-h1">
              Building internal web applications{' '}
              <span className="text-[#646159]">
                that replace manual workflows.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A4943] leading-[1.65] max-w-xl">
              Your team stops chasing emailed forms and conflicting
              spreadsheets. Records, approvals, and daily progress stay in one
              place built around how your people work.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <ContactModal
                btnText="Discuss a Role or Project"
                className="bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
              />

              <Link
                href="#how-i-help"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141513] hover:text-brand underline decoration-[#141513]/35 hover:decoration-brand px-1 py-2 transition-colors"
              >
                See how I can help
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/Eloho Kennedy's resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A4943] hover:text-[#141513] px-1 py-2 transition-colors"
              >
                <FileText className="size-4" aria-hidden="true" />
                Resume
              </Link>
            </div>
          </div>

          {/* Right: First-viewport working thesis (Manual vs. Live App switchboard) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#4A4943]">
                Example: employee onboarding
              </span>
              <div
                role="tablist"
                aria-label="Compare manual workflow and web application"
                className="inline-flex rounded-full bg-[#EAE8E1] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'manual'}
                  onClick={() => setView('manual')}
                  className={cn(
                    'relative px-3.5 py-1 rounded-full text-xs font-medium transition-colors',
                    view === 'manual'
                      ? 'text-[#FCFBFA]'
                      : 'text-[#4A4943] hover:text-[#141513]',
                  )}
                >
                  {view === 'manual' && (
                    <motion.span
                      layoutId="hero-view-pill"
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-[#B54422]"
                    />
                  )}
                  <span className="relative z-10">Manual workflow</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'app'}
                  onClick={() => setView('app')}
                  className={cn(
                    'relative px-3.5 py-1 rounded-full text-xs font-medium transition-colors',
                    view === 'app'
                      ? 'text-[#FCFBFA]'
                      : 'text-[#4A4943] hover:text-[#141513]',
                  )}
                >
                  {view === 'app' && (
                    <motion.span
                      layoutId="hero-view-pill"
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-brand"
                    />
                  )}
                  <span className="relative z-10">Web application</span>
                </button>
              </div>
            </div>

            <TabPanelFade activeKey={view}>
              {view === 'app' ? (
                <SystemUiPreview slug="goflow-hr" />
              ) : (
                <div className="rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#141513]/[0.12] bg-[#F4E7E1]">
                    <span className="text-xs font-semibold text-[#8C3116]">
                      Scattered Inbox & Folders
                    </span>
                    <span className="text-[11px] font-medium text-[#B54422]">
                      Before replacement
                    </span>
                  </div>
                  <div className="divide-y divide-[#141513]/[0.1]">
                    <div className="p-4 flex gap-3.5 items-start">
                      <Mail
                        className="size-4 text-[#B54422] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#141513]">
                          Re: Re: Onboarding Form_final_v2.pdf
                        </p>
                        <p className="text-xs text-[#4A4943] leading-relaxed">
                          &ldquo;Sent page one here. I will scan the signed copy
                          and send it on WhatsApp tomorrow.&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="p-4 flex gap-3.5 items-start">
                      <FileSpreadsheet
                        className="size-4 text-[#B54422] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#141513]">
                          Staff_Tracker_UPDATED_COPY.xlsx
                        </p>
                        <p className="text-xs text-[#4A4943] leading-relaxed">
                          Three staff members edited different copies. Nobody
                          knows which list has the latest status.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 flex gap-3.5 items-start">
                      <AlertCircle
                        className="size-4 text-[#B54422] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#141513]">
                          Blind follow-ups every week
                        </p>
                        <p className="text-xs text-[#4A4943] leading-relaxed">
                          Managers check email threads and message logs by hand
                          to find out who is stuck and what is missing.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </TabPanelFade>
          </div>
        </div>

        {/* Social proof quote strip */}
        <Reveal delay={0.08} y={8}>
          <figure className="mt-14 sm:mt-16 pt-8 border-t border-[#141513]/[0.14] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-4 flex items-center gap-3.5">
            <div className="flex -space-x-2.5 shrink-0">
              {clientPortraits.map((person) => (
                <img
                  key={person.alt}
                  src={person.src}
                  alt={person.alt}
                  className="size-10 rounded-full object-cover ring-2 ring-[#F5F4F0] border border-[#141513]/15"
                />
              ))}
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#141513] leading-snug">
                From directors and founders I have worked with
              </p>
              <Link
                href="#testimonials"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-deep underline decoration-brand/35 transition-colors"
              >
                Read all 4 client notes
                <ArrowDownRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-8 lg:border-l lg:border-[#141513]/[0.14] space-y-2">
            <blockquote className="text-sm sm:text-base text-[#141513] leading-relaxed">
              &ldquo;If you&apos;re looking for a developer who respects your
              time, communicates clearly, and actually cares about the outcome,
              you&apos;ll be very lucky to have Eloho Kennedy on your
              project.&rdquo;
            </blockquote>
            <figcaption className="text-xs font-medium text-[#4A4943]">
              Ksenia Vjazni · Fractional COO &amp; Business Architect
            </figcaption>
          </div>
        </figure>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
