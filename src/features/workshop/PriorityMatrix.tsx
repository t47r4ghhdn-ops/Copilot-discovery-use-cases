import type { UseCase } from '../../types';
import { feasibilityScore, quadrant, QUADRANT_STYLES, valueScore } from '../../lib/scoring';
import { cn } from '../../lib/utils';

/** Value vs feasibility 2×2 matrix. Points are labelled with their rank in `items`. */
export function PriorityMatrix({ items, className }: { items: UseCase[]; className?: string }) {
  const pos = (v: number) => ((v - 1) / 4) * 100;
  return (
    <div className={cn('flex gap-3', className)}>
      <div className="flex w-5 items-center justify-center">
        <span className="-rotate-90 whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-charcoal-500">Business value →</span>
      </div>
      <div className="flex-1">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-charcoal-200">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <Quad label="Strategic Bet" className="bg-sky-500/10" />
            <Quad label="Quick Win" className="bg-emerald-500/10" />
            <Quad label="Deprioritise" className="bg-charcoal-50" />
            <Quad label="Incremental" className="bg-amber-500/10" />
          </div>
          {items.map((u, i) => (
            <div
              key={u.id}
              title={u.title}
              className={cn(
                'absolute flex h-7 w-7 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full text-xs font-bold text-white shadow-md ring-2 ring-surface transition-all duration-300',
                QUADRANT_STYLES[quadrant(u.scores)].dot,
              )}
              style={{ left: `${4 + pos(feasibilityScore(u.scores)) * 0.92}%`, bottom: `${4 + pos(valueScore(u.scores)) * 0.92}%` }}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wide text-charcoal-500">Feasibility & readiness →</p>
      </div>
    </div>
  );
}

function Quad({ label, className }: { label: string; className: string }) {
  return (
    <div className={cn('border border-page p-2', className)}>
      <span className="text-[11px] font-semibold uppercase tracking-wide text-charcoal-400">{label}</span>
    </div>
  );
}
