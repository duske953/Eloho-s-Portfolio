'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FileText, ArrowUpRight } from 'lucide-react';
import Navbar from '~/components/Navbar';
import ContactModal from '~/components/ContactModal';
import Cta from '~/components/Cta';
import { Reveal, RevealList, RevealItem } from '~/components/Motion';

const workPrinciples = [
  {
    title: 'Start with the people doing the work',
    detail:
      'Before building anything, I sit with the staff handling the forms, spreadsheets, and approvals today so the software matches how the team works day to day.',
  },
  {
    title: 'Keep communication clear and predictable',
    detail:
      'I explain decisions clearly, share working screens early, and keep you updated on what is done, what is next, and what needs your input.',
  },
  {
    title: 'Stay reachable after rollout',
    detail:
      'Real edge cases appear once a team uses software every day. I stay available to fix issues and smooth out rough spots during adoption.',
  },
];

const experience = [
  {
    company: 'Gopsal Global Limited',
    role: 'Software Developer',
    period: 'Current role',
    context:
      'Business support organization working across HR, payroll, fleet administration, and related management services.',
    highlights: [
      {
        text: 'Helped build GoFlow HR, replacing a PDF-and-email employee onboarding process with a central platform used by around 130 people across locations, reducing onboarding time by at least 35%.',
        href: '/systems/goflow-hr',
        linkLabel: 'GoFlow HR breakdown',
      },
      {
        text: 'Develop and maintain a multi-branch fleet management system supporting around 30 vehicles per month across Port Harcourt, Lagos, and Abuja, connecting vehicle lookups, compliance records, branch permissions, and automatic payment confirmation.',
        href: '/systems/gopsal-fleet',
        linkLabel: 'Fleet system breakdown',
      },
      {
        text: 'Worked on Verify to structure employee and guarantor verification workflows, processing over 300 guarantor checks and verifying over 500 employee details with structured PDF record exports.',
        href: '/systems/verify-system',
        linkLabel: 'Verify breakdown',
      },
    ],
  },
  {
    company: 'Rockhills Hotel',
    role: 'Full Stack Developer',
    period: 'Past project',
    context:
      'Hospitality business moving from paper-based shift reporting to central management oversight.',
    highlights: [
      {
        text: 'Replaced scattered paper bookkeeping with a central management dashboard built for daily review.',
        href: '/systems/rockhills-dashboard',
        linkLabel: 'Rockhills breakdown',
      },
      {
        text: 'Brought financial figures (approx. NGN 51M revenue and NGN 41M net proceeds tracked) into clear views management could review and approve from a phone.',
      },
      {
        text: 'Created traceable daily records across shifts to cut blind spots in daily reporting.',
      },
    ],
  },
  {
    company: 'Banister-staff',
    role: 'Full Stack Developer',
    period: 'Past project',
    context:
      'Platform helping households hire, manage, and pay vetted domestic workers in one place.',
    highlights: [
      {
        text: 'Replaced an off-the-shelf website builder with a custom web application, contributing to a 45% increase in conversion rate.',
      },
      {
        text: 'Set up the live site, automated customer email delivery, and visitor activity reporting so the team had measurable visibility into how people used the platform.',
      },
    ],
  },
];

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/eloho-kennedy-65b731139',
    icon: FaLinkedinIn,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/duske953',
    icon: FaGithub,
  },
];

