'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';
import { cn } from '~/lib/utils';

const bottlenecks = [
  {
    title: 'Work stalls in inboxes and chat threads',
    description:
      'Requests and files bounce between email and WhatsApp messages. When something stalls, nobody sees who holds the next step without digging through old threads.',
    consequence:
      'Managers lose hours every week chasing status updates instead of running operations.',
    beforeBadge: 'Manual · Inbox',
    afterBadge: 'One queue',
  },
  {
    title: 'Different people keep separate copies of the same work',
    description:
      'Two people update different copies of the same spreadsheet across shifts or locations. Staff re-type entries by hand and sort out which file has the right list.',
    consequence:
      'Your team spends paid hours entering and reconciling the same information twice.',
    beforeBadge: 'Separate copies',
    afterBadge: 'Shared record',
  },
  {
    title: 'Staff repeat the same manual checks every day',
    description:
      'Your team verifies details by hand, copies records from one file into another, and follows up on incomplete submissions one message at a time.',
    consequence:
      'Copying mistakes slip into records and create avoidable cleanup work later.',
    beforeBadge: 'Manual checks',
    afterBadge: 'Automated check',
  },
  {
    title: 'Leadership waits for numbers that already exist',
    description:
      'The daily figures already sit on paper or across separate folders, yet getting a straight answer still means waiting for someone to pull a manual summary together.',
    consequence:
      'Managing directors wait days for operational and financial numbers needed to make timely calls.',
    beforeBadge: 'Delayed figures',
    afterBadge: 'Live view',
  },
];

const approachComparison = [
  {
    option: 'Buying a heavy ERP',
    detail:
      'Rigid, expensive platforms charge for modules your team never touches and take months of training. Staff often work around them and fall back to spreadsheets and chat.',
    featured: false,
  },
  {
    option: 'Hiring a typical developer',
    detail:
      'Most developers wait for a finished specification up front and aim for a risky all-at-once launch that misses the daily edge cases your staff handle.',
    featured: false,
  },
  {
    option: 'How I build instead',
    detail:
      'I sit directly with your non-technical staff to map the real workflow first, build only the screens and permissions your team needs, and roll out one bottleneck at a time in working stages.',
    featured: true,
  },
];

export default function ProblemsSolved() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinned, setPinned] = useState<Record<number, boolean>>({});

  return (
    <section className="relative section-rails bg-[#FCFBFA] py-20 sm:py-28 border-b border-[#141513]/[0.12]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <h2 className="display-h2">
              When your operations outgrow{' '}
              <span className="text-[#646159]">spreadsheets and email.</span>
            </h2>
            <p className="text-base text-[#4A4943] leading-[1.65]">
              Manual tools work early on. Once daily volume grows, staying with
              them costs your business paid hours lost to rework, managers
              pulled into chasing updates, and leadership waiting days for
              numbers that already exist.
            </p>
            <div className="pt-4 border-t border-[#141513]/[0.12] space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B54422]">
                The cost of leaving it as-is
              </p>
              <p className="text-sm text-[#4A4943] leading-relaxed">
                Every month the process stays in chat and spreadsheets, new
                staff inherit the same workarounds, copying errors repeat, and
                more of your managers&apos; week disappears into manual
                follow-ups.
              </p>
            </div>
          </Reveal>

          <RevealList className="lg:col-span-7 divide-y divide-[#141513]/[0.12] border-t border-b border-[#141513]/[0.12]">
            {bottlenecks.map((item, idx) => {
              const isResolved = hoveredIndex === idx || Boolean(pinned[idx]);
              return (
                <RevealItem key={item.title} className="py-6 sm:py-7">
                  <div
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() =>
                      setPinned((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="space-y-2 cursor-pointer group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                      <h3 className="font-display font-semibold text-xl text-[#141513] leading-snug flex-1 min-w-0">
                        {item.title}
                      </h3>

                      <button
                        type="button"
                        aria-pressed={isResolved}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPinned((prev) => ({ ...prev, [idx]: !prev[idx] }));
                        }}
                        className={cn(
                          'inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-colors duration-200 shrink-0 min-w-[126px] justify-center',
                          isResolved
                            ? 'bg-brand-tint border-brand/25 text-brand'
                            : 'bg-[#FBF0EC] border-[#B54422]/20 text-[#9B3618]',
                        )}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isResolved ? (
                            <motion.span
                              key="resolved"
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check className="size-3" aria-hidden="true" />
                              <span>{item.afterBadge}</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="manual"
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <span
                                className="size-1.5 rounded-full bg-[#B54422]"
                                aria-hidden="true"
                              />
                              <span>{item.beforeBadge}</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>

                    <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                    <p className="text-sm font-medium text-[#141513] leading-relaxed max-w-2xl pt-0.5">
                      {item.consequence}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealList>
        </div>

        {/* Why this approach differs from an ERP or typical developer hire */}
        <Reveal className="mt-16 pt-12 border-t border-[#141513]/[0.14] space-y-6">
          <div className="max-w-2xl space-y-2">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#141513] leading-tight">
              Why this works differently from an ERP or a typical dev hire
            </h3>
            <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
              Growing teams usually weigh two standard options before building a
              focused internal application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            {approachComparison.map((item) => (
              <div
                key={item.option}
                className={cn(
                  'space-y-2 border-t pt-4',
                  item.featured
                    ? 'border-brand border-t-2'
                    : 'border-[#141513]/[0.12]',
                )}
              >
                <h4
                  className={cn(
                    'font-display font-semibold text-base sm:text-lg leading-snug',
                    item.featured ? 'text-brand' : 'text-[#141513]',
                  )}
                >
                  {item.option}
                </h4>
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    item.featured ? 'text-[#141513]' : 'text-[#4A4943]',
                  )}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
