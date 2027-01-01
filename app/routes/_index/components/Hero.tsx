'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowDownRight,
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

const manualIncomingItems = [
  {
    id: 'email-pdf',
    icon: Mail,
    sender: 'T. Adeyemi',
    channel: 'Email',
    subject: 'Re: Re: Onboarding Form_final_v2.pdf',
    body: '"Sent page one here. I will scan the signed copy and send it on WhatsApp tomorrow."',
  },
  {
    id: 'sheet-conflict',
    icon: FileSpreadsheet,
    sender: 'HR Shared Folder',
    channel: 'Spreadsheet',
    subject: 'Staff_Tracker_UPDATED_COPY.xlsx',
    body: 'Three staff members edited different copies. Nobody knows which list has the latest status.',
  },
  {
    id: 'manager-ping',
    icon: AlertCircle,
    sender: 'Ops Manager',
    channel: 'Follow-up',
    subject: 'Who is still missing documents this week?',
    body: 'Managers check email threads and message logs by hand to find out who is stuck.',
  },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const isCardInView = useInView(cardRef, {
    amount: 0.65,
    margin: '0px 0px -80px 0px',
  });
  const [view, setView] = useState<'app' | 'manual'>('manual');
  const [visibleCount, setVisibleCount] = useState(1);
  const [userInteracted, setUserInteracted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [autoCompleted, setAutoCompleted] = useState(false);

  // Respect prefers-reduced-motion: show all rows statically without timers
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(manualIncomingItems.length);
      setAutoCompleted(true);
    }
  }, [prefersReducedMotion]);

  // Sequence incoming manual messages (1 -> 2 -> 3) only while the card is actually in view, then resolve into Web application
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (view !== 'manual') return;

    // If user manually clicked back to Manual workflow, briskly reveal all 3 rows without auto-switching away
    if (userInteracted) {
      if (visibleCount >= manualIncomingItems.length) return;
      const timer = window.setTimeout(() => {
        setVisibleCount((prev) =>
          Math.min(prev + 1, manualIncomingItems.length),
        );
      }, 420);
      return () => window.clearTimeout(timer);
    }

    if (autoCompleted || hovered || !isCardInView) return;

    if (visibleCount < manualIncomingItems.length) {
      const delay = visibleCount === 1 ? 750 : 800;
      const timer = window.setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    // All 3 incoming items have landed; hold briefly, then resolve to Web application
    const switchTimer = window.setTimeout(() => {
      setView('app');
      setAutoCompleted(true);
    }, 1250);

    return () => window.clearTimeout(switchTimer);
  }, [
    view,
    visibleCount,
    userInteracted,
    hovered,
    autoCompleted,
    isCardInView,
    prefersReducedMotion,
  ]);

  const handleSelectView = (next: 'manual' | 'app') => {
    setUserInteracted(true);
    setAutoCompleted(true);
    if (next === 'manual' && view !== 'manual') {
      setVisibleCount(prefersReducedMotion ? manualIncomingItems.length : 1);
    }
    setView(next);
  };

  return (
    <section className="relative section-rails bg-[#F5F4F0] pt-24 sm:pt-28 pb-16 sm:pb-24 border-b border-[#141513]/[0.12]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left: Offer + direct action (no kicker/eyebrow above H1) */}
          <div className="lg:col-span-6 space-y-5">
            <h1 className="display-h1">
              Replace the spreadsheets and email threads{' '}
              <span className="text-[#646159]">slowing your team down.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A4943] leading-[1.6] max-w-xl">
              For managing directors and operations managers done with chasing
              updates across messages and copies. I build internal web
              applications so approvals move faster and nothing gets missed.
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-4">
                <ContactModal
                  btnText="Talk Through Your Workflow"
                  className="bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
                />

                <Link
                  href="#how-i-help"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141513] hover:text-brand underline decoration-[#141513]/35 hover:decoration-brand px-1 py-2 transition-colors"
                >
                  See how I can help
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="text-xs text-[#5A5850]">
                Starts with a short note, then a 20 to 30 minute walkthrough
                call to scope one bottleneck first.
              </p>
            </div>
          </div>

          {/* Right: First-viewport working thesis (Manual vs. Live App switchboard) */}
          <div
            ref={cardRef}
            className="lg:col-span-6 space-y-3"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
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
                  onClick={() => handleSelectView('manual')}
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
                  onClick={() => handleSelectView('app')}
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

            <div className="min-h-[408px]">
              <TabPanelFade activeKey={view}>
                {view === 'app' ? (
                  <SystemUiPreview
                    slug="hr-onboarding"
                    autoDemo={!userInteracted && isCardInView}
                    minHeightClass="min-h-[408px]"
                  />
                ) : (
                  <div className="rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card overflow-hidden min-h-[408px] flex flex-col">
                    <div className="relative flex items-center justify-between gap-3 px-4 py-3 border-b border-[#141513]/[0.12] bg-[#F4E7E1]">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C3116]">
                        <span
                          className="size-2 rounded-full bg-[#B54422]"
                          aria-hidden="true"
                        />
                        Scattered Inbox &amp; Folders
                      </span>
                      <motion.span
                        key={visibleCount}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scale: 0.9, opacity: 0.6 }
                        }
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center rounded-full bg-[#B54422]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#8C3116]"
                      >
                        {visibleCount} unread
                      </motion.span>
                    </div>

                    <div className="divide-y divide-[#141513]/[0.1] flex-1">
                      <AnimatePresence initial={false}>
                        {manualIncomingItems
                          .slice(0, visibleCount)
                          .reverse()
                          .map((item, displayIndex) => {
                            const Icon = item.icon;
                            const isNewest = displayIndex === 0;
                            const timeLabel =
                              displayIndex === 0
                                ? 'Just now'
                                : displayIndex === 1
                                  ? '1m ago'
                                  : '3m ago';

                            return (
                              <motion.div
                                key={item.id}
                                layout={!prefersReducedMotion}
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : {
                                        opacity: 0,
                                        y: -16,
                                        backgroundColor:
                                          'rgba(181, 68, 34, 0.1)',
                                      }
                                }
                                animate={{
                                  opacity: 1,
                                  y: 0,
                                  backgroundColor: isNewest
                                    ? 'rgba(244, 231, 225, 0.34)'
                                    : 'rgba(255, 255, 255, 0)',
                                }}
                                transition={{
                                  duration: 0.36,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="p-4 flex gap-3.5 items-start"
                              >
                                <div className="relative shrink-0 mt-0.5">
                                  <Icon
                                    className="size-4 text-[#B54422]"
                                    aria-hidden="true"
                                  />
                                  {isNewest && (
                                    <span
                                      className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-[#B54422]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-[#8C3116] truncate">
                                      {item.sender} · {item.channel}
                                    </span>
                                    <span className="font-mono text-[11px] tabular-nums text-[#646159] shrink-0">
                                      {timeLabel}
                                    </span>
                                  </div>
                                  <p className="text-sm font-medium text-[#141513] leading-snug">
                                    {item.subject}
                                  </p>
                                  <p className="text-xs text-[#4A4943] leading-relaxed">
                                    {item.body}
                                  </p>
                                </div>
                              </motion.div>
                            );
                          })}
                      </AnimatePresence>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 px-4 py-3 border-t border-[#141513]/[0.1] bg-[#FAF9F6] text-[11px] text-[#5A5850]">
                      <span>Scattered across threads</span>
                      <span className="font-mono tabular-nums text-[#8C3116]">
                        {visibleCount === 1
                          ? '1st message received'
                          : visibleCount === 2
                            ? 'Conflicting copies detected'
                            : '3 threads out of sync'}
                      </span>
                    </div>
                  </div>
                )}
              </TabPanelFade>
            </div>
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
              &ldquo;Kennedy built a hotel management system that changed how we
              run the hotel. Everything is now digital, with{' '}
              <mark className="bg-brand-tint text-[#141513] px-1 py-0.5 rounded-[4px] font-medium [box-decoration-break:clone]">
                no more paper records or missing cash.
              </mark>{' '}
              I can{' '}
              <mark className="bg-brand-tint text-[#141513] px-1 py-0.5 rounded-[4px] font-medium [box-decoration-break:clone]">
                monitor operations and approve reports from my phone,
              </mark>{' '}
              which has made management much easier.&rdquo;
            </blockquote>
            <figcaption className="text-xs font-medium text-[#4A4943]">
              Emmanuel Oghounu · Director, Rockhills Hotel
            </figcaption>
          </div>
        </figure>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
