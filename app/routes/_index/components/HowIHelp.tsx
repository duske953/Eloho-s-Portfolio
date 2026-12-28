import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactModal from '~/components/ContactModal';

const capabilities = [
  {
    title: 'Move manual handoffs into one clear workflow',
    outcome:
      'Your team submits requests, shares files, and moves work forward in one place. Everyone sees their next step, and managers spot what is complete, what is waiting, and who needs a follow-up.',
    proofLabel: 'GoFlow HR · 35%+ faster onboarding',
    proofHref: '/systems/goflow-hr',
  },
  {
    title: 'Keep your whole team on one live record',
    outcome:
      'Everyone works from the same up-to-date information under clear role permissions. You stop reconciling conflicting spreadsheets or asking three people for the latest numbers.',
    proofLabel: 'Gopsal Fleet · 3 cities on one system',
    proofHref: '/systems/gopsal-fleet',
  },
  {
    title: 'Automate repetitive checks and connect outside services',
    outcome:
      'Routine confirmations, record lookups, and standard document generation run automatically inside your workflow. Your staff focus on decisions that need human judgment.',
    proofLabel: 'Verify / iVerify · 500+ & 300+ checks',
    proofHref: '/systems/verify-system',
  },
  {
    title: 'Give leadership a clear daily view of operations',
    outcome:
      'When key numbers sit in notebooks or scattered files, decisions wait on manual summaries. I turn operational records into live reports leadership can review and approve anytime.',
    proofLabel: 'Rockhills Hotel · NGN 51M+ surfaced',
    proofHref: '/systems/rockhills-dashboard',
  },
];

export default function HowIHelp() {
  return (
    <section
      id="how-i-help"
      className="bg-[#ECE8DF] py-20 sm:py-28 border-b border-[#141513]/[0.14] scroll-mt-16"
    >
      <div className="dossier-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-h2">How I can help your team.</h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            I help teams replace slow manual work with one internal web
            application built around how their people operate. Each row below
            links to a live example.
          </p>
        </div>

        {/* Full-width specification ledger (no 2x2 icon-card grid) */}
        <ul className="divide-y divide-[#141513]/[0.16] border-t border-b border-[#141513]/[0.16]">
          {capabilities.map((item) => (
            <li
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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14362B] hover:text-[#0E281F] underline decoration-[#14362B]/40 hover:decoration-[#14362B] transition-colors group"
                >
                  <span>{item.proofLabel}</span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {/* Two-tone structural split for the two visitor paths */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-[#141513]/[0.16]">
          <div className="bg-[#F7F5F0] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513] leading-tight">
                For hiring and product teams
              </h3>
              <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
                You get a developer who can talk directly with non-technical
                staff, map how a manual process works today, set up clear
                permissions and connected services, and support live users after
                rollout.
              </p>
            </div>
            <div>
              <Link
                href="/Eloho Kennedy's resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14362B] hover:text-[#0E281F] underline decoration-[#14362B]/40 hover:decoration-[#14362B]"
              >
                View Resume (PDF)
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bg-[#14362B] text-[#F7F5F0] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#F7F5F0] leading-tight">
                For founders and operations leads
              </h3>
              <p className="text-sm sm:text-base text-[#C9D6CE] leading-relaxed">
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
        </div>
      </div>
    </section>
  );
}
