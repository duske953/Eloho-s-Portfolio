const bottlenecks = [
  {
    title: 'Work stalls in inboxes and chat threads',
    description:
      'Staff send forms, approvals, and files over email or messaging apps. Managers spend hours digging through threads to see who started, what is missing, and who needs a reminder.',
  },
  {
    title: 'Different people keep separate copies of the same work',
    description:
      'Each person or department tracks daily operations in their own spreadsheet. That leads to duplicate typing and numbers that stop matching.',
  },
  {
    title: 'Staff repeat the same manual checks every day',
    description:
      'Your team verifies details by hand, copies information from one file into another, and chases incomplete submissions one message at a time.',
  },
  {
    title: 'Leadership waits for numbers that already exist',
    description:
      'Daily sales, open work, and approvals sit on paper or across separate folders. Reviewing how the business is doing takes hours when it should take minutes.',
  },
];

export default function ProblemsSolved() {
  return (
    <section className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#141513]/[0.14]">
      <div className="dossier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <h2 className="display-h2">
              When your operations outgrow spreadsheets and email.
            </h2>
            <p className="text-base text-[#4A4943] leading-[1.65]">
              Manual tools work early on. Once your team or daily volume grows,
              those same habits slow every handoff down.
            </p>
          </div>

          <ul className="lg:col-span-7 divide-y divide-[#141513]/[0.14] border-t border-b border-[#141513]/[0.14]">
            {bottlenecks.map((item) => (
              <li key={item.title} className="py-6 sm:py-7 space-y-2">
                <h3 className="font-display font-semibold text-xl text-[#141513]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
