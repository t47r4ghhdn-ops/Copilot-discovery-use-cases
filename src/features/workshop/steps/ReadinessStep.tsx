import { ShieldCheck } from 'lucide-react';
import type { ReadinessAnswer, ReadinessEntry } from '../../../types';
import { Card, ProgressRing } from '../../../components/ui';
import { READINESS_CHECKS } from '../../../data/readinessChecks';
import { readinessScore } from '../../../lib/scoring';
import { cn } from '../../../lib/utils';
import type { StepProps } from './types';

const ANSWERS: { value: ReadinessAnswer; label: string; active: string }[] = [
  { value: 'yes', label: 'Yes', active: 'bg-emerald-500 text-white' },
  { value: 'partial', label: 'Partial', active: 'bg-amber-400 text-charcoal-900' },
  { value: 'no', label: 'No', active: 'bg-red-500 text-white' },
  { value: 'unknown', label: 'Unknown', active: 'bg-charcoal-500 text-white' },
];

export function ReadinessStep({ workshop, update }: StepProps) {
  const categories = [...new Set(READINESS_CHECKS.map((c) => c.category))];
  const setEntry = (id: string, patch: Partial<ReadinessEntry>) =>
    update((w) => ({
      ...w,
      readiness: { ...w.readiness, [id]: { ...(w.readiness[id] ?? { answer: 'unknown', notes: '' }), ...patch } },
    }));

  return (
    <div className="space-y-6">
      <Card title="Copilot readiness overview" description="Assess the foundations required for a successful Copilot rollout." icon={<ShieldCheck className="h-5 w-5" />}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex items-center gap-4">
            <ProgressRing value={readinessScore(workshop)} size={80} />
            <div>
              <p className="text-sm font-semibold">Overall</p>
              <p className="text-xs text-charcoal-500">Based on answered items</p>
            </div>
          </div>
          {categories.map((cat) => (
            <div key={cat} className="flex items-center gap-3">
              <ProgressRing value={readinessScore(workshop, cat)} size={56} />
              <p className="text-sm font-medium">{cat}</p>
            </div>
          ))}
        </div>
      </Card>

      {categories.map((cat) => (
        <Card key={cat} title={cat} bodyClassName="p-0">
          <ul className="divide-y divide-charcoal-100">
            {READINESS_CHECKS.filter((c) => c.category === cat).map((c) => {
              const entry = workshop.readiness[c.id];
              const answer = entry?.answer ?? 'unknown';
              return (
                <li key={c.id} className="grid gap-3 px-6 py-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,320px)] lg:items-center">
                  <div>
                    <p className="font-medium">{c.question}</p>
                    <p className="text-xs text-charcoal-500">{c.guidance}</p>
                  </div>
                  <div role="group" aria-label={c.question} className="inline-flex self-start overflow-hidden rounded-lg ring-1 ring-charcoal-200 lg:self-center">
                    {ANSWERS.map((a) => (
                      <button
                        key={a.value}
                        type="button"
                        aria-pressed={answer === a.value && !!entry}
                        onClick={() => setEntry(c.id, { answer: a.value })}
                        className={cn(
                          'border-r border-charcoal-200 px-3 py-1.5 text-xs font-semibold transition last:border-r-0',
                          answer === a.value && entry ? a.active : 'bg-surface text-charcoal-500 hover:bg-charcoal-50',
                        )}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                  <input className="field-input" placeholder="Notes" value={entry?.notes ?? ''} onChange={(e) => setEntry(c.id, { notes: e.target.value })} />
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
