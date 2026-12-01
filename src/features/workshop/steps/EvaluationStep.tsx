import { Gauge, Grid2x2, Info } from 'lucide-react';
import type { UseCaseScores } from '../../../types';
import { Badge, Card, ScoreInput } from '../../../components/ui';
import { departmentName } from '../../../lib/factory';
import { priorityLabel, priorityScore, quadrant, QUADRANT_STYLES, rankedUseCases, SCORE_CRITERIA } from '../../../lib/scoring';
import { PriorityMatrix } from '../PriorityMatrix';
import type { StepProps } from './types';

export function EvaluationStep({ workshop, update }: StepProps) {
  // Keep the editing order stable; rank is shown separately.
  const items = workshop.useCases.filter((u) => u.selected);
  const ranked = rankedUseCases(workshop);
  const rankOf = (id: string) => ranked.findIndex((u) => u.id === id) + 1;

  const setScore = (id: string, key: keyof UseCaseScores, value: number) =>
    update((w) => ({ ...w, useCases: w.useCases.map((u) => (u.id === id ? { ...u, scores: { ...u.scores, [key]: value } } : u)) }));

  if (!items.length) {
    return (
      <Card title="Evaluate use cases">
        <p className="text-center text-sm text-charcoal-500">No use cases selected yet. Add use cases in the previous step to evaluate them.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Score each use case from 1 to 5 together with the customer. For <strong>effort</strong> and <strong>risk</strong>, a lower score is
          better. Priority (0–100) weights value at 55% and feasibility at 45%.
        </p>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <Card title="Scoring" icon={<Gauge className="h-5 w-5" />} className="min-w-0" bodyClassName="p-0">
          <ul className="divide-y divide-charcoal-100">
            {items.map((u) => {
              const p = priorityScore(u.scores);
              const q = quadrant(u.scores);
              return (
                <li key={u.id} className="flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center">
                  <div className="flex min-w-0 items-start gap-3 md:w-56 md:shrink-0">
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${QUADRANT_STYLES[q].dot}`}>{rankOf(u.id)}</span>
                    <div className="min-w-0">
                      <p className="font-medium leading-snug">{u.title || 'Untitled'}</p>
                      <p className="text-xs text-charcoal-500">{departmentName(u.department)}</p>
                    </div>
                  </div>
                  <div className="grid min-w-0 flex-1 grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {SCORE_CRITERIA.map((c) => (
                      <div key={c.key} title={c.hint}>
                        <p className="mb-1 text-[11px] font-semibold uppercase leading-tight tracking-wide text-charcoal-500">
                          {c.label}
                          {c.inverse && <span className="ml-1 normal-case text-charcoal-400">(lower = better)</span>}
                        </p>
                        <ScoreInput label={c.label} value={u.scores[c.key]} inverse={c.inverse} onChange={(v) => setScore(u.id, c.key, v)} />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 md:w-28 md:shrink-0 md:flex-col md:gap-0 md:text-center">
                    <div className="text-2xl font-bold">{p}</div>
                    <Badge className={QUADRANT_STYLES[q].badge}>{q}</Badge>
                    <div className="text-[11px] text-charcoal-400 md:mt-0.5">{priorityLabel(p)} priority</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title="Prioritisation matrix" icon={<Grid2x2 className="h-5 w-5" />} className="self-start">
          <PriorityMatrix items={ranked} />
          <ul className="mt-5 space-y-2 text-xs">
            {Object.entries(QUADRANT_STYLES).map(([k, s]) => (
              <li key={k} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
                <span className="font-semibold">{k}</span>
                <span className="text-charcoal-500">— {s.description}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
