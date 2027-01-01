import { ChevronRight } from 'lucide-react';
import { RailTicks, Reveal } from '~/components/Motion';

const faqs = [
  {
    question:
      'Why build a custom internal app instead of buying an ERP or off-the-shelf tool?',
    answer:
      'Heavy ERPs and off-the-shelf tools work when your team matches their template and has budget for unused modules and months of training. When approvals, permissions, or connected services fall outside that mold, staff fall back to spreadsheets and chat. A focused internal app builds only the exact screens and permissions your team needs.',
  },
  {
    question: 'My staff are not technical. Will they actually use it?',
    answer:
      'That is the main thing I design for. Before building screens, I walk through how your team handles the work today and keep each screen focused on what that role needs to enter or approve. On past projects, distributed teams of around 130 staff and multi-branch operators adopted the tools in daily work.',
  },
  {
    question:
      'Do we have to stop daily operations while a new system is built?',
    answer:
      'No. We start with the single bottleneck causing the most friction, test working screens with a small group first, and switch over once the workflow holds up. Your existing files stay intact until the team is comfortable.',
  },
  {
    question: 'Do we need a detailed plan before reaching out?',
    answer:
      'No. Send a short note about the manual workflow, and we start with a 20 to 30 minute walkthrough call with whoever runs the process today. That surfaces the real edge cases and lets us scope one bottleneck first before any larger build.',
  },
  {
    question: 'Can the system connect to tools and services we already use?',
    answer:
      'Yes. On past projects, I connected payment providers, outside lookups, and verification services so records updated automatically without manual copying.',
  },
  {
    question: 'What happens after the system goes live?',
    answer:
      'I stay available to fix issues and adjust rough spots that only appear once your team depends on the tool in daily work. Support after rollout is part of how I deliver internal software.',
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
              Common questions from managing directors and operations managers.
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
