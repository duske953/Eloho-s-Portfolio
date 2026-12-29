'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  FileWarning,
  Users,
  ClipboardCheck,
  BarChart3,
  ArrowDown,
} from 'lucide-react';
import BrandLogo from '~/components/BrandLogo';
import { cn } from '~/lib/utils';

type WorkflowKey = 'approvals' | 'records' | 'reporting';

interface WorkflowScenario {
  id: WorkflowKey;
  label: string;
  hubSubtitle: string;
  chartTitle: string;
  beforeLabel: string;
  afterLabel: string;
  curvePath: string;
  areaPath: string;
  summaryLeft: string;
  summaryRight: string;
  inputs: { label: string; tag: string; fill: number }[];
  pillars: string[];
  outcomes: {
    audience: string;
    roleTag: string;
    headline: string;
    detail: string;
  }[];
}

const scenarios: WorkflowScenario[] = [
  {
    id: 'approvals',
    label: 'Approvals',
    hubSubtitle: 'Guided intake & tracking',
    chartTitle: 'Time spent chasing updates',
    beforeLabel: 'Inbox & chat',
    afterLabel: 'Live workflow',
    curvePath: 'M 8 24 C 66 24, 92 78, 192 84',
    areaPath: 'M 8 24 C 66 24, 92 78, 192 84 L 192 24 Z',
    summaryLeft: 'Status visible at every step',
    summaryRight: 'One queue',
    inputs: [
      { label: 'Forms sent by email or chat', tag: 'Slow handoffs', fill: 84 },
      { label: 'Missing files chased by hand', tag: 'Blind spots', fill: 76 },
      { label: 'Approvals buried in threads', tag: 'No clear owner', fill: 68 },
    ],
    pillars: ['Guided intake', 'Clear owners', 'Status tracking'],
    outcomes: [
      {
        audience: 'Staff',
        roleTag: 'Daily submissions',
        headline: 'Submit work in one place',
        detail: 'Everyone sees the exact next step',
      },
      {
        audience: 'Managers',
        roleTag: 'Follow-ups',
        headline: 'Spot missing items right away',
        detail: 'Stop digging through chat and email',
      },
      {
        audience: 'Leadership',
        roleTag: 'Accountability',
        headline: 'See completion across the team',
        detail: 'Every approval leaves a clear record',
      },
    ],
  },
  {
    id: 'records',
    label: 'Shared Records',
    hubSubtitle: 'Live data & role permissions',
    chartTitle: 'Duplicate typing & file mismatches',
    beforeLabel: 'Separate sheets',
    afterLabel: 'Shared record',
    curvePath: 'M 8 24 C 58 24, 84 82, 192 88',
    areaPath: 'M 8 24 C 58 24, 84 82, 192 88 L 192 24 Z',
    summaryLeft: 'One current copy for all',
    summaryRight: 'Role access',
    inputs: [
      { label: 'Separate team spreadsheets', tag: 'Conflicting copies', fill: 88 },
      { label: 'Re-typing the same details', tag: 'Manual errors', fill: 72 },
      { label: 'Updates shared too late', tag: 'Stale figures', fill: 79 },
    ],
    pillars: ['Live records', 'Role permissions', 'Connected checks'],
    outcomes: [
      {
        audience: 'Staff',
        roleTag: 'Data entry',
        headline: 'Enter details once, never twice',
        detail: 'Routine checks run inside the workflow',
      },
      {
        audience: 'Managers',
        roleTag: 'Access control',
        headline: 'Control who views or edits data',
        detail: 'Permissions fit each team role',
      },
      {
        audience: 'Leadership',
        roleTag: 'Confidence',
        headline: 'Trust the numbers you see',
        detail: 'Everyone works from the same truth',
      },
    ],
  },
  {
    id: 'reporting',
    label: 'Reporting',
    hubSubtitle: 'Daily logs & live summaries',
    chartTitle: 'Wait time for operational figures',
    beforeLabel: 'Paper & folders',
    afterLabel: 'Daily view',
    curvePath: 'M 8 24 C 74 26, 102 76, 192 82',
    areaPath: 'M 8 24 C 74 26, 102 76, 192 82 L 192 24 Z',
    summaryLeft: 'Ready on laptop or phone',
    summaryRight: 'Live totals',
    inputs: [
      { label: 'Paper logs and notebooks', tag: 'Hard to review', fill: 86 },
      { label: 'Manual end-of-day totals', tag: 'Delayed view', fill: 80 },
      { label: 'Records across folders', tag: 'Scattered history', fill: 70 },
    ],
    pillars: ['Daily entries', 'Mobile approval', 'Traceable history'],
    outcomes: [
      {
        audience: 'Staff',
        roleTag: 'Daily close',
        headline: 'Log daily figures in minutes',
        detail: 'Simple forms replace paper sheets',
      },
      {
        audience: 'Managers',
        roleTag: 'Verification',
        headline: 'Reconcile entries cleanly',
        detail: 'Catch missing numbers before close',
      },
      {
        audience: 'Leadership',
        roleTag: 'Oversight',
        headline: 'Review and approve anywhere',
        detail: 'Clear daily totals on phone or desktop',
      },
    ],
  },
];

