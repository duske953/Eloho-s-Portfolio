'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import Cta from '~/components/Cta';
import ContactModal from '~/components/ContactModal';
import MediaPlayer from '~/components/Media';
import { RailTicks, TabPanelFade } from '~/components/Motion';
import { cn } from '~/lib/utils';

export interface StandaloneBuildProps {
  name: string;
  category: string;
  headline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  liveUrl: string;
  githubUrl: string;
  demoUrl?: string;
  overview: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  screens: {
    title: string;
    src: string;
  }[];
  highlights: string[];
  nextBuild: {
    name: string;
    category: string;
    href: string;
  };
}

export default function StandaloneBuildView({
  name,
  category,
  headline,
  summary,
  heroImage,
  heroAlt,
  liveUrl,
  githubUrl,
  demoUrl,
  overview,
  capabilities,
  screens,
  highlights,
  nextBuild,
}: StandaloneBuildProps) {
  const [activeScreen, setActiveScreen] = useState(0);
  const currentScreen = screens[activeScreen] ?? screens[0];

  return (
    <>
      <article className="relative section-rails bg-[#F5F4F0] pt-28 sm:pt-36 pb-20">
        <div className="dossier-container space-y-14">
          <div>
            <Link
              href="/#other-builds"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A4943] hover:text-[#141513] transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to earlier builds
            </Link>
          </div>

          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#141513]/[0.14] pb-12">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="display-h1">{name}</h1>
              <p className="text-sm font-semibold text-brand">
                Earlier standalone build · {category}
              </p>
              <p className="text-lg sm:text-xl text-[#4A4943] leading-relaxed max-w-2xl">
                {headline}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-deep text-[#FCFBFA] px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Open live demo
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#141513]/20 bg-[#FCFBFA] hover:bg-white text-[#141513] px-5 py-2.5 text-sm font-medium transition-colors"
              >
                Source repository
              </Link>
            </div>
          </header>

          {/* Primary screenshot frame */}
          <figure className="rounded-[20px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#141513]/[0.1] bg-[#F5F4F0]">
              <span className="text-xs font-semibold text-[#141513] truncate">
                {name} · Application preview
              </span>
              <span className="text-[11px] font-medium text-[#5A5850] shrink-0">
                Demo build
              </span>
            </div>
            <div className="bg-[#FCFBFA] p-3 sm:p-5">
              <img
                src={heroImage}
                alt={heroAlt}
                className="w-full rounded-xl border border-[#141513]/[0.1] object-cover"
              />
            </div>
          </figure>

          {/* Main 2-column dossier body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-12">
              <section className="space-y-4">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  What this build covers
                </h2>
                <div className="space-y-4 text-base text-[#4A4943] leading-[1.7]">
                  {overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="space-y-5 pt-8 border-t border-[#141513]/[0.12]">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  Included capabilities
                </h2>
                <ul className="divide-y divide-[#141513]/[0.12] border-t border-b border-[#141513]/[0.12]">
                  {capabilities.map((item) => (
                    <li
                      key={item.title}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <h3 className="sm:col-span-4 font-display font-semibold text-base text-[#141513]">
                        {item.title}
                      </h3>
                      <p className="sm:col-span-8 text-sm sm:text-base text-[#4A4943] leading-relaxed">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {screens.length > 0 && currentScreen && (
                <section className="space-y-5 pt-8 border-t border-[#141513]/[0.12]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                      Screens from the app
                    </h2>
                    <span className="font-mono text-xs text-[#5A5850] tabular-data">
                      {activeScreen + 1} / {screens.length}
                    </span>
                  </div>

                  {screens.length > 1 && (
                    <div
                      role="tablist"
                      aria-label={`${name} screens`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {screens.map((screen, idx) => (
                        <button
                          key={`${screen.title}-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeScreen}
                          onClick={() => setActiveScreen(idx)}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                            idx === activeScreen
                              ? 'bg-brand text-[#FCFBFA]'
                              : 'bg-[#EAE8E1] text-[#4A4943] hover:text-[#141513]',
                          )}
                        >
                          {screen.title}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card p-3 sm:p-4">
                    <TabPanelFade activeKey={currentScreen.src}>
                      <img
                        src={currentScreen.src}
                        alt={`${name}: ${currentScreen.title}`}
                        className="w-full rounded-xl border border-[#141513]/[0.08] object-cover"
                      />
                    </TabPanelFade>
                  </div>
                </section>
              )}

              {demoUrl && (
                <section className="space-y-4 pt-8 border-t border-[#141513]/[0.12]">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                    Video walkthrough
                  </h2>
                  <div className="rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card p-3 sm:p-4">
                    <MediaPlayer url={demoUrl} />
                  </div>
                </section>
              )}
            </div>

            {/* Sticky right dossier sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 paper-sheet p-6 divide-y divide-[#141513]/[0.12]">
              <div className="pb-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Summary
                </p>
                <p className="text-sm text-[#2E2D29] leading-relaxed">
                  {summary}
                </p>
              </div>

              <div className="py-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  What it demonstrates
                </p>
                <ul className="space-y-2">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm text-[#141513] leading-snug"
                    >
                      <span className="font-semibold text-brand">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="py-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Next earlier build
                </p>
                <Link
                  href={nextBuild.href}
                  className="group flex items-center justify-between gap-3 text-[#141513] hover:text-brand transition-colors"
                >
                  <div>
                    <p className="font-display font-semibold text-xl">
                      {nextBuild.name}
                    </p>
                    <p className="text-xs text-[#4A4943]">
                      {nextBuild.category}
                    </p>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="pt-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Client &amp; team work
                </p>
                <Link
                  href="/#proof"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand"
                >
                  View the 4 main case studies
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
        <RailTicks />
      </article>

      <Cta
        heading="Looking for someone to replace a manual workflow?"
        description="Send a short note about your team and operational process. I reply within one business day with clear next steps."
      >
        <ContactModal
          btnText="Talk Through Your Workflow"
          className="bg-[#FCFBFA] hover:bg-white text-[#141513] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
        />
      </Cta>
    </>
  );
}
