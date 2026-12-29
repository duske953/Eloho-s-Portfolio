import Link from 'next/link';
import { ArrowUpRight, ExternalLink, ChevronRight } from 'lucide-react';
import { otherBuilds } from '~/data/systems';

export default function OtherBuilds() {
  return (
    <section
      id="other-builds"
      className="section-rails bg-[#F5F4F0] py-10 border-b border-[#141513]/[0.12] scroll-mt-16"
    >
      <div className="dossier-container">
        <details className="faq-item group">
          <summary className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer py-2 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">
            <div className="flex items-center gap-2.5">
              <ChevronRight
                className="size-4 text-brand shrink-0 transition-transform duration-200 group-open:rotate-90"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-semibold text-[#141513]">
                Earlier standalone and demonstration builds (5)
              </span>
            </div>
            <span className="text-xs text-[#5A5850] pl-6 sm:pl-0">
              Booking · E-commerce · Mapping · Real-time chat
            </span>
          </summary>

          <ul className="mt-4 divide-y divide-[#141513]/[0.12] border-t border-[#141513]/[0.12]">
            {otherBuilds.map((project) => (
              <li
                key={project.title}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <h3 className="md:col-span-3 text-sm font-semibold text-[#141513]">
                  {project.title}
                </h3>

                <p className="md:col-span-7 text-sm text-[#4A4943] leading-relaxed">
                  {project.summary}
                </p>

                <div className="md:col-span-2 flex items-center md:justify-end gap-4 text-xs font-semibold">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brand hover:text-brand-deep underline"
                  >
                    Live
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href={project.detailsUrl}
                    className="inline-flex items-center gap-1 text-[#4A4943] hover:text-[#141513]"
                  >
                    Notes
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
