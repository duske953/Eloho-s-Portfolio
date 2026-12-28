import Link from 'next/link';
import { FaGithub, FaLinkedinIn, FaPinterest } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#141513]/[0.14] bg-[#ECE8DF] pb-24 md:pb-12 pt-12">
      <div className="dossier-container flex flex-col gap-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 items-start md:items-center">
          <div>
            <Link
              href="/"
              className="font-display font-semibold text-xl text-[#141513] tracking-[-0.02em]"
            >
              Eloho Kennedy
            </Link>
            <p className="text-xs text-[#4A4943] mt-1">
              Software Developer | Building Internal Web Applications That
              Replace Manual Workflows
            </p>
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
              Proof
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
              className="hover:text-[#14362B] transition-colors"
            >
              <FaLinkedinIn className="size-4" aria-hidden="true" />
            </Link>
            <Link
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              href="https://github.com/duske953"
              className="hover:text-[#14362B] transition-colors"
            >
              <FaGithub className="size-4" aria-hidden="true" />
            </Link>
            <Link
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Pinterest"
              href="https://www.pinterest.com/Eloho_ken/"
              className="hover:text-[#14362B] transition-colors"
            >
              <FaPinterest className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-[#141513]/[0.12] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#5A5850]">
          <p>© {year} Eloho Kennedy. All rights reserved.</p>
          <Link
            href="/privacy-policy"
            className="hover:text-[#141513] transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
