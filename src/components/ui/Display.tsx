import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', className ?? 'bg-charcoal-100 text-charcoal-700 ring-charcoal-500/20')}>
      {children}
    </span>
  );
}

interface ScoreInputProps {
  value: number;
  onChange: (v: number) => void;
  inverse?: boolean;
  label?: string;
}

/** Segmented 1–5 rating control, optimised for quick input during live workshops. */
export function ScoreInput({ value, onChange, inverse, label }: ScoreInputProps) {
  const tone = (n: number) => {
    const good = inverse ? 6 - n : n;
    if (good >= 4) return 'bg-emerald-500 text-white';
    if (good === 3) return 'bg-amber-400 text-charcoal-900';
    return 'bg-red-500 text-white';
  };
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex overflow-hidden rounded-lg ring-1 ring-charcoal-200">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          onClick={() => onChange(n)}
          className={cn(
            'h-7 w-7 border-r border-charcoal-200 text-sm font-semibold transition last:border-r-0',
            value === n ? tone(n) : 'bg-surface text-charcoal-500 hover:bg-charcoal-50',
          )}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export function ProgressRing({ value, size = 64, label }: { value: number | null; size?: number; label?: string }) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = value ?? 0;
  const color = value === null ? '#aeb2b9' : pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444';
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" className="stroke-charcoal-100" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-sm font-bold text-charcoal-900">{value === null ? '—' : `${value}%`}</span>
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}

export function StatTile({ label, value, icon, sub }: { label: string; value: ReactNode; icon: ReactNode; sub?: string }) {
  return (
    <div className="rounded-xl border border-charcoal-200/70 bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-charcoal-500">{label}</span>
        <span className="text-brand-600">{icon}</span>
      </div>
      <div className="mt-2 text-3xl font-bold tracking-tight text-charcoal-900">{value}</div>
      {sub && <div className="mt-1 text-xs text-charcoal-500">{sub}</div>}
    </div>
  );
}
