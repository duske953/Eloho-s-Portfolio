import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '~/components/Navbar';
import Cta from '~/components/Cta';
import ContactModal from '~/components/ContactModal';
import SystemUiPreview from '~/components/SystemUiPreview';
import { businessSystems } from '~/data/systems';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export function generateStaticParams() {
  return businessSystems.map((system) => ({
    slug: system.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = businessSystems.find((item) => item.slug === slug);
  if (!project) {
    return { title: 'System Not Found | Eloho Kennedy' };
  }

  return {
    title: `${project.name} | Eloho Kennedy`,
    description: project.oneLiner,
    alternates: {
      canonical: `/systems/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Eloho Kennedy`,
      description: project.oneLiner,
      url: `https://eloho.dev/systems/${project.slug}`,
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | Eloho Kennedy`,
      description: project.oneLiner,
      images: ['/Eloho-OG.png'],
    },
  };
}

export default async function SystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = businessSystems.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = businessSystems[index];
  const nextProject = businessSystems[(index + 1) % businessSystems.length];
  const metricDisplay = project.keyMetric.value.startsWith('₦')
    ? `NGN ${project.keyMetric.value.slice(1)}`
    : project.keyMetric.value;

  return (
    <>
      <Navbar />
      <main id="top" className="section-rails bg-[#F5F4F0] pt-28 sm:pt-36">
        <article className="dossier-container space-y-14 pb-20">
          <div>
            <Link
              href="/#proof"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A4943] hover:text-[#141513] transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to selected work
            </Link>
          </div>

          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#141513]/[0.16] pb-12">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="display-h1">{project.name}</h1>
              <p className="text-sm font-semibold text-brand">
                {project.framing} · {project.category}
              </p>
              <p className="text-lg sm:text-xl text-[#4A4943] leading-relaxed max-w-2xl">
                {project.headline}
              </p>
            </div>

            <div className="lg:col-span-4 paper-sheet p-6 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                Reported outcome
              </p>
              <p className="font-display font-semibold text-4xl text-brand tabular-data">
                {metricDisplay}
              </p>
              <p className="text-sm font-medium text-[#141513]">
                {project.keyMetric.label}
              </p>
              {project.keyMetric.note && (
                <p className="text-xs text-[#4A4943] leading-relaxed pt-1">
                  {project.keyMetric.note}
                </p>
              )}
            </div>
          </header>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#5A5850]">
              Interactive sample interface
            </h2>
            <SystemUiPreview slug={project.slug} />
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-10">
              <section className="space-y-3">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  The original problem
                </h2>
                <p className="text-base text-[#4A4943] leading-[1.7]">
                  {project.detail.originalProblem}
                </p>
              </section>

              <section className="space-y-4 pt-8 border-t border-[#141513]/[0.14]">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  How the work happened before
                </h2>
                <ul className="space-y-3">
                  {project.detail.howItWorkedBefore.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-base text-[#4A4943] leading-relaxed"
                    >
                      <span className="font-semibold text-[#B54422]">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4 pt-8 border-t border-[#141513]/[0.14]">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  What changed
                </h2>
                <ul className="space-y-3">
                  {project.detail.whatChanged.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-base text-[#141513] leading-relaxed"
                    >
                      <span className="font-semibold text-brand">+</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4 pt-8 border-t border-[#141513]/[0.14]">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  How the system works
                </h2>
                <ul className="space-y-3">
                  {project.detail.howTheSystemWorks.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-base text-[#2E2D29] leading-relaxed"
                    >
                      <span className="font-semibold text-brand">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4 pt-8 border-t border-[#141513]/[0.14]">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513]">
                  Observed outcomes
                </h2>
                <ul className="divide-y divide-[#141513]/[0.12] border-t border-b border-[#141513]/[0.12]">
                  {project.detail.outcomes.map((point) => (
                    <li
                      key={point}
                      className="py-4 text-base text-[#141513] leading-relaxed"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="paper-sheet p-7 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Key lesson
                </p>
                <p className="font-display font-medium text-xl sm:text-2xl text-[#141513] leading-snug">
                  &ldquo;{project.detail.lesson}&rdquo;
                </p>
              </section>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 paper-sheet p-6 divide-y divide-[#141513]/[0.12]">
              <div className="pb-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Context
                </p>
                <p className="text-sm text-[#2E2D29] leading-relaxed">
                  {project.context}
                </p>
              </div>

              <div className="py-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  What it handles
                </p>
                <ul className="space-y-1.5">
                  {project.capabilities.map((cap) => (
                    <li key={cap} className="text-sm text-[#141513]">
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                  Next case study
                </p>
                <Link
                  href={`/systems/${nextProject.slug}`}
                  className="group flex items-center justify-between gap-3 text-[#141513] hover:text-brand transition-colors"
                >
                  <div>
                    <p className="font-display font-semibold text-xl">
                      {nextProject.name}
                    </p>
                    <p className="text-xs text-[#4A4943]">
                      {nextProject.category}
                    </p>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </aside>
          </div>
        </article>

        <Cta
          heading="Want to replace a similar manual workflow in your business?"
          description="Send a short note about your team and operational process. I reply within one business day with clear next steps."
        >
          <ContactModal
            btnText="Talk Through Your Workflow"
            className="bg-[#FCFBFA] hover:bg-white text-[#141513] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
          />
        </Cta>
      </main>
    </>
  );
}