const outcomeIcons = [Users, ClipboardCheck, BarChart3];
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function WorkflowCanvas() {
  const [activeId, setActiveId] = useState<WorkflowKey>('approvals');
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-[290px_54px_1fr_76px_315px] gap-4 lg:gap-0 items-center">
        {/* LEFT NODE: Current manual workflow inputs */}
        <div className="rounded-[22px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card p-5 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#141513]/[0.1]">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#141513]">
              <FileWarning
                className="size-3.5 text-[#B54422]"
                aria-hidden="true"
              />
              Current process
            </span>
            <span className="text-[11px] font-medium text-[#5A5850]">
              Try switching
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={active.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="space-y-3.5"
            >
              {active.inputs.map((item) => (
                <li key={item.label} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#141513]">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-medium text-[#B54422] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EAE8E1] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0.35 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      style={{
                        width: `${item.fill}%`,
                        transformOrigin: 'left',
                      }}
                      className="h-full rounded-full bg-[#B54422]/80"
                    />
                  </div>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="pt-3 border-t border-[#141513]/[0.1] space-y-2">
            <span className="text-[11px] font-medium text-[#5A5850] block">
              Workflow
            </span>
            <div
              role="tablist"
              aria-label="Choose a manual workflow to inspect"
              className="grid grid-cols-3 gap-1 rounded-xl bg-[#F0EFE9] p-1"
            >
              {scenarios.map((item) => {
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      'relative px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-colors text-center leading-tight',
                      selected
                        ? 'text-[#141513]'
                        : 'text-[#4A4943] hover:text-[#141513]',
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="workflow-tab-pill"
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#FFFFFF] shadow-[0_1px_2px_rgba(20,21,19,0.1)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONNECTOR 1: Left -> Center */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-full h-12"
        >
          <svg
            viewBox="0 0 54 40"
            className="w-full h-10 overflow-visible"
            fill="none"
          >
            <circle cx="2" cy="20" r="2.5" fill="rgba(20, 21, 19, 0.25)" />
            <path
              d="M 4 20 L 46 20"
              stroke="rgba(20, 21, 19, 0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 4 20 L 46 20"
              pathLength={100}
              stroke="rgb(var(--brand))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="24 96"
              className="animate-workflow-flow"
            />
            <path
              d="M 43 15.5 L 49 20 L 43 24.5"
              stroke="rgb(var(--brand))"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Mobile arrow down 1 */}
        <div
          aria-hidden="true"
          className="flex lg:hidden justify-center text-brand/70"
        >
          <ArrowDown className="size-4" />
        </div>

        {/* CENTER NODE: Internal Web Application Hub with subtle animated cobalt border beam */}
        <div className="rounded-[23px] p-[1.5px] cobalt-beam-frame">
          <div className="rounded-[21.5px] bg-[#FFFFFF] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size="sm" />
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm text-[#141513] leading-tight">
                  Internal Web App
                </p>
                <p className="text-xs text-[#5A5850]">
                  {active.hubSubtitle}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-brand-tint text-brand shrink-0">
              Web app
            </span>
          </div>

          {/* Qualitative Before vs. After Friction Curve (zero invented dollar metrics) */}
          <div className="rounded-xl bg-[#F8F7F4] border border-[#141513]/[0.09] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#141513]">
                {active.chartTitle}
              </span>
              <span className="text-[11px] text-[#5A5850]">
                Before vs. after
              </span>
            </div>

            <div className="relative h-28">
              <svg
                viewBox="0 0 200 100"
                className="size-full overflow-visible"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="cobaltCurveFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="rgb(var(--brand))"
                      stopOpacity="0.16"
                    />
                    <stop
                      offset="100%"
                      stopColor="rgb(var(--brand))"
                      stopOpacity="0.02"
                    />
                  </linearGradient>
                </defs>

                {/* Horizontal baseline representing manual process */}
                <line
                  x1="8"
                  y1="24"
                  x2="192"
                  y2="24"
                  stroke="#B54422"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Soft shaded gap showing reduced friction */}
                <motion.path
                  key={`area-${active.id}`}
                  d={active.areaPath}
                  fill="url(#cobaltCurveFill)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                />

                {/* Smooth Archival Cobalt drop curve */}
                <motion.path
                  key={`line-${active.id}`}
                  d={active.curvePath}
                  fill="none"
                  stroke="rgb(var(--brand))"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                />
              </svg>

              <span className="absolute top-0.5 right-1 text-[11px] font-medium text-[#B54422] bg-[#F8F7F4]/90 px-1 rounded">
                {active.beforeLabel}
              </span>
              <span className="absolute bottom-1 right-1 text-[11px] font-semibold text-brand bg-[#F8F7F4]/90 px-1 rounded">
                {active.afterLabel}
              </span>
            </div>

            <div className="pt-2.5 border-t border-[#141513]/[0.1] flex items-center justify-between gap-2 text-xs">
              <span className="text-[#4A4943]">{active.summaryLeft}</span>
              <span className="font-semibold text-brand">
                {active.summaryRight}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {active.pillars.map((pillar) => (
              <span
                key={pillar}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F2F1EC] text-[#141513]"
              >
                {pillar}
              </span>
            ))}
          </div>
          </div>
        </div>

        {/* CONNECTOR 2: Center -> 3 Right Outcomes (Animated Curved Bezier Arrows) */}
        <div
          aria-hidden="true"
          className="hidden lg:block w-full h-[310px]"
        >
          <svg
            viewBox="0 0 76 310"
            className="size-full overflow-visible"
            fill="none"
          >
            {/* Subtle source anchors on center hub edge */}
            <circle cx="2" cy="132" r="2.25" fill="rgb(var(--brand))" fillOpacity="0.45" />
            <circle cx="2" cy="155" r="2.25" fill="rgb(var(--brand))" fillOpacity="0.45" />
            <circle cx="2" cy="178" r="2.25" fill="rgb(var(--brand))" fillOpacity="0.45" />

            {/* Base hairline curved tracks */}
            <path
              d="M 4 132 C 36 132, 34 48, 69 48"
              stroke="rgba(20, 21, 19, 0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 4 155 L 69 155"
              stroke="rgba(20, 21, 19, 0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 4 178 C 36 178, 34 262, 69 262"
              stroke="rgba(20, 21, 19, 0.16)"
              strokeWidth="1.5"
            />

            {/* Animated traveling cobalt signal pulses */}
            <path
              d="M 4 132 C 36 132, 34 48, 69 48"
              pathLength={100}
              stroke="rgb(var(--brand))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="22 98"
              className="animate-workflow-flow"
            />
            <path
              d="M 4 155 L 69 155"
              pathLength={100}
              stroke="rgb(var(--brand))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="22 98"
              className="animate-workflow-flow-delay-1"
            />
            <path
              d="M 4 178 C 36 178, 34 262, 69 262"
              pathLength={100}
              stroke="rgb(var(--brand))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="22 98"
              className="animate-workflow-flow-delay-2"
            />

            {/* Crisp arrowheads */}
            <path
              d="M 65 43.5 L 71 48 L 65 52.5"
              stroke="rgb(var(--brand))"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 65 150.5 L 71 155 L 65 159.5"
              stroke="rgb(var(--brand))"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 65 257.5 L 71 262 L 65 266.5"
              stroke="rgb(var(--brand))"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Mobile arrow down 2 */}
        <div
          aria-hidden="true"
          className="flex lg:hidden justify-center text-brand/70"
        >
          <ArrowDown className="size-4" />
        </div>

        {/* RIGHT NODES: 3 Structured Team Outcomes */}
        <div className="space-y-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={active.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="space-y-3"
            >
              {active.outcomes.map((outcome, index) => {
                const Icon = outcomeIcons[index];
                return (
                  <li
                    key={outcome.audience}
                    className="rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card px-4 py-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                        <Icon className="size-3.5" aria-hidden="true" />
                        {outcome.audience}
                      </span>
                      <span className="text-[11px] text-[#5A5850]">
                        {outcome.roleTag}
                      </span>
                    </div>
                    <p className="font-display font-semibold text-sm text-[#141513] leading-snug">
                      {outcome.headline}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#4A4943]">
                      <Check
                        className="size-3.5 text-brand shrink-0"
                        aria-hidden="true"
                      />
                      <span>{outcome.detail}</span>
                    </p>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
