'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  FileText,
  Mail,
  FileSpreadsheet,
  AlertCircle,
} from 'lucide-react';
import ContactModal from '~/components/ContactModal';
import SystemUiPreview from '~/components/SystemUiPreview';
import { cn } from '~/lib/utils';

export default function Hero() {
  const [view, setView] = useState<'app' | 'manual'>('app');

  return (
    <section className="pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-[#141513]/[0.14]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left: Offer + direct action (no kicker/eyebrow above H1) */}
          <div className="lg:col-span-6 space-y-7 pt-1">
            <h1 className="display-h1">
              Building internal web applications that replace manual workflows.
            </h1>

            <p className="text-base sm:text-lg text-[#4A4943] leading-[1.65] max-w-xl">
              Your team stops chasing emailed forms, conflicting spreadsheets,
              and manual follow-ups. People, records, and daily progress live in
              one web application built for how you work.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <ContactModal
                btnText="Discuss a Role or Project"
                className="bg-[#14362B] hover:bg-[#0E281F] text-[#F7F5F0] rounded-lg px-6 py-3 h-auto text-sm font-medium border-none shadow-none"
              />

              <Link
                href="#how-i-help"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141513] hover:text-[#14362B] underline decoration-[#141513]/35 hover:decoration-[#14362B] px-1 py-2 transition-colors"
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

            {/* Quiet factual grounding line — no hero-metric card strip */}
            <dl className="pt-8 mt-4 border-t border-[#141513]/[0.14] grid grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#5A5850]">
                  Track record
                </dt>
                <dd className="text-[#141513] font-medium mt-1">
                  3+ years · Gopsal Global & client systems
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#5A5850]">
                  Response time
                </dt>
                <dd className="text-[#141513] font-medium mt-1">
                  Reply within one business day
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: First-viewport working thesis (Manual vs. Live App switchboard) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#4A4943]">
                Switch view to compare the shift
              </span>
              <div
                role="tablist"
                aria-label="Compare manual workflow and live web application"
                className="inline-flex rounded-lg bg-[#DFD9CC] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'manual'}
                  onClick={() => setView('manual')}
                  className={cn(
                    'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                    view === 'manual'
                      ? 'bg-[#B54422] text-[#F7F5F0]'
                      : 'text-[#4A4943] hover:text-[#141513]',
                  )}
                >
                  Manual workflow
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'app'}
                  onClick={() => setView('app')}
                  className={cn(
                    'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                    view === 'app'
                      ? 'bg-[#14362B] text-[#F7F5F0]'
                      : 'text-[#4A4943] hover:text-[#141513]',
                  )}
                >
                  Live web application
                </button>
              </div>
            </div>

            {view === 'app' ? (
              <SystemUiPreview slug="goflow-hr" />
            ) : (
              <div className="rounded-xl bg-[#F7F5F0] border border-[#141513]/[0.16] overflow-hidden">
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
                        Managers check email threads and message logs by hand to
                        find out who is stuck and what is missing.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
