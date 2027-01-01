import { ReactNode } from 'react';
import { RailTicks, Reveal, RevealList, RevealItem } from '~/components/Motion';

const highlightClass =
  'bg-brand-tint text-[#141513] px-1 py-0.5 rounded-[4px] font-medium [box-decoration-break:clone]';

const leadTestimonial: {
  quote: ReactNode;
  name: string;
  role: string;
  src: string;
} = {
  quote: (
    <>
      If you&apos;re looking for a developer who{' '}
      <mark className={highlightClass}>
        respects your time, communicates clearly, and actually cares about the
        outcome,
      </mark>{' '}
      you&apos;ll be very lucky to have Eloho Kennedy on your project.
    </>
  ),
  name: 'Ksenia Vjazni',
  role: 'Fractional COO & Business Architect',
  src: '/testimonials/Ksenija.jpeg',
};

const supportingTestimonials: {
  quote: ReactNode;
  name: string;
  role: string;
  src: string;
}[] = [
  {
    quote: (
      <>
        Kennedy built a hotel management system that changed how we run the
        hotel. Everything is now digital, with{' '}
        <mark className={highlightClass}>
          no more paper records or missing cash.
        </mark>{' '}
        I can{' '}
        <mark className={highlightClass}>
          monitor operations and approve reports from my phone,
        </mark>{' '}
        which has made management much easier.
      </>
    ),
    name: 'Emmanuel Oghounu',
    role: 'Director, Rockhills Hotel',
    src: '/testimonials/emma.jpg',
  },
  {
    quote: (
      <>
        Working with Kennedy made a clear difference. Our tracking tools were
        set up properly, and our{' '}
        <mark className={highlightClass}>
          online presence and conversion rate increased significantly.
        </mark>{' '}
        He is fast, clear in communication, and attentive from start to finish.
      </>
    ),
    name: 'Natalie Antoshchuk',
    role: 'Founder, Banister-staff',
    src: '/testimonials/Natalie.jpeg',
  },
  {
    quote: (
      <>
        Eloho was great to work with from start to finish. Communication was
        clear, and he{' '}
        <mark className={highlightClass}>
          brought all our ideas to life with patience and attention to detail.
        </mark>{' '}
        We could not have asked for a better developer for the job.
      </>
    ),
    name: 'Mariia Antoshchuk',
    role: 'Head of HR',
    src: '/testimonials/Mariia.jpeg',
  },
];

export default function Testimonial() {
  return (
    <section
      id="testimonials"
      className="relative section-rails bg-[#FCFBFA] py-20 sm:py-28 border-b border-[#141513]/[0.12] scroll-mt-24"
    >
      <div className="dossier-container space-y-14">
        <div className="max-w-2xl">
          <h2 className="display-h2">
            What directors and founders{' '}
            <span className="text-[#646159]">say about the work.</span>
          </h2>
        </div>

        {/* Featured lead testimonial (asymmetric scale break) */}
        <Reveal>
          <figure className="pt-8 pb-10 border-t border-b border-[#141513]/[0.16] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <blockquote className="lg:col-span-9 font-display text-2xl sm:text-3xl text-[#141513] leading-[1.35] tracking-[-0.015em]">
              &ldquo;{leadTestimonial.quote}&rdquo;
            </blockquote>

            <figcaption className="lg:col-span-3 flex items-center gap-3.5 lg:justify-end">
              <img
                src={leadTestimonial.src}
                alt={leadTestimonial.name}
                className="size-12 rounded-full object-cover border border-[#141513]/20 shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-[#141513]">
                  {leadTestimonial.name}
                </p>
                <p className="text-xs text-[#4A4943]">{leadTestimonial.role}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>

        {/* Three supporting testimonials in crisp hairline columns */}
        <RevealList className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {supportingTestimonials.map((item) => (
            <RevealItem
              key={item.name}
              className="flex flex-col justify-between gap-6"
            >
              <blockquote className="text-sm sm:text-base text-[#2E2D29] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-[#141513]/[0.12]">
                <img
                  src={item.src}
                  alt={item.name}
                  className="size-10 rounded-full object-cover border border-[#141513]/15 shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-[#141513]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#4A4943]">{item.role}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealList>
      </div>
      <RailTicks />
    </section>
  );
}
