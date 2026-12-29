import { ReactNode } from 'react';
import { Reveal } from '~/components/Motion';

export default function Cta({
  heading,
  description,
  children,
}: {
  eyebrow?: string;
  heading: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="section-rails-dark bg-brand text-[#F7F5F0] py-20 sm:py-28">
      <div className="dossier-container">
        <Reveal className="max-w-3xl space-y-6">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.025em] leading-[1.05] text-[#F7F5F0]">
            {heading}
          </h2>
          <p className="text-base sm:text-lg text-brand-on-dark leading-relaxed max-w-xl">
            {description}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
