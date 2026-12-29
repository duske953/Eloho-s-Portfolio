'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Bell,
  FileCheck2,
  MapPin,
  ShieldCheck,
  FileDown,
  TrendingUp,
  RotateCcw,
} from 'lucide-react';
import { cn } from '~/lib/utils';

interface SystemUiPreviewProps {
  slug: string;
  autoDemo?: boolean;
  minHeightClass?: string;
}

export default function SystemUiPreview({
  slug,
  autoDemo = false,
  minHeightClass,
}: SystemUiPreviewProps) {
  switch (slug) {
    case 'hr-onboarding':
      return (
        <OnboardingPreview
          autoDemo={autoDemo}
          minHeightClass={minHeightClass}
        />
      );
    case 'fleet-operations':
      return <FleetPreview />;
    case 'verification-portal':
      return <VerificationPreview />;
    case 'operations-dashboard':
      return <OperationsSummaryPreview />;
    default:
      return null;
  }
}

function SheetFrame({
  title,
  label,
  className,
  children,
}: {
  title: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-[18px] bg-[#FFFFFF] border border-[#141513]/[0.12] workflow-card overflow-hidden flex flex-col',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#141513]/[0.1] bg-[#F5F4F0]">
        <span className="text-xs font-semibold text-[#141513] truncate">
          {title}
        </span>
        <span className="text-[11px] font-medium text-[#5A5850] shrink-0">
          {label}
        </span>
      </div>
      <div className="p-4 sm:p-5 flex-1 flex flex-col">{children}</div>
    </div>
  );
}

/* 1. HR Onboarding Interactive Tracker */
type HrStaffItem = {
  id: string;
  name: string;
  location: string;
  docs: number;
  total: number;
  status: 'complete' | 'in_progress' | 'stuck';
  missing?: string;
};

const initialHrStaff: HrStaffItem[] = [
  {
    id: 'EMP-104',
    name: 'A. Okafor',
    location: 'Lagos',
    docs: 4,
    total: 4,
    status: 'complete',
  },
  {
    id: 'EMP-105',
    name: 'M. Ibrahim',
    location: 'Abuja',
    docs: 3,
    total: 4,
    status: 'in_progress',
    missing: 'Bank form',
  },
  {
    id: 'EMP-106',
    name: 'T. Adeyemi',
    location: 'Port Harcourt',
    docs: 1,
    total: 4,
    status: 'stuck',
    missing: 'ID + Guarantor',
  },
  {
    id: 'EMP-107',
    name: 'C. Nwosu',
    location: 'Enugu',
    docs: 4,
    total: 4,
    status: 'complete',
  },
];

function OnboardingPreview({
  autoDemo = false,
  minHeightClass,
}: {
  autoDemo?: boolean;
  minHeightClass?: string;
}) {
  const pillId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [staff, setStaff] = useState<HrStaffItem[]>(initialHrStaff);
  const [filter, setFilter] = useState<'all' | 'complete' | 'pending'>('all');
  const [reminded, setReminded] = useState<Record<string, boolean>>({});
  const [justCompleted, setJustCompleted] = useState<Record<string, boolean>>(
    {},
  );
  const [activityNote, setActivityNote] = useState<string | null>(null);
  const [demoCancelled, setDemoCancelled] = useState(false);
  const [demoFinished, setDemoFinished] = useState(false);
  const completionTimersRef = useRef<number[]>([]);

  const clearCompletionTimers = () => {
    completionTimersRef.current.forEach((id) => window.clearTimeout(id));
    completionTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearCompletionTimers();
  }, []);

  const triggerRemind = (personId: string, personName: string) => {
    setReminded((prev) => ({ ...prev, [personId]: true }));
    setActivityNote(`Reminder sent to ${personName}`);

    const t = window.setTimeout(() => {
      setStaff((prev) =>
        prev.map((item) =>
          item.id === personId
            ? {
                ...item,
                docs: item.total,
                status: 'complete',
                missing: undefined,
              }
            : item,
        ),
      );
      setJustCompleted((prev) => ({ ...prev, [personId]: true }));
      setActivityNote(`${personName} submitted missing files`);
    }, 700);

    completionTimersRef.current.push(t);
  };

  const handleReset = () => {
    clearCompletionTimers();
    setDemoCancelled(true);
    setStaff(initialHrStaff);
    setReminded({});
    setJustCompleted({});
    setFilter('all');
    setActivityNote(null);
  };

  // Optional one-time guided demo in Hero: Pending -> Remind T. Adeyemi -> Files uploaded -> All
  useEffect(() => {
    if (!autoDemo || prefersReducedMotion || demoCancelled || demoFinished) return;

    const t1 = window.setTimeout(() => {
      setFilter('pending');
      setActivityNote('Filtered to pending staff');
    }, 600);

    const t2 = window.setTimeout(() => {
      triggerRemind('EMP-106', 'T. Adeyemi');
    }, 1250);

    const t3 = window.setTimeout(() => {
      setFilter('all');
      setJustCompleted({});
      setDemoFinished(true);
    }, 2850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [autoDemo, prefersReducedMotion, demoCancelled, demoFinished]);

  const visible = staff.filter((person) => {
    if (filter === 'all') return true;
    if (filter === 'complete') return person.status === 'complete';
    return person.status !== 'complete' || Boolean(justCompleted[person.id]);
  });

  const allComplete = staff.every((person) => person.status === 'complete');
  const hasAnyProgress = staff.some(
    (person, i) => person.docs !== initialHrStaff[i].docs,
  );

  return (
    <SheetFrame
      title="HR Onboarding · Staff Progress"
      label="Sample data"
      className={minHeightClass}
    >
      <div
        className="flex-1 flex flex-col gap-4"
        onMouseEnter={() => {
          if (autoDemo && !demoCancelled) setDemoCancelled(true);
        }}
        onPointerDown={() => {
          if (autoDemo && !demoCancelled) setDemoCancelled(true);
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#4A4943]">
            Filter onboarding status across locations
          </p>
          <div className="flex items-center gap-1 rounded-full bg-[#F5F4F0] p-1">
            {(['all', 'complete', 'pending'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setDemoCancelled(true);
                  setJustCompleted({});
                  setFilter(tab);
                }}
                className={cn(
                  'relative px-2.5 py-1 rounded-full text-xs font-medium capitalize transition-colors',
                  filter === tab
                    ? 'text-[#FCFBFA]'
                    : 'text-[#4A4943] hover:text-[#141513]',
                )}
              >
                {filter === tab && (
                  <motion.span
                    layoutId={`onboarding-filter-${pillId}`}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#141513]/[0.1] border-t border-b border-[#141513]/[0.12] flex-1">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center space-y-2"
              >
                <p className="text-sm font-medium text-[#141513]">
                  All onboarding files submitted
                </p>
                <p className="text-xs text-[#5A5850]">
                  Zero pending documents across locations.
                </p>
              </motion.div>
            ) : (
              visible.map((person) => {
                const pct = Math.round((person.docs / person.total) * 100);
                const isReminded = Boolean(reminded[person.id]);
                const isHighlighted = Boolean(justCompleted[person.id]);

                return (
                  <motion.div
                    key={person.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      backgroundColor: isHighlighted
                        ? 'rgba(230, 238, 248, 0.55)'
                        : 'rgba(255, 255, 255, 0)',
                    }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="py-3 px-1 -mx-1 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs text-[#5A5850] tabular-data shrink-0">
                        {person.id}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#141513] truncate">
                          {person.name}
                        </p>
                        <p className="text-xs text-[#5A5850]">
                          {person.location}
                          {person.missing
                            ? ` · Missing: ${person.missing}`
                            : ' · All files submitted'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-24 space-y-1">
                        <div className="flex justify-between font-mono text-[11px] text-[#4A4943] tabular-data">
                          <span>
                            {person.docs}/{person.total}
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#E5E0D5] overflow-hidden">
                          <div
                            className={cn(
                              'h-full rounded-full transition-all duration-500 ease-out',
                              person.status === 'complete'
                                ? 'bg-brand'
                                : person.status === 'in_progress'
                                  ? 'bg-brand-mid'
                                  : 'bg-[#B54422]',
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {person.status === 'complete' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-brand w-[90px] justify-end">
                          <Check className="size-3.5" aria-hidden="true" />
                          Done
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={isReminded}
                          onClick={() => {
                            setDemoCancelled(true);
                            triggerRemind(person.id, person.name);
                          }}
                          className={cn(
                            'inline-flex items-center justify-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md border transition-colors w-[90px]',
                            isReminded
                              ? 'border-brand bg-brand text-[#F7F5F0]'
                              : 'border-[#141513]/20 text-[#141513] hover:bg-[#F5F4F0]',
                          )}
                        >
                          <Bell className="size-3" aria-hidden="true" />
                          {isReminded ? 'Sent' : 'Remind'}
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 text-xs text-[#5A5850]">
          <span className="truncate">
            {activityNote ?? 'Role view: HR Administrator'}
          </span>
          {allComplete || hasAnyProgress ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-medium text-brand hover:text-brand-deep transition-colors shrink-0"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              Reset
            </button>
          ) : (
            <span className="font-medium text-brand shrink-0">
              130+ staff supported
            </span>
          )}
        </div>
      </div>
    </SheetFrame>
  );
}

/* 2. Multi-Branch Fleet Interactive Console */
const fleetRecords = [
  {
    plate: 'LAG-482-KJ',
    model: 'Toyota HiAce 2021',
    branch: 'Lagos',
    compliance: 'Valid',
    payment: 'Paid · Paystack',
    paid: true,
  },
  {
    plate: 'PHC-190-RD',
    model: 'Ford Transit 2020',
    branch: 'Port Harcourt',
    compliance: 'Valid',
    payment: 'Paid · Paystack',
    paid: true,
  },
  {
    plate: 'ABJ-731-MX',
    model: 'Toyota Hilux 2022',
    branch: 'Abuja',
    compliance: 'Renewal Due',
    payment: 'Awaiting Payment',
    paid: false,
  },
  {
    plate: 'LAG-219-QP',
    model: 'Mercedes Sprinter',
    branch: 'Lagos',
    compliance: 'Valid',
    payment: 'Paid · Paystack',
    paid: true,
  },
];

function FleetPreview() {
  const pillId = useId();
  const [branch, setBranch] = useState<string>('All');
  const branches = ['All', 'Lagos', 'Port Harcourt', 'Abuja'];

  const filtered = fleetRecords.filter(
    (r) => branch === 'All' || r.branch === branch,
  );

  return (
    <SheetFrame title="Fleet Records · Intake & Payments" label="Sample data">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#141513]">
            <MapPin className="size-3.5 text-brand" aria-hidden="true" />
            <span>Filter by branch</span>
          </div>
          <div className="flex flex-wrap gap-1 rounded-full bg-[#F5F4F0] p-1">
            {branches.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={cn(
                  'relative px-2.5 py-1 rounded-full text-xs font-medium transition-colors',
                  branch === b
                    ? 'text-[#FCFBFA]'
                    : 'text-[#4A4943] hover:text-[#141513]',
                )}
              >
                {branch === b && (
                  <motion.span
                    layoutId={`fleet-branch-${pillId}`}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative z-10">{b}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#141513]/[0.1] border-t border-b border-[#141513]/[0.12]">
          {filtered.map((item) => (
            <div
              key={item.plate}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#141513] tabular-data">
                    {item.plate}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-brand-tint text-brand">
                    FRSC matched
                  </span>
                </div>
                <p className="text-xs text-[#5A5850]">
                  {item.model} · {item.branch} · Docs: {item.compliance}
                </p>
              </div>

              <span
                className={cn(
                  'text-xs font-medium px-2.5 py-1 rounded-md w-fit',
                  item.paid
                    ? 'bg-brand-tint text-brand'
                    : 'bg-[#F8EAE4] text-[#B54422]',
                )}
              >
                {item.payment}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-[#5A5850]">
          <span>Vehicle model & payment matched automatically</span>
          <span className="font-mono tabular-data">~30 vehicles / mo</span>
        </div>
      </div>
    </SheetFrame>
  );
}

/* 3. Verification Queue Preview */
const verificationItems = [
  {
    ref: 'VER-8821',
    type: 'employee' as const,
    subject: 'Employee Record #412',
    provider: 'Identity Verification',
    state: 'Verified',
    ok: true,
  },
  {
    ref: 'VER-8822',
    type: 'guarantor' as const,
    subject: 'Guarantor Record #209',
    provider: 'Guarantor Check',
    state: 'Verified',
    ok: true,
  },
  {
    ref: 'VER-8823',
    type: 'employee' as const,
    subject: 'Employee Record #413',
    provider: 'Identity Verification',
    state: 'Awaiting Reply',
    ok: false,
  },
  {
    ref: 'VER-8824',
    type: 'guarantor' as const,
    subject: 'Guarantor Record #210',
    provider: 'Guarantor Check',
    state: 'Verified',
    ok: true,
  },
];

function VerificationPreview() {
  const pillId = useId();
  const [tab, setTab] = useState<'all' | 'employee' | 'guarantor'>('all');
  const [selectedRef, setSelectedRef] = useState<string>('VER-8821');

  const rows = verificationItems.filter(
    (item) => tab === 'all' || item.type === tab,
  );

  return (
    <SheetFrame title="Verification Portal · Request Queue" label="Sample data">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#141513]">
            <ShieldCheck className="size-3.5 text-brand" aria-hidden="true" />
            <span>Filter record type</span>
          </div>
          <div className="flex gap-1 rounded-full bg-[#F5F4F0] p-1">
            {(['all', 'employee', 'guarantor'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  'relative px-2.5 py-1 rounded-full text-xs font-medium capitalize transition-colors',
                  tab === t
                    ? 'text-[#FCFBFA]'
                    : 'text-[#4A4943] hover:text-[#141513]',
                )}
              >
                {tab === t && (
                  <motion.span
                    layoutId={`verification-tab-${pillId}`}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative z-10">{t}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#141513]/[0.1] border-t border-b border-[#141513]/[0.12]">
          {rows.map((row) => (
            <div
              key={row.ref}
              className="py-2.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#5A5850] tabular-data">
                    {row.ref}
                  </span>
                  <span className="text-sm font-medium text-[#141513] truncate">
                    {row.subject}
                  </span>
                </div>
                <p className="text-xs text-[#5A5850]">{row.provider}</p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className={cn(
                    'text-xs font-medium',
                    row.ok ? 'text-brand' : 'text-[#B54422]',
                  )}
                >
                  {row.state}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedRef(row.ref)}
                  className={cn(
                    'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md border transition-colors',
                    selectedRef === row.ref
                      ? 'border-brand bg-brand text-[#F7F5F0]'
                      : 'border-[#141513]/20 text-[#141513] hover:bg-[#F5F4F0]',
                  )}
                >
                  <FileDown className="size-3" aria-hidden="true" />
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-[#F5F4F0] px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#141513]">
            <FileCheck2 className="size-4 text-brand shrink-0" aria-hidden="true" />
            <span>
              Structured PDF export selected for{' '}
              <span className="font-mono font-medium tabular-data">
                {selectedRef}
              </span>
            </span>
          </div>
          <span className="text-xs text-[#5A5850]">Admin access</span>
        </div>
      </div>
    </SheetFrame>
  );
}

/* 4. Management Reporting Preview */
const monthlyBars = [
  { month: 'Aug', rev: 72, net: 58 },
  { month: 'Sep', rev: 84, net: 67 },
  { month: 'Oct', rev: 78, net: 63 },
  { month: 'Nov', rev: 92, net: 74 },
  { month: 'Dec', rev: 100, net: 81 },
];

function OperationsSummaryPreview() {
  const [approved, setApproved] = useState(false);

  return (
    <SheetFrame
      title="Operations Summary · Daily Reporting"
      label="Illustrative view"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#F8F7F4] border border-[#141513]/[0.1] p-3.5">
            <p className="text-xs font-medium text-[#5A5850]">
              Tracked Revenue
            </p>
            <p className="font-display font-semibold text-2xl text-[#141513] mt-1 tabular-data">
              NGN 51M+
            </p>
            <p className="text-xs text-[#5A5850] mt-0.5">
              Surfaced in dashboard
            </p>
          </div>
          <div className="rounded-lg bg-brand-tint border border-brand/[0.16] p-3.5">
            <p className="text-xs font-medium text-brand">
              Net Proceeds View
            </p>
            <p className="font-display font-semibold text-2xl text-brand mt-1 tabular-data">
              NGN 41M+
            </p>
            <p className="text-xs text-brand-tint-muted mt-0.5">
              Traceable daily entries
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-[#F8F7F4] border border-[#141513]/[0.1] p-3.5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#141513] font-medium flex items-center gap-1.5">
              <TrendingUp className="size-3.5 text-brand" aria-hidden="true" />
              Monthly revenue vs. net proceeds
            </span>
            <span className="text-[#5A5850]">Illustrative</span>
          </div>
          <div className="grid grid-cols-5 gap-3 items-end h-24 pt-2">
            {monthlyBars.map((bar) => (
              <div
                key={bar.month}
                className="flex flex-col items-center gap-1.5 h-full justify-end"
              >
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div
                    className="w-3 rounded-t bg-[#C8C2B4]"
                    style={{ height: `${bar.rev}%` }}
                  />
                  <div
                    className="w-3 rounded-t bg-brand"
                    style={{ height: `${bar.net}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-[#5A5850]">
                  {bar.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-xs text-[#4A4943]">
            Daily shift log reconciled
          </span>
          <button
            type="button"
            onClick={() => setApproved((v) => !v)}
            className={cn(
              'text-xs font-medium px-3.5 py-1.5 rounded-md transition-colors shrink-0',
              approved
                ? 'bg-brand-tint text-brand border border-brand/30'
                : 'bg-brand text-[#F7F5F0] hover:bg-brand-deep',
            )}
          >
            {approved ? 'Report Approved' : 'Approve Daily Report'}
          </button>
        </div>
      </div>
    </SheetFrame>
  );
}
