'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { ArrowUp } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { openCommandPalette } from './CommandPalette';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-rails border-t border-[#141513]/[0.12] bg-[#F5F4F0] pb-24 md:pb-12 pt-12">
      <div className="dossier-container flex flex-col gap-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 items-start md:items-center">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              aria-label="Eloho Kennedy Home"
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg shrink-0"
            >
              <BrandLogo size="lg" />
            </Link>
            <div>
              <Link
                href="/"
                className="font-display font-semibold text-xl text-[#141513] tracking-[-0.02em]"
              >
                Eloho Kennedy
              </Link>
              <p className="text-xs text-[#4A4943] mt-0.5">
                Software Developer | Building Internal Web Applications That
                Replace Manual Workflows
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4943]">
            <Link
              href="/#how-i-help"
              className="hover:text-[#141513] transition-colors"
            >
              How I Help
            </Link>
            <Link
              href="/#proof"
              className="hover:text-[#141513] transition-colors"
            >
              Work
            </Link>
            <Link
              href="/#process"
              className="hover:text-[#141513] transition-colors"
            >
              Process
            </Link>
            <Link
              href="/about-me"
              className="hover:text-[#141513] transition-colors"
            >
              About
            </Link>
            <Link
              href="/Eloho Kennedy's resume.pdf"
              target="_blank"
              className="hover:text-[#141513] transition-colors"
            >
              Resume
            </Link>
          </div>

          <div className="flex items-center gap-4 text-[#4A4943]">
            <Link
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              href="https://linkedin.com/in/eloho-kennedy-65b731139"
              className="hover:text-brand transition-colors"
            >
              <FaLinkedinIn className="size-4" aria-hidden="true" />
            </Link>
            <Link
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              href="https://github.com/duske953"
              className="hover:text-brand transition-colors"
            >
              <FaGithub className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-[#141513]/[0.1] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#5A5850]">
          <p>© {year} Eloho Kennedy. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#5A5850] hover:text-[#141513] transition-colors"
            >
              <span>Quick jump</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#FCFBFA] border border-[#141513]/15 text-[#141513]">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/privacy-policy"
              className="hover:text-[#141513] transition-colors"
            >
              Privacy Policy
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium text-[#141513] hover:text-brand transition-colors"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
