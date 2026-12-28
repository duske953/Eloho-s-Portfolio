'use client';

import Link from 'next/link';
import { cn } from '~/lib/utils';
import { ReactNode, useEffect, useState } from 'react';
import ContactModal from './ContactModal';
import { Briefcase, FolderOpen, User, Mail } from 'lucide-react';

const navLinks = [
  { href: '/#how-i-help', label: 'How I Help' },
  { href: '/#proof', label: 'Proof' },
  { href: '/#process', label: 'Process' },
  { href: '/about-me', label: 'About' },
];

export default function Navbar({ className }: { className?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b',
        scrolled
          ? 'bg-[#ECE8DF]/95 border-[#141513]/[0.16]'
          : 'bg-[#ECE8DF] border-[#141513]/[0.1]',
        className,
      )}
    >
      <nav
        aria-label="Primary"
        className="dossier-container h-16 flex items-center justify-between gap-6"
      >
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14362B] rounded"
        >
          <span className="font-display font-semibold text-lg tracking-[-0.02em] text-[#141513]">
            Eloho Kennedy
          </span>
          <span className="hidden sm:inline-block text-xs text-[#4A4943] pl-3 border-l border-[#141513]/20">
            Software Developer
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-[#4A4943] hover:text-[#141513] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ContactModal
            btnText="Get in Touch"
            className="bg-[#14362B] hover:bg-[#0E281F] text-[#F7F5F0] rounded-lg px-4 py-2 h-9 text-xs font-medium border-none shadow-none"
          />
        </div>

        <div className="md:hidden">
          <ContactModal
            btnText="Contact"
            className="bg-[#14362B] hover:bg-[#0E281F] text-[#F7F5F0] rounded-lg px-3.5 py-1.5 h-8 text-xs font-medium border-none shadow-none"
          />
        </div>
      </nav>
    </header>
  );
}

export function BottomNavBar() {
  const [scrollingDown, setScrollingDown] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollingDown(currentScrollY > lastScrollY && currentScrollY > 80);
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm transition-all duration-300 md:hidden',
        scrollingDown
          ? 'translate-y-24 opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100',
      )}
    >
      <ul className="grid grid-cols-4 items-center py-2 px-2 bg-[#F7F5F0] border border-[#141513]/20 rounded-xl shadow-[0_12px_32px_rgba(20,21,19,0.16)]">
        <BottomNavLink href="/#how-i-help" text="Help">
          <Briefcase className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <BottomNavLink href="/#proof" text="Proof">
          <FolderOpen className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <BottomNavLink href="/about-me" text="About">
          <User className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <li className="flex justify-center">
          <ContactModal
            btnText={
              <span className="flex flex-col items-center gap-1 text-[#14362B]">
                <Mail className="size-4" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">
                  Contact
                </span>
              </span>
            }
            className="bg-transparent hover:bg-[#ECE8DF] px-2 py-1.5 h-auto rounded-lg border-none shadow-none"
          />
        </li>
      </ul>
    </nav>
  );
}

function BottomNavLink({
  text,
  href,
  children,
}: {
  text: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="flex flex-col items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[#4A4943] hover:text-[#141513] transition-colors"
      >
        {children}
        <span className="text-[10px] font-semibold uppercase tracking-wider">
          {text}
        </span>
      </Link>
    </li>
  );
}
