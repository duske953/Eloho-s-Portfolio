'use client';

import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 8,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.3, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EDITORIAL_EASE },
  },
};

export function RevealList({
  children,
  className,
  as = 'ul',
}: {
  children: ReactNode;
  className?: string;
  as?: 'ul' | 'ol';
}) {
  const Component = as === 'ol' ? motion.ol : motion.ul;
  return (
    <Component
      variants={listVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.li variants={itemVariants} className={className}>
      {children}
    </motion.li>
  );
}

export function TabPanelFade({
  activeKey,
  children,
  className,
}: {
  activeKey: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeKey}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -3 }}
        transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function RailTicks({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const stroke =
    tone === 'dark' ? 'rgba(252, 251, 250, 0.32)' : 'rgba(20, 21, 19, 0.24)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden xl:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[1220px] h-0 z-10"
    >
      <svg
        width="11"
        height="11"
        viewBox="0 0 11 11"
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
      >
        <path d="M5.5 0V11M0 5.5H11" stroke={stroke} strokeWidth="1" />
      </svg>
      <svg
        width="11"
        height="11"
        viewBox="0 0 11 11"
        className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2"
      >
        <path d="M5.5 0V11M0 5.5H11" stroke={stroke} strokeWidth="1" />
      </svg>
    </div>
  );
}

