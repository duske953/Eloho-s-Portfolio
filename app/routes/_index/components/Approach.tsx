import { Check, Minus } from 'lucide-react';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';

const processSteps = [
  {
    step: 'Step 1',
    title: '20 to 30 minute workflow walkthrough',
    description:
      'After your note, we walk through how your staff handle the process today across spreadsheets, email, or chat. No detailed spec needed up front.',
  },
  {
    step: 'Step 2',
    title: 'Scope one bottleneck first',
    description:
      'You get a clear plan for fixing the highest-friction workflow first, defining only the screens, records, and permissions your team needs.',
  },
  {
    step: 'Step 3',
    title: 'Review working screens in stages',
    description:
      'Your non-technical staff test working screens early while daily operations keep running, instead of a risky all-at-once switch.',
  },
  {
    step: 'Step 4',
    title: 'Roll out and support daily use',
    description:
      'Once your team starts using the system, I stay available to fix issues and adjust rough spots that only show up in daily work.',
  },
];

const customFitItems = [
  'Daily work depends on repeated handoffs across email, chat, paper, or separate spreadsheets.',
  'Different roles need clear rules on who can submit, view, edit, or approve records.',
  'Leadership needs current operational or financial figures without waiting for manual summaries.',
  'Heavy ERPs and off-the-shelf tools do not match how your team runs the process.',
];

const simplerToolItems = [
  'One shared spreadsheet still handles the work cleanly with no version conflicts.',
  'An off-the-shelf tool already covers your steps without staff working around it.',
  'The task happens rarely enough that manual handling only takes a few minutes.',
];

export default function Approach() {
  return (
    <section
      id="process"
      className="relative section-rails bg-[#F5F4F0] py-20 sm:py-28 border-b border-[#141513]/[0.12] scroll-mt-16"
    >
      <div id="approach" className="sr-only" aria-hidden="true" />

      <div className="dossier-container space-y-16">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-h2">
              What working together{' '}
              <span className="text-[#646159]">looks like.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            Clear scope before work starts, steady updates, and a system built
            around how your staff already operate.
          </p>
        </Reveal>

        <RevealList
          as="ol"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#141513]/[0.16] pt-8"
        >
          {processSteps.map((item) => (
            <RevealItem key={item.step} className="space-y-3">
              <span className="inline-block text-xs font-semibold text-brand bg-brand-tint px-2.5 py-1 rounded-full">
                {item.step}
              </span>
              <h3 className="font-display font-semibold text-xl text-[#141513] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#4A4943] leading-relaxed">
                {item.description}
              </p>
            </RevealItem>
          ))}
        </RevealList>

        {/* Objective criteria for custom software vs simpler tools */}
        <Reveal className="pt-12 border-t border-[#141513]/[0.16] space-y-6">
          <div className="max-w-2xl space-y-2">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#141513] leading-tight">
              When custom internal software makes sense
            </h3>
            <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
              Building a dedicated web application is not always the first move.
              Here is when it helps and when a simpler tool is enough.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 rounded-[20px] overflow-hidden border border-[#141513]/[0.14] bg-[#FCFBFA]">
            <div className="p-7 sm:p-8 space-y-5 md:border-r border-b md:border-b-0 border-[#141513]/[0.12]">
              <h4 className="font-display font-semibold text-lg text-[#141513]">
                Worth building custom
              </h4>
              <ul className="space-y-3.5">
                {customFitItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#2E2D29] leading-relaxed"
                  >
                    <span className="mt-0.5 size-5 rounded-full bg-brand-tint text-brand flex items-center justify-center shrink-0">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 sm:p-8 space-y-5 bg-[#F8F7F3]">
              <h4 className="font-display font-semibold text-lg text-[#141513]">
                A simpler tool is probably enough
              </h4>
              <ul className="space-y-3.5">
                {simplerToolItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#4A4943] leading-relaxed"
                  >
                    <span className="mt-0.5 size-5 rounded-full bg-[#EAE8E1] text-[#5A5850] flex items-center justify-center shrink-0">
                      <Minus className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
