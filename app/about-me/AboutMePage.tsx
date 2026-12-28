'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedinIn, FaPinterest } from 'react-icons/fa';
import { FileText, ArrowUpRight } from 'lucide-react';
import Navbar from '~/components/Navbar';
import ContactModal from '~/components/ContactModal';
import Cta from '~/components/Cta';

const experience = [
  {
    company: 'Gopsal Global Limited',
    role: 'Software Developer',
    context:
      'Business support organisation working across HR, payroll, fleet administration, and related management services.',
    highlights: [
      'Helped build GoFlow HR, replacing a PDF-and-email employee onboarding process with a central platform used by around 130 people across locations, reducing onboarding time by at least 35%.',
      'Develop and maintain a multi-branch fleet management system supporting around 30 vehicles per month across Port Harcourt, Lagos, and Abuja, connecting FRSC vehicle lookups, compliance records, branch permissions, and automatic Paystack payment confirmation.',
      'Worked on Verify / iVerify (associated with a Dangote contract) to structure employee and guarantor verification workflows, handling over 300 guarantor checks and, in a related integration, verifying over 500 employee details despite incomplete external documentation.',
    ],
  },
  {
    company: 'Banister-staff',
    role: 'Full Stack Developer',
    context:
      'Platform helping households hire, manage, and pay vetted domestic workers in one place.',
    highlights: [
      'Migrated the company site from Tilda to a custom-built web application, contributing to a 45% increase in conversion rate.',
      'Set up the live production site, domain routing, and automated customer email delivery.',
      'Set up Google Analytics and Meta Ads tracking so the team had measurable visibility into user activity.',
    ],
  },
  {
    company: 'Rockhills Hotel',
    role: 'Full Stack Developer',
    context:
      'Hospitality business moving from paper-based reporting to digital oversight.',
    highlights: [
      'Replaced scattered paper bookkeeping with a centralised digital management dashboard.',
      'Brought financial performance (approx. NGN 51M revenue and NGN 41M net proceeds tracked) into clear views management could review and approve from a phone.',
      'Created traceable daily records to reduce blind spots across shifts.',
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
  {
    name: 'Pinterest',
    href: 'https://www.pinterest.com/Eloho_ken/',
    icon: FaPinterest,
  },
];

export default function AboutMePage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-36">
        {/* Intro */}
        <section className="pb-20 sm:pb-24 border-b border-[#141513]/[0.14]">
          <div className="dossier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="display-h1">Eloho Kennedy</h1>
                <p className="text-lg sm:text-xl text-[#141513] font-medium leading-relaxed">
                  Software developer turning manual, paper-based, and fragmented
                  business processes into unified internal web applications.
                </p>
                <div className="space-y-4 text-base text-[#4A4943] leading-[1.7]">
                  <p>
                    I started learning software development in 2020 with Python
                    before moving into web applications. Over the past three
                    plus years, most of my work has been on internal software
                    used by real teams: HR onboarding, multi-branch fleet
                    administration, employee and guarantor verification, and
                    hotel reporting.
                  </p>
                  <p>
                    At first those projects looked like separate jobs in
                    different industries. Stepping back, the pattern was clear.
                    Each one required understanding how people currently work,
                    finding where information gets scattered, and building one
                    structured system that brings records, permissions, and
                    visibility together.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ContactModal
                    btnText="Get in Touch"
                    className="bg-[#14362B] hover:bg-[#0E281F] text-[#F7F5F0] rounded-lg px-5 py-2.5 h-auto text-sm font-medium border-none shadow-none"
                  />
                  <Link
                    href="/Eloho Kennedy's resume.pdf"
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#141513]/20 bg-[#F7F5F0] hover:bg-white px-5 py-2.5 text-sm font-medium text-[#141513] transition-colors"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    Download Resume
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#141513]/[0.16] bg-[#DFD9CC]">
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
                        className="hover:text-[#14362B] transition-colors"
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

        {/* Experience */}
        <section className="bg-[#F7F5F0] py-20 sm:py-24 border-b border-[#141513]/[0.14]">
          <div className="dossier-container space-y-12">
            <div className="max-w-2xl">
              <h2 className="display-h2">
                Where I have built and supported business software.
              </h2>
            </div>

            <div className="divide-y divide-[#141513]/[0.14] border-t border-b border-[#141513]/[0.14]">
              {experience.map((item) => (
                <article
                  key={item.company}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <h3 className="font-display font-semibold text-2xl text-[#141513]">
                      {item.company}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14362B]">
                      {item.role}
                    </p>
                    <p className="text-sm text-[#4A4943] leading-relaxed">
                      {item.context}
                    </p>
                  </div>

                  <ul className="lg:col-span-8 space-y-3.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm sm:text-base text-[#2E2D29] leading-relaxed"
                      >
                        <span className="font-semibold text-[#14362B]">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div>
              <Link
                href="/#proof"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14362B] hover:text-[#0E281F] underline decoration-[#14362B]/40 hover:decoration-[#14362B]"
              >
                Explore the four live system breakdowns
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="bg-[#ECE8DF] py-20 sm:py-24 border-b border-[#141513]/[0.14]">
          <div className="dossier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-3">
                <h2 className="display-h2">
                  Engineering roots, applied to business systems.
                </h2>
                <p className="text-sm sm:text-base text-[#4A4943] leading-relaxed">
                  Studying engineering shaped how I break down problems: look at
                  the whole system, trace how inputs move through it, identify
                  constraints, and design something reliable.
                </p>
              </div>

              <div className="lg:col-span-7 paper-sheet p-7 sm:p-8 flex flex-col sm:flex-row justify-between items-start gap-6">
                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-2xl text-[#141513]">
                    University of Benin
                  </h3>
                  <p className="text-sm font-medium text-[#14362B]">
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
            </div>
          </div>
        </section>

        {/* Beyond the Screen */}
        <section className="bg-[#F7F5F0] py-20 sm:py-24">
          <div className="dossier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="display-h2">Beyond the screen</h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base text-[#4A4943] leading-[1.7]">
                <p>
                  When I am off the clock, I keep things pretty laid back. I
                  enjoy listening to podcasts closely, especially Mel Robbins.
                </p>
                <p>
                  Music is usually country or reggae. For movies, I am a big
                  horror fan and prefer watching them at night when the mood is
                  right.
                </p>
                <p>
                  On weekends, football takes over. I support Manchester City,
                  and following Pep Guardiola&apos;s teams since 2016 has been
                  one of the easiest ways to switch off from work.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Cta
          heading="Want to work together or discuss a role?"
          description="Send a short note and I will get back to you within one business day."
        >
          <ContactModal
            btnText="Send a Message"
            className="bg-[#ECE8DF] hover:bg-[#F7F5F0] text-[#141513] rounded-lg px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
          />
        </Cta>
      </main>
    </>
  );
}
