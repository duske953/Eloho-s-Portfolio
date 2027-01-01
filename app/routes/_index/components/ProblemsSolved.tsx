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
      'Requests and files bounce between email and chat messages. When something stalls, a manager has to scroll back through old threads to find what is missing while approvals sit waiting.',
    beforeBadge: 'Manual · Inbox',
    afterBadge: 'One queue',
  },
  {
    title: 'Different people keep separate copies of the same work',
    description:
      'Two people update different copies of the same spreadsheet. By the end of the week, staff are re-typing entries by hand and sorting out which version has the right numbers.',
    beforeBadge: 'Separate copies',
    afterBadge: 'Shared record',
  },
  {
    title: 'Staff repeat the same manual checks every day',
    description:
      'Your team verifies details by hand, copies information from one file into another, and chases incomplete submissions one message at a time. Small copying errors have to be tracked down and fixed later.',
    beforeBadge: 'Manual checks',
    afterBadge: 'Automated check',
  },
  {
    title: 'Leadership waits for numbers that already exist',
    description:
      'The daily figures already exist on paper or across separate folders, yet getting a straight answer still means waiting for someone to pull a manual summary together while missing entries go unnoticed.',
    beforeBadge: 'Delayed figures',
    afterBadge: 'Live view',
  },
];

const alternativeLimits = [
  {
    alternative: 'Growing spreadsheets',
    limit:
      'Shared sheets handle simple lists fine. Once several people edit copies, need role-based access, or chase approvals across locations, formulas break and version conflicts pile up.',
  },
  {
    alternative: 'Off-the-shelf software',
    limit:
      'Ready-made tools work when your process fits their layout. When approvals, permissions, or outside connections fall outside the template, staff work around the tool and fall back to chat and email.',
  },
];

export default function ProblemsSolved() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinned, setPinned] = useState<Record<number, boolean>>({});

  return (
    <section className="relative section-rails bg-[#FCFBFA] py-20 sm:py-28 border-b border-[#141513]/[0.12]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <h2 className="display-h2">
              When your operations outgrow{' '}
              <span className="text-[#646159]">spreadsheets and email.</span>
            </h2>
            <p className="text-base text-[#4A4943] leading-[1.65]">
              Manual tools work early on. Once your team or daily volume grows,
              those same habits slow every handoff down.
            </p>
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
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-display font-semibold text-xl text-[#141513] leading-snug">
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
                  </div>
                </RevealItem>
              );
            })}
          </RevealList>
        </div>

        {/* Where spreadsheets and off-the-shelf tools hit their limit */}
        <Reveal className="mt-16 pt-12 border-t border-[#141513]/[0.14] space-y-6">
          <div className="max-w-2xl space-y-2">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#141513] leading-tight">
              Where spreadsheets and off-the-shelf tools hit their limit
            </h3>
            <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
              Both work well early on. They break down once your team&apos;s
              rules and daily volume grow past what a template was built to
              handle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {alternativeLimits.map((item) => (
              <div
                key={item.alternative}
                className="space-y-2 border-t border-[#141513]/[0.12] pt-4"
              >
                <h4 className="font-display font-semibold text-base sm:text-lg text-[#141513] leading-snug">
                  {item.alternative}
                </h4>
                <p className="text-sm text-[#4A4943] leading-relaxed">
                  {item.limit}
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
