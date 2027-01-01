import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactModal from '~/components/ContactModal';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';

const capabilities = [
  {
    title: 'Stop losing manager hours to status chasing',
    outcome:
      'Staff submit requests and files directly, everyone sees their next step, and managers know right away what is complete and what is held up.',
    qualifier: '(Without needing a detailed brief up front.)',
    proofLabel: 'HR Onboarding Portal · 35%+ faster onboarding',
    proofHref: '/systems/hr-onboarding',
  },
  {
    title: 'End duplicate data entry and conflicting spreadsheets',
    outcome:
      'Everyone works from current records under role-based permissions. Your team stops re-typing entries across copies or reconciling different versions at the end of the week.',
    qualifier: '(Even when staff work across different cities or branches.)',
    proofLabel: 'Fleet Operations · 3 cities on one system',
    proofHref: '/systems/fleet-operations',
  },
  {
    title: 'Catch errors before they turn into cleanup work',
    outcome:
      'Routine confirmations, record lookups, and standard document generation run inside the workflow so copying mistakes stop slipping into records.',
    qualifier: '(While keeping approvals and oversight with your managers.)',
    proofLabel: 'Verification Portal · 500+ & 300+ checks',
    proofHref: '/systems/verification-portal',
  },
  {
    title: 'See daily operational and financial numbers without waiting',
    outcome:
      'Instead of waiting days for manual summaries compiled from notebooks or folders, managing directors review live totals and approve reports anytime.',
    qualifier: '(Even if daily records currently sit on paper or across folders.)',
    proofLabel: 'Operations Dashboard · NGN 51M+ tracked',
    proofHref: '/systems/operations-dashboard',
  },
];

export default function HowIHelp() {
  return (
    <section
      id="how-i-help"
      className="relative section-rails bg-[#FCFBFA] py-20 sm:py-28 border-b border-[#141513]/[0.12] scroll-mt-16"
    >
      <div className="dossier-container space-y-16">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-h2">
              What changes for{' '}
              <span className="text-[#646159]">
                your managers and directors.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            Built for managing directors and operations managers who want faster
            handoffs, fewer errors, and daily figures they can act on without
            waiting for manual summaries.
          </p>
        </Reveal>

        {/* Full-width specification ledger (no 2x2 icon-card grid) */}
        <RevealList className="divide-y divide-[#141513]/[0.16] border-t border-b border-[#141513]/[0.16]">
          {capabilities.map((item) => (
            <RevealItem
              key={item.title}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <h3 className="lg:col-span-4 font-display font-semibold text-xl sm:text-2xl text-[#141513] leading-snug">
                {item.title}
              </h3>

              <div className="lg:col-span-5 space-y-1.5">
                <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
                  {item.outcome}
                </p>
                <p className="text-xs sm:text-[13px] text-[#5A5850] leading-relaxed">
                  {item.qualifier}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right pt-1">
                <Link
                  href={item.proofHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand transition-colors group"
                >
                  <span>{item.proofLabel}</span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </RevealItem>
          ))}
        </RevealList>

        {/* Single focused callout for managing directors and operations managers */}
        <Reveal className="rounded-[22px] overflow-hidden border border-[#141513]/[0.12] bg-brand text-[#F7F5F0] p-8 sm:p-10 lg:p-12 workflow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#F7F5F0] leading-tight">
              Start with the one bottleneck costing your managers the most time.
            </h3>
            <p className="text-sm sm:text-base text-brand-on-dark leading-relaxed max-w-2xl">
              Send a short note about how the work moves today. We hop on a 20
              to 30 minute walkthrough call and scope one focused workflow first
              before committing to anything larger.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ContactModal
              btnText={
                <span className="inline-flex items-center gap-2">
                  <span>Talk Through Your Workflow</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              }
              className="bg-[#FCFBFA] hover:bg-white text-[#141513] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
            />
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
