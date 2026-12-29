import { ChevronRight } from 'lucide-react';
import { RailTicks, Reveal } from '~/components/Motion';

const faqs = [
  {
    question: 'Do you only work in one industry?',
    answer:
      'No. I focus on how a team organizes records, permissions, workflows, and reporting. That same problem shows up across HR, fleet administration, verification, and hospitality.',
  },
  {
    question: 'What changes when a manual workflow moves into internal software?',
    answer:
      'Your team works from shared records with clear status tracking, so nobody chases updates across separate files or messages. Repetitive checks run automatically, while decisions that need judgment stay with your staff.',
  },
  {
    question: 'Do we need a detailed plan before reaching out?',
    answer:
      'No. Walk me through how your team handles the work today, using whatever tools or manual steps are in place. Mapping the real workflow first surfaces missing steps and edge cases before anything gets built.',
  },
  {
    question: 'Can the system connect to tools and services we already use?',
    answer:
      'Yes. On past projects, I connected payment providers, outside lookups, and verification services so records updated automatically without manual copying.',
  },
  {
    question: 'Are you open to full-time roles or project-based work?',
    answer:
      'Both, depending on fit. I am open to full-time software roles building internal applications, as well as focused projects where a team wants to replace a specific manual workflow.',
  },
  {
    question: 'How does your engineering background help on business projects?',
    answer:
      'Studying Electrical and Electronics Engineering trained me to trace how inputs, outputs, and constraints affect a whole system. That helps me spot workflow bottlenecks and permission gaps early.',
  },
];

export default function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="relative section-rails bg-[#FCFBFA] py-20 sm:py-28 border-b border-[#141513]/[0.12]"
    >
      <div className="dossier-container">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <h2 id="faq-heading" className="display-h2">
              Straight answers{' '}
              <span className="text-[#646159]">on how I work.</span>
            </h2>
            <p className="text-base text-[#4A4943] leading-relaxed">
              Common questions from hiring managers, founders, and operations
              leads.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#141513]/[0.14] border-t border-b border-[#141513]/[0.14]">
            {faqs.map((item) => (
              <details key={item.question} className="faq-item group py-5">
                <summary className="flex items-center gap-3 cursor-pointer text-base font-semibold text-[#141513] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">
                  <ChevronRight
                    className="size-4 text-brand shrink-0 transition-transform duration-200 group-open:rotate-90"
                    aria-hidden="true"
                  />
                  <span>{item.question}</span>
                </summary>
                <p className="pt-3 pl-7 text-sm sm:text-base text-[#4A4943] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
