import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactModal from '~/components/ContactModal';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';

const capabilities = [
  {
    title: 'Move manual handoffs into one clear workflow',
    outcome:
      'Your team submits requests and files in one place. Everyone sees their next step, and managers know immediately what is done and what is waiting.',
    proofLabel: 'HR Onboarding Portal · 35%+ faster onboarding',
    proofHref: '/systems/hr-onboarding',
  },
  {
    title: 'Keep your whole team on one shared record',
    outcome:
      'Everyone works from the same up-to-date information under clear role permissions. You stop reconciling conflicting spreadsheets or asking three people for the latest numbers.',
    proofLabel: 'Fleet Operations · 3 cities on one system',
    proofHref: '/systems/fleet-operations',
  },
  {
    title: 'Automate repetitive checks and connect outside services',
    outcome:
      'Routine confirmations, record lookups, and standard document generation run automatically inside your workflow. Your staff focus on decisions that need human judgment.',
    proofLabel: 'Verification Portal · 500+ & 300+ checks',
    proofHref: '/systems/verification-portal',
  },
  {
    title: 'Give leadership a clear daily view of operations',
    outcome:
      'When key numbers sit in notebooks or scattered files, decisions wait on manual summaries. I turn operational records into live reports leadership can review and approve anytime.',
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

              <p className="lg:col-span-5 text-sm sm:text-base text-[#4A4943] leading-relaxed">
                {item.outcome}
              </p>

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

        {/* Two-tone structural split for the two visitor paths */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 rounded-[22px] overflow-hidden border border-[#141513]/[0.12] workflow-card">
          <div className="bg-[#F5F4F0] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513] leading-tight">
                For hiring and product teams
              </h3>
              <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
                You get a developer who can sit directly with non-technical
                staff and untangle a messy workflow without a detailed brief up
                front. I stay accountable from discovery through rollout as your
                team adopts it.
              </p>
            </div>
            <div>
              <Link
                href="/Eloho Kennedy's resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand"
              >
                View Resume (PDF)
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bg-brand text-[#F7F5F0] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#F7F5F0] leading-tight">
                For founders and operations leads
              </h3>
              <p className="text-sm sm:text-base text-brand-on-dark leading-relaxed">
                Bring the spreadsheets, paper logs, or manual tracking slowing
                your business down. I map how the work moves today, build a web
                application your staff can use with minimal training, and stay
                on hand as they adopt it.
              </p>
            </div>
            <div>
              <ContactModal
                btnText={
                  <span className="inline-flex items-center gap-2">
                    <span>Talk Through Your Workflow</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                }
                className="bg-transparent hover:bg-transparent p-0 h-auto text-sm font-semibold text-[#F7F5F0] hover:text-white border-none shadow-none rounded-none underline decoration-[#F7F5F0]/45 hover:decoration-[#F7F5F0]"
              />
            </div>
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
