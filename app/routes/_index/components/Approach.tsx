const processSteps = [
  {
    step: 'Step 1',
    title: 'Map how your team works today',
    description:
      'We walk through the spreadsheets, forms, approvals, and handoffs your staff use now so nothing important gets missed.',
  },
  {
    step: 'Step 2',
    title: 'Agree on records, permissions, and scope',
    description:
      'We define who can view, edit, or approve each step, and separate tasks that should run automatically from decisions people should keep.',
  },
  {
    step: 'Step 3',
    title: 'Review working progress early',
    description:
      'You test real screens and daily workflows as they come together, while there is still room for feedback from the people who will use them.',
  },
  {
    step: 'Step 4',
    title: 'Roll out and support daily use',
    description:
      'Once your team starts using the system, I stay available to fix issues and adjust rough spots that only show up in daily work.',
  },
];

export default function Approach() {
  return (
    <section
      id="process"
      className="bg-[#ECE8DF] py-20 sm:py-28 border-b border-[#141513]/[0.14] scroll-mt-16"
    >
      <div id="approach" className="sr-only" aria-hidden="true" />

      <div className="dossier-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-h2">What working together looks like.</h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            Clear scope before work starts, steady updates, and a system built
            around how your staff already operate.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#141513]/[0.16] pt-8">
          {processSteps.map((item) => (
            <li key={item.step} className="space-y-3">
              <span className="inline-block text-xs font-semibold text-[#14362B] bg-[#DFD9CC] px-2.5 py-1 rounded-md">
                {item.step}
              </span>
              <h3 className="font-display font-semibold text-xl text-[#141513] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#4A4943] leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
