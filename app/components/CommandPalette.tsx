'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  FileText,
  FolderOpen,
  Mail,
  Search,
  ExternalLink,
  X,
} from 'lucide-react';
import { cn } from '~/lib/utils';

type CommandGroup = 'Selected Work' | 'Pages & Sections' | 'Actions';

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: CommandGroup;
  keywords: string;
  action: 'route' | 'external' | 'contact';
  href?: string;
}

const commandItems: CommandItem[] = [
  {
    id: 'hr-onboarding',
    label: 'HR Onboarding Portal',
    hint: 'Employee onboarding · 35%+ faster',
    group: 'Selected Work',
    keywords: 'hr onboarding portal employees forms pdf',
    action: 'route',
    href: '/systems/hr-onboarding',
  },
  {
    id: 'fleet-operations',
    label: 'Fleet Operations',
    hint: 'Multi-branch fleet · 3 cities',
    group: 'Selected Work',
    keywords: 'fleet vehicles branches lagos abuja port harcourt paystack frsc',
    action: 'route',
    href: '/systems/fleet-operations',
  },
  {
    id: 'verification-portal',
    label: 'Verification Portal',
    hint: 'Employee & guarantor checks · 500+ & 300+',
    group: 'Selected Work',
    keywords: 'verification guarantor employee pdf checks queue',
    action: 'route',
    href: '/systems/verification-portal',
  },
  {
    id: 'operations-dashboard',
    label: 'Operations Dashboard',
    hint: 'Management reporting · NGN 51M+ tracked',
    group: 'Selected Work',
    keywords: 'hotel reporting dashboard revenue hospitality management',
    action: 'route',
    href: '/systems/operations-dashboard',
  },
  {
    id: 'home',
    label: 'Home',
    hint: 'Overview & workflow canvas',
    group: 'Pages & Sections',
    keywords: 'home top start overview',
    action: 'route',
    href: '/',
  },
  {
    id: 'how-i-help',
    label: 'How I Can Help',
    hint: 'Capabilities & hiring / founder paths',
    group: 'Pages & Sections',
    keywords: 'help services capabilities hiring founders',
    action: 'route',
    href: '/#how-i-help',
  },
  {
    id: 'proof',
    label: 'Selected Work',
    hint: 'Four case studies with sample previews',
    group: 'Pages & Sections',
    keywords: 'proof case studies portfolio dossier',
    action: 'route',
    href: '/#proof',
  },
  {
    id: 'process',
    label: 'Working Process',
    hint: '4 steps from discovery to rollout',
    group: 'Pages & Sections',
    keywords: 'process steps how we work approach',
    action: 'route',
    href: '/#process',
  },
  {
    id: 'about',
    label: 'About Eloho Kennedy',
    hint: 'Background, experience & education',
    group: 'Pages & Sections',
    keywords: 'about bio experience education uniben background',
    action: 'route',
    href: '/about-me',
  },
  {
    id: 'contact',
    label: 'Send a Message',
    hint: 'Replies within one business day',
    group: 'Actions',
    keywords: 'contact email message hire project role talk',
    action: 'contact',
  },
  {
    id: 'resume',
    label: 'Download Resume (PDF)',
    hint: 'Opens in a new tab',
    group: 'Actions',
    keywords: 'resume cv pdf download',
    action: 'external',
    href: "/Eloho Kennedy's resume.pdf",
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    hint: 'linkedin.com/in/eloho-kennedy',
    group: 'Actions',
    keywords: 'linkedin social profile',
    action: 'external',
    href: 'https://linkedin.com/in/eloho-kennedy-65b731139',
  },
  {
    id: 'github',
    label: 'GitHub Profile',
    hint: 'github.com/duske953',
    group: 'Actions',
    keywords: 'github code repos social',
    action: 'external',
    href: 'https://github.com/duske953',
  },
];

const groupOrder: CommandGroup[] = [
  'Selected Work',
  'Pages & Sections',
  'Actions',
];

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  }
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commandItems;
    return commandItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  function runItem(item: CommandItem) {
    setOpen(false);
    if (item.action === 'contact') {
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
      return;
    }
    if (item.action === 'external' && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.href) {
      router.push(item.href);
    }
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      runItem(filtered[activeIndex]);
    }
  }

  const getIcon = (item: CommandItem) => {
    if (item.group === 'Selected Work') return FolderOpen;
    if (item.action === 'contact') return Mail;
    if (item.id === 'resume') return FileText;
    if (item.action === 'external') return ExternalLink;
    return Compass;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] bg-[#141513]/40 backdrop-blur-[2px] flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FCFBFA] border border-[#141513]/15 shadow-[0_24px_60px_-16px_rgba(20,21,19,0.28)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#141513]/[0.1]">
              <Search
                className="size-4 text-[#5A5850] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a system, section, or action..."
                className="w-full bg-transparent text-sm text-[#141513] placeholder:text-[#78766E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick jump"
                className="p-1 rounded-md text-[#5A5850] hover:text-[#141513] hover:bg-[#F5F4F0] transition-colors"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5A5850]">
                  No matching destinations.
                </p>
              ) : (
                groupOrder.map((group) => {
                  const itemsInGroup = filtered.filter(
                    (item) => item.group === group,
                  );
                  if (itemsInGroup.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A5850]">
                        {group}
                      </p>
                      <ul role="listbox">
                        {itemsInGroup.map((item) => {
                          const flatIndex = filtered.findIndex(
                            (f) => f.id === item.id,
                          );
                          const isSelected = flatIndex === activeIndex;
                          const Icon = getIcon(item);

                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                onClick={() => runItem(item)}
                                className={cn(
                                  'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors',
                                  isSelected
                                    ? 'bg-brand-tint text-brand'
                                    : 'text-[#141513] hover:bg-[#F5F4F0]',
                                )}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <Icon
                                    className={cn(
                                      'size-4 shrink-0',
                                      isSelected
                                        ? 'text-brand'
                                        : 'text-[#5A5850]',
                                    )}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0">
                                    <span className="text-sm font-medium block truncate">
                                      {item.label}
                                    </span>
                                    <span className="text-xs text-[#5A5850] block truncate">
                                      {item.hint}
                                    </span>
                                  </span>
                                </span>
                                <ArrowRight
                                  className={cn(
                                    'size-3.5 shrink-0 transition-opacity',
                                    isSelected ? 'opacity-100' : 'opacity-0',
                                  )}
                                  aria-hidden="true"
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[#141513]/[0.1] bg-[#F5F4F0] flex items-center justify-between text-[11px] text-[#5A5850]">
              <span className="flex items-center gap-3">
                <span>
                  <kbd className="font-mono px-1.5 py-0.5 rounded bg-[#FCFBFA] border border-[#141513]/15 text-[#141513]">
                    ↑↓
                  </kbd>{' '}
                  navigate
                </span>
                <span>
                  <kbd className="font-mono px-1.5 py-0.5 rounded bg-[#FCFBFA] border border-[#141513]/15 text-[#141513]">
                    ↵
                  </kbd>{' '}
                  open
                </span>
              </span>
              <span>
                <kbd className="font-mono px-1.5 py-0.5 rounded bg-[#FCFBFA] border border-[#141513]/15 text-[#141513]">
                  Esc
                </kbd>{' '}
                close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
