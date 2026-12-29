'use client';

import Link from 'next/link';
import { cn } from '~/lib/utils';
import { ReactNode, useEffect, useState } from 'react';
import ContactModal from './ContactModal';
import BrandLogo from './BrandLogo';
import { openCommandPalette } from './CommandPalette';
import { Briefcase, FolderOpen, User, Mail, Search } from 'lucide-react';

const navLinks = [
  { href: '/#how-i-help', label: 'How I Help' },
  { href: '/#proof', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/about-me', label: 'About' },
];

export default function Navbar({ className }: { className?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b',
        scrolled
          ? 'bg-brand/[0.96] backdrop-blur-md border-[#FCFBFA]/[0.14]'
          : 'bg-[#F5F4F0]/95 backdrop-blur-sm border-[#141513]/[0.1]',
        className,
      )}
    >
      <nav
        aria-label="Primary"
        className="dossier-container h-16 flex items-center justify-between gap-6"
      >
        <Link
          href="/"
          aria-label="Eloho Kennedy Home"
          className={cn(
            'inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 rounded-lg',
            scrolled
              ? 'focus-visible:ring-[#FCFBFA]'
              : 'focus-visible:ring-brand',
          )}
        >
          <BrandLogo size="lg" tone={scrolled ? 'light' : 'brand'} />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-7">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors duration-200',
                    scrolled
                      ? 'text-brand-on-dark hover:text-[#F7F5F0]'
                      : 'text-[#4A4943] hover:text-[#141513]',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick jump menu (Command K)"
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 h-9 text-xs font-medium border transition-colors duration-300',
              scrolled
                ? 'border-[#FCFBFA]/25 text-brand-on-dark hover:text-[#FCFBFA] hover:border-[#FCFBFA]/45'
                : 'border-[#141513]/15 bg-[#FCFBFA]/70 text-[#4A4943] hover:text-[#141513] hover:border-[#141513]/30',
            )}
          >
            <Search className="size-3.5" aria-hidden="true" />
            <kbd className="font-mono text-[11px]">⌘K</kbd>
          </button>

          <ContactModal
            listenForGlobalOpen
            btnText="Get in Touch"
            className={cn(
              'rounded-full px-5 py-2 h-9 text-xs font-semibold border-none shadow-none transition-colors duration-300',
              scrolled
                ? 'bg-[#F7F5F0] hover:bg-white text-[#141513]'
                : 'bg-brand hover:bg-brand-deep text-[#F7F5F0]',
            )}
          />
        </div>

        <div className="md:hidden">
          <ContactModal
            btnText="Contact"
            className={cn(
              'rounded-full px-4 py-1.5 h-8 text-xs font-semibold border-none shadow-none transition-colors duration-300',
              scrolled
                ? 'bg-[#F7F5F0] hover:bg-white text-[#141513]'
                : 'bg-brand hover:bg-brand-deep text-[#F7F5F0]',
            )}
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
      <ul className="grid grid-cols-4 items-center py-2 px-2 bg-[#FCFBFA] border border-[#141513]/15 rounded-full shadow-[0_12px_32px_rgba(20,21,19,0.14)]">
        <BottomNavLink href="/#how-i-help" text="Help">
          <Briefcase className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <BottomNavLink href="/#proof" text="Work">
          <FolderOpen className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <BottomNavLink href="/about-me" text="About">
          <User className="size-4" aria-hidden="true" />
        </BottomNavLink>
        <li className="flex justify-center">
          <ContactModal
            btnText={
              <span className="flex flex-col items-center gap-1 text-brand">
                <Mail className="size-4" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">
                  Contact
                </span>
              </span>
            }
            className="bg-transparent hover:bg-[#F5F4F0] px-2 py-1.5 h-auto rounded-full border-none shadow-none"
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
