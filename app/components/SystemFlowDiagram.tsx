import { ArrowRight } from 'lucide-react';

interface SystemFlowDiagramProps {
  beforeNodes: string[];
  systemNodes: string[];
  afterNodes: string[];
  compact?: boolean;
}

export default function SystemFlowDiagram({
  beforeNodes,
  systemNodes,
  afterNodes,
  compact = false,
}: SystemFlowDiagramProps) {
  return (
    <div
      className={`rounded-xl bg-[#09090b] border border-white/[0.07] ${
        compact ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-center">
        {/* Before */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-amber-400/80" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Before
            </span>
          </div>
          <ul className="space-y-1.5">
            {beforeNodes.map((node) => (
              <li
                key={node}
                className="font-mono text-xs text-zinc-400 bg-zinc-900/80 border border-white/[0.06] rounded-lg px-3 py-2"
              >
                {node}
              </li>
            ))}
          </ul>
        </div>

        {/* Arrow 1 */}
        <div className="hidden md:flex items-center justify-center text-zinc-600">
          <ArrowRight className="size-4" aria-hidden="true" />
        </div>

        {/* System */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-blue-500" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
              System
            </span>
          </div>
          <ul className="space-y-1.5">
            {systemNodes.map((node) => (
              <li
                key={node}
                className="font-mono text-xs text-blue-100 bg-blue-500/10 border border-blue-500/25 rounded-lg px-3 py-2"
              >
                {node}
              </li>
            ))}
          </ul>
        </div>

        {/* Arrow 2 */}
        <div className="hidden md:flex items-center justify-center text-zinc-600">
          <ArrowRight className="size-4" aria-hidden="true" />
        </div>

        {/* After */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              Outcome
            </span>
          </div>
          <ul className="space-y-1.5">
            {afterNodes.map((node) => (
              <li
                key={node}
                className="font-mono text-xs text-zinc-200 bg-emerald-500/[0.07] border border-emerald-500/20 rounded-lg px-3 py-2"
              >
                {node}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