export default function AboutMePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="pt-28 sm:pt-36">
        {/* Intro */}
        <section className="section-rails bg-[#F5F4F0] pb-20 sm:pb-24 border-b border-[#141513]/[0.12]">
          <div className="dossier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="display-h1">Eloho Kennedy</h1>
                <p className="text-lg sm:text-xl text-[#141513] font-medium leading-relaxed">
                  Software developer building internal web applications that
                  replace slow manual workflows.
                </p>
                <div className="space-y-4 text-base text-[#4A4943] leading-[1.7]">
                  <p>
                    Over the past three years, my work has centered on internal
                    software used by real teams every day: HR onboarding,
                    multi-branch fleet administration, employee and guarantor
                    verification, and hotel reporting.
                  </p>
                  <p>
                    Those projects sit in different industries, yet the core
                    challenge is always the same. People spend hours chasing
                    updates across spreadsheets, paper notebooks, and chat
                    threads. I map how the work moves today, spot where handoffs
                    stall, and build structured web software that brings daily
                    records and oversight together.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ContactModal
                    btnText="Get in Touch"
                    className="bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-6 py-2.5 h-auto text-sm font-semibold border-none shadow-none"
                  />
                  <Link
                    href="/Eloho Kennedy's resume.pdf"
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-[#141513]/20 bg-[#FCFBFA] hover:bg-white px-5 py-2.5 text-sm font-medium text-[#141513] transition-colors"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    Download Resume
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#141513]/[0.16] bg-[#EAE8E1]">
                  <Image
                    src="/Eloho's profile.png"
                    alt="Eloho Kennedy"
                    width={500}
                    height={625}
                    className="size-full object-cover"
                    priority
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-t border-b border-[#141513]/[0.14]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A5850]">
                    Elsewhere
                  </span>
                  <div className="flex items-center gap-4 text-[#4A4943]">
                    {socialLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        className="hover:text-brand transition-colors"
                      >
                        <link.icon className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How I work with teams + social proof */}
        <section className="section-rails bg-[#FCFBFA] py-20 sm:py-24 border-b border-[#141513]/[0.12]">
          <div className="dossier-container space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <h2 className="display-h2">
                  How I work <span className="text-[#646159]">with teams.</span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
                Good internal software depends as much on clear communication
                and rollout support as on the screens themselves.
              </p>
            </div>

            <RevealList className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#141513]/[0.14]">
              {workPrinciples.map((item) => (
                <RevealItem key={item.title} className="space-y-2.5">
                  <h3 className="font-display font-semibold text-xl text-[#141513] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A4943] leading-relaxed">
                    {item.detail}
                  </p>
                </RevealItem>
              ))}
            </RevealList>

            <Reveal>
              <figure className="pt-8 border-t border-[#141513]/[0.14] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <blockquote className="lg:col-span-9 font-display text-xl sm:text-2xl text-[#141513] leading-snug">
                &ldquo;Working with Eloho Kennedy was a smooth experience. He is
                reliable, takes initiative, and handles challenges calmly.
                Communication was clear throughout, and he genuinely cares
                about delivering a good outcome.&rdquo;
              </blockquote>
              <figcaption className="lg:col-span-3 flex items-center gap-3 lg:justify-end">
                <img
                  src="/testimonials/Ksenija.jpeg"
                  alt="Ksenia Vjazni"
                  className="size-11 rounded-full object-cover border border-[#141513]/15 shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-[#141513]">
                    Ksenia Vjazni
                  </p>
                  <p className="text-xs text-[#4A4943]">
                    Fractional COO &amp; Business Architect
                  </p>
                </div>
              </figcaption>
            </figure>
            </Reveal>
          </div>
        </section>

        {/* Experience */}
        <section className="section-rails bg-[#F5F4F0] py-20 sm:py-24 border-b border-[#141513]/[0.12]">
          <div className="dossier-container space-y-12">
            <Reveal className="max-w-2xl">
              <h2 className="display-h2">
                Where I have built and{' '}
                <span className="text-[#646159]">
                  supported business software.
                </span>
              </h2>
            </Reveal>

            <div className="divide-y divide-[#141513]/[0.14] border-t border-b border-[#141513]/[0.14]">
              {experience.map((item) => (
                <article
                  key={item.company}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display font-semibold text-2xl text-[#141513]">
                        {item.company}
                      </h3>
                      <span
                        className={
                          item.period === 'Current role'
                            ? 'text-[11px] font-semibold px-2 py-0.5 rounded bg-brand-tint text-brand'
                            : 'text-[11px] font-medium px-2 py-0.5 rounded bg-[#EAE8E1] text-[#4A4943]'
                        }
                      >
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                      {item.role}
                    </p>
                    <p className="text-sm text-[#4A4943] leading-relaxed">
                      {item.context}
                    </p>
                  </div>

                  <ul className="lg:col-span-8 space-y-4">
                    {item.highlights.map((point) => (
                      <li
                        key={point.text}
                        className="flex gap-3 text-sm sm:text-base text-[#2E2D29] leading-relaxed"
                      >
                        <span className="font-semibold text-brand">·</span>
                        <div className="space-y-1">
                          <p>{point.text}</p>
                          {'href' in point && point.href && (
                            <Link
                              href={point.href}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-deep underline decoration-brand/40 hover:decoration-brand"
                            >
                              <span>{point.linkLabel}</span>
                              <ArrowUpRight
                                className="size-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Beyond the Screen */}
        <section className="section-rails bg-[#FCFBFA] py-20 sm:py-24">
          <div className="dossier-container space-y-16">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-3">
                <h2 className="display-h2">
                  Engineering roots,{' '}
                  <span className="text-[#646159]">
                    applied to daily operations.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
                  Studying engineering shaped how I break down problems: look at
                  the whole system, trace how inputs move through it, identify
                  constraints, and design something reliable.
                </p>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#F5F4F0] border border-[#141513]/[0.12] p-7 sm:p-8 flex flex-col sm:flex-row justify-between items-start gap-6">
                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-2xl text-[#141513]">
                    University of Benin
                  </h3>
                  <p className="text-sm font-medium text-brand">
                    Bachelor of Engineering (B.Eng), Electrical/Electronics
                    Engineering
                  </p>
                  <p className="text-sm text-[#4A4943]">
                    Second Class Upper (2:1)
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#4A4943] tabular-data shrink-0">
                  2019 - 2025
                </span>
              </div>
            </Reveal>

            <Reveal className="pt-12 border-t border-[#141513]/[0.14] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#141513] tracking-[-0.02em]">
                  Beyond the screen
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-3 text-sm sm:text-base text-[#4A4943] leading-relaxed">
                <p>
                  Off the clock, I keep things laid back. I listen to podcasts
                  closely (especially Mel Robbins), put on country or reggae
                  music, and watch horror movies at night when the mood is
                  right.
                </p>
                <p>
                  On weekends, football takes over. I support Manchester City,
                  and following Pep Guardiola&apos;s teams since 2016 has been
                  one of my favorite ways to switch off from work.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <Cta
          heading="Want to work together or discuss a role?"
          description="Send a short note about your team, open role, or manual workflow. I reply within one business day."
        >
          <ContactModal
            btnText="Send a Message"
            className="bg-[#FCFBFA] hover:bg-white text-[#141513] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
          />
        </Cta>
      </main>
    </>
  );
}
