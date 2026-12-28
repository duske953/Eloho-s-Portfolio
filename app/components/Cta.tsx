import { ReactNode } from 'react';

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
    <section className="bg-[#14362B] text-[#F7F5F0] py-20 sm:py-28">
      <div className="dossier-container">
        <div className="max-w-3xl space-y-6">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.025em] leading-[1.05] text-[#F7F5F0]">
            {heading}
          </h2>
          <p className="text-base sm:text-lg text-[#C9D6CE] leading-relaxed max-w-xl">
            {description}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
