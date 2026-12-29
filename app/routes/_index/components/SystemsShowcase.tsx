'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { businessSystems } from '~/data/systems';
import SystemUiPreview from '~/components/SystemUiPreview';
import { RailTicks, Reveal, TabPanelFade } from '~/components/Motion';
import { cn } from '~/lib/utils';

export default function SystemsShowcase() {
  const [activeSlug, setActiveSlug] = useState(businessSystems[0].slug);
  const project =
    businessSystems.find((item) => item.slug === activeSlug) ??
    businessSystems[0];

  const metricDisplay = project.keyMetric.value.startsWith('₦')
    ? `NGN ${project.keyMetric.value.slice(1)}`
    : project.keyMetric.value;

  return (
    <section
      id="proof"
      className="relative section-rails-dark bg-brand text-[#F7F5F0] py-20 sm:py-28 scroll-mt-16"
    >
      <div id="systems" className="sr-only" aria-hidden="true" />

      <div className="dossier-container space-y-10">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.025em] leading-[1.09] text-[#F7F5F0]">
              Internal software{' '}
              <span className="text-brand-on-dark">teams use every day.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-brand-on-dark leading-relaxed">
            Four applications built for HR, fleet administration, verification,
            and hospitality teams, with interactive sample previews.
          </p>
        </Reveal>

        {/* Physical Manila Folder-Tab Dossier */}
        <div>
          <div
            role="tablist"
            aria-label="Internal web application case studies"
            className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2 px-1"
          >
            {businessSystems.map((item) => {
              const isActive = item.slug === project.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSlug(item.slug)}
                  className={cn(
                    'text-left px-4 py-3.5 rounded-t-xl border-t border-x transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCFBFA]',
                    isActive
                      ? 'bg-[#FCFBFA] text-[#141513] border-[#FCFBFA] relative z-10 -mb-px'
                      : 'bg-[#E2E0D8] hover:bg-[#ECEAE3] text-[#2E2D29] border-transparent',
                  )}
                >
                  <span className="font-display font-semibold text-sm sm:text-base block truncate">
                    {item.name}
                  </span>
                  <span
                    className={cn(
                      'text-xs block mt-0.5 truncate',
                      isActive ? 'text-[#4A4943]' : 'text-[#52504A]',
                    )}
                  >
                    {item.framing}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Open Archival Paper Dossier Sheet */}
          <article
            role="tabpanel"
            className="bg-[#FCFBFA] text-[#141513] rounded-b-[22px] rounded-tr-none sm:rounded-tr-[22px] p-6 sm:p-10 shadow-[0_20px_50px_-24px_rgba(10,20,38,0.45)]"
          >
            <TabPanelFade
              activeKey={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-[#141513] leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-base text-[#4A4943] leading-relaxed">
                    {project.headline}
                  </p>
                </div>

              {/* Clean stamped outcome bar */}
              <div className="py-4 border-t border-b border-[#141513]/[0.14] flex items-baseline justify-between gap-4">
                <span className="font-display font-semibold text-3xl sm:text-4xl text-brand tabular-data shrink-0">
                  {metricDisplay}
                </span>
                <div className="text-right">
                  <p className="text-xs font-semibold text-[#141513]">
                    {project.keyMetric.label}
                  </p>
                  {project.keyMetric.note && (
                    <p className="text-xs text-[#5A5850] mt-0.5 leading-snug">
                      {project.keyMetric.note}
                    </p>
                  )}
                </div>
              </div>

              {/* Plain-English ledger rows (zero nested cards) */}
              <dl className="divide-y divide-[#141513]/[0.1] text-sm">
                <div className="py-3 first:pt-0 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#B54422]">
                    Before
                  </dt>
                  <dd className="text-[#4A4943] leading-relaxed">
                    {project.beforeSummary}
                  </dd>
                </div>
                <div className="py-3 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Built
                  </dt>
                  <dd className="text-[#2C2C28] leading-relaxed">
                    {project.systemSummary}
                  </dd>
                </div>
                <div className="py-3 last:pb-0 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#141513]">
                    Outcome
                  </dt>
                  <dd className="text-[#141513] font-medium leading-relaxed">
                    {project.outcomeSummary}
                  </dd>
                </div>
              </dl>

              <div className="pt-2">
                <Link
                  href={`/systems/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand group"
                >
                  <span>Read the full breakdown</span>
                  <ArrowUpRight
                    className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SystemUiPreview slug={project.slug} />
            </div>
            </TabPanelFade>
          </article>
        </div>
      </div>
      <RailTicks tone="dark" />
    </section>
  );
}
