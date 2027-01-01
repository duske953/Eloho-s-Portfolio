import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactModal from '~/components/ContactModal';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';

const capabilities = [
  {
    title: 'Move manual handoffs into one clear workflow',
    outcome:
      'Your team submits requests and files in one place. Everyone sees their next step, and managers know immediately what is done and what is waiting.',
    qualifier: '(Without needing a detailed brief up front.)',
    proofLabel: 'HR Onboarding Portal · 35%+ faster onboarding',
    proofHref: '/systems/hr-onboarding',
  },
  {
    title: 'Keep your whole team on one shared record',
    outcome:
      'Everyone works from the same up-to-date information under clear role permissions. You stop reconciling conflicting spreadsheets or asking three people for the latest numbers.',
    qualifier: '(Even when staff work across different cities or branches.)',
    proofLabel: 'Fleet Operations · 3 cities on one system',
    proofHref: '/systems/fleet-operations',
  },
  {
    title: 'Automate repetitive checks and connect outside services',
    outcome:
      'Routine confirmations, record lookups, and standard document generation run automatically inside your workflow. Your staff focus on decisions that need human judgment.',
    qualifier: '(While keeping approvals and oversight with your managers.)',
    proofLabel: 'Verification Portal · 500+ & 300+ checks',
    proofHref: '/systems/verification-portal',
  },
  {
    title: 'Give leadership a clear daily view of operations',
    outcome:
      'When key numbers sit in notebooks or scattered files, decisions wait on manual summaries. I turn operational records into live reports leadership can review and approve anytime.',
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
              How I can help <span className="text-[#646159]">your team.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            I turn repetitive, error-prone manual work into internal software
            your staff can pick up quickly, so daily operations run faster with
            fewer mistakes.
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

        {/* Single focused callout for founders and operations leads */}
        <Reveal className="rounded-[22px] overflow-hidden border border-[#141513]/[0.12] bg-brand text-[#F7F5F0] p-8 sm:p-10 lg:p-12 workflow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#F7F5F0] leading-tight">
              Bring the spreadsheets, paper logs, or manual tracking slowing
              your team down.
            </h3>
            <p className="text-sm sm:text-base text-brand-on-dark leading-relaxed max-w-2xl">
              I map how the work moves today, build a web application your staff
              can use with minimal training, and stay available to support
              rollout as your team adopts it.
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
