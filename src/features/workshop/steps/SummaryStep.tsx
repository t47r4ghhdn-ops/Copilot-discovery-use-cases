import { Clock, Download, FileJson, Lightbulb, Printer, ShieldCheck, Target, Trophy } from 'lucide-react';
import type { WorkshopStatus } from '../../../types';
import { Badge, Button, Card, Field, ProgressRing, Select, StatTile, TextArea } from '../../../components/ui';
import { READINESS_CHECKS } from '../../../data/readinessChecks';
import { departmentName } from '../../../lib/factory';
import { estimatedHoursSaved, priorityScore, quadrant, QUADRANT_STYLES, rankedUseCases, readinessScore } from '../../../lib/scoring';
import { formatDate } from '../../../lib/utils';
import { exportWorkshopToExcel } from '../../../services/export';
import { exportWorkshopToJson } from '../../../services/export/jsonExport';
import { Logo } from '../../../components/layout/Logo';
import { PriorityMatrix } from '../PriorityMatrix';
import type { StepProps } from './types';

const STATUSES: WorkshopStatus[] = ['draft', 'in-progress', 'completed'];

export function SummaryStep({ workshop, update }: StepProps) {
  const c = workshop.customer;
  const ranked = rankedUseCases(workshop);
  const quickWins = ranked.filter((u) => quadrant(u.scores) === 'Quick Win');
  const categories = [...new Set(READINESS_CHECKS.map((r) => r.category))];
  const gaps = READINESS_CHECKS.filter((r) => ['no', 'partial'].includes(workshop.readiness[r.id]?.answer ?? ''));

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-charcoal-200/70 bg-surface p-4 shadow-card">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-charcoal-600">Workshop status</span>
          <Select
            className="w-40"
            options={STATUSES}
            placeholder="—"
            value={workshop.status}
            onChange={(e) => update((w) => ({ ...w, status: (e.target.value || w.status) as WorkshopStatus }))}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" icon={<Printer className="h-4 w-4" />} onClick={() => window.print()}>
            Print / PDF
          </Button>
          <Button variant="secondary" icon={<FileJson className="h-4 w-4" />} onClick={() => exportWorkshopToJson(workshop)}>
            Export JSON
          </Button>
          <Button icon={<Download className="h-4 w-4" />} onClick={() => void exportWorkshopToExcel(workshop)}>
            Export to Excel
          </Button>
        </div>
      </div>

      {/* Report header (visible in print) */}
      <div className="overflow-hidden rounded-xl bg-gradient-to-r from-[#24212b] to-[#3a3542] text-white shadow-card print:rounded-none">
        <div className="flex flex-wrap items-center justify-between gap-6 p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-500">Copilot Use Case Discovery Report</p>
            <h2 className="mt-1 text-3xl font-bold">{c.companyName || 'Untitled customer'}</h2>
            <p className="mt-1 text-sm text-white/70">
              {[c.industry, c.country, formatDate(c.workshopDate), c.consultant && `Facilitated by ${c.consultant}`].filter(Boolean).join(' · ')}
            </p>
          </div>
          <Logo />
        </div>
        <div className="h-1.5 bg-[#f2c518]" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Use cases" value={ranked.length} icon={<Lightbulb className="h-5 w-5" />} sub={`${workshop.businessAreas.filter((a) => a.selected).length} business areas in scope`} />
        <StatTile label="Quick wins" value={quickWins.length} icon={<Trophy className="h-5 w-5" />} sub="Recommended for pilot" />
        <StatTile label="Readiness" value={readinessScore(workshop) === null ? '—' : `${readinessScore(workshop)}%`} icon={<ShieldCheck className="h-5 w-5" />} sub={`${gaps.length} gaps identified`} />
        <StatTile label="Est. hours saved / week" value={estimatedHoursSaved(workshop).toLocaleString()} icon={<Clock className="h-5 w-5" />} sub="Assumes 20% saving on manual work" />
      </div>

      {c.objectives && (
        <Card title="Business objectives" icon={<Target className="h-5 w-5" />}>
          <p className="whitespace-pre-wrap text-sm text-charcoal-700">{c.objectives}</p>
        </Card>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Card title="Prioritised use cases" bodyClassName="p-0">
          {ranked.length === 0 ? (
            <p className="p-6 text-center text-sm text-charcoal-500">No use cases evaluated yet.</p>
          ) : (
            <ol className="divide-y divide-charcoal-100">
              {ranked.map((u, i) => {
                const q = quadrant(u.scores);
                return (
                  <li key={u.id} className="flex items-start gap-4 px-6 py-4">
                    <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${QUADRANT_STYLES[q].dot}`}>{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{u.title || 'Untitled'}</p>
                      <p className="text-sm text-charcoal-500">{u.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge className={QUADRANT_STYLES[q].badge}>{q}</Badge>
                        <Badge className="bg-brand-50 text-brand-700 ring-brand-600/20">{u.product}</Badge>
                        <Badge>{departmentName(u.department)}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{priorityScore(u.scores)}</div>
                      <div className="text-[11px] uppercase tracking-wide text-charcoal-400">Priority</div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </Card>

        <div className="space-y-6">
          <Card title="Prioritisation matrix">
            <PriorityMatrix items={ranked} />
          </Card>
          <Card title="Readiness by area">
            <div className="grid grid-cols-2 gap-4">
              {categories.map((cat) => (
                <div key={cat} className="flex items-center gap-3">
                  <ProgressRing value={readinessScore(workshop, cat)} size={52} />
                  <span className="text-sm font-medium">{cat}</span>
                </div>
              ))}
            </div>
            {gaps.length > 0 && (
              <div className="mt-5 border-t border-charcoal-100 pt-4">
                <p className="field-label">Gaps to address</p>
                <ul className="space-y-1.5 text-sm">
                  {gaps.map((g) => (
                    <li key={g.id} className="flex gap-2">
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${workshop.readiness[g.id]?.answer === 'no' ? 'bg-red-500' : 'bg-amber-400'}`} />
                      {g.question}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      </div>

      <Card title="Recommended next steps" className="print-break">
        <Field label="Agreed actions & next steps">
          <TextArea
            rows={5}
            value={workshop.nextSteps}
            onChange={(e) => update((w) => ({ ...w, nextSteps: e.target.value }))}
            placeholder="Agreed actions, owners and target dates"
          />
        </Field>
      </Card>
    </div>
  );
}
