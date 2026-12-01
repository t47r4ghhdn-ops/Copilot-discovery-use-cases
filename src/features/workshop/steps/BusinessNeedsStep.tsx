import { Check, MessageSquareQuote } from 'lucide-react';
import type { BusinessArea } from '../../../types';
import { Card, Field, TextArea, TextInput } from '../../../components/ui';
import { DEPARTMENTS } from '../../../data/reference';
import { cn } from '../../../lib/utils';
import type { StepProps } from './types';

export function BusinessNeedsStep({ workshop, update }: StepProps) {
  const setArea = (id: string, patch: Partial<BusinessArea>) =>
    update((w) => ({ ...w, businessAreas: w.businessAreas.map((a) => (a.id === id ? { ...a, ...patch } : a)) }));
  const selected = workshop.businessAreas.filter((a) => a.selected);

  return (
    <div className="space-y-6">
      <Card title="Business areas in scope" description="Select the departments that participate in this workshop.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {workshop.businessAreas.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setArea(a.id, { selected: !a.selected })}
              className={cn(
                'flex items-center justify-between gap-2 rounded-lg border px-3 py-3 text-left text-sm font-medium transition',
                a.selected ? 'border-brand-500 bg-brand-50 text-brand-800 ring-1 ring-brand-500' : 'border-charcoal-200 bg-surface hover:border-charcoal-300',
              )}
            >
              {a.name}
              <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full', a.selected ? 'bg-brand-500 text-ink' : 'border border-charcoal-300')}>
                {a.selected && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {selected.length === 0 && (
        <p className="rounded-lg border border-dashed border-charcoal-300 bg-surface p-6 text-center text-sm text-charcoal-500">
          Select one or more business areas above to capture pain points and processes.
        </p>
      )}

      {selected.map((a) => {
        const prompts = DEPARTMENTS.find((d) => d.id === a.id)?.prompts ?? [];
        return (
          <Card key={a.id} title={a.name} description="Capture current challenges and the processes where time is spent.">
            {prompts.length > 0 && (
              <div className="mb-5 flex flex-wrap gap-2">
                {prompts.map((p) => (
                  <span key={p} className="inline-flex items-center gap-1.5 rounded-full bg-charcoal-100 px-3 py-1 text-xs text-charcoal-600">
                    <MessageSquareQuote className="h-3.5 w-3.5 text-brand-600" /> {p}
                  </span>
                ))}
              </div>
            )}
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Pain points & challenges">
                <TextArea rows={4} value={a.painPoints} onChange={(e) => setArea(a.id, { painPoints: e.target.value })} placeholder="What slows the team down? What is repetitive or error-prone?" />
              </Field>
              <Field label="Key processes & tasks">
                <TextArea rows={4} value={a.keyProcesses} onChange={(e) => setArea(a.id, { keyProcesses: e.target.value })} placeholder="Reporting, document drafting, email handling, searching for information…" />
              </Field>
              <Field label="Current tools & systems">
                <TextInput value={a.currentTools} onChange={(e) => setArea(a.id, { currentTools: e.target.value })} placeholder="Outlook, SAP, Dynamics 365, ServiceNow…" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Hrs/week per user" hint="Manual, repetitive work">
                  <TextInput type="number" min={0} value={a.hoursPerWeek || ''} onChange={(e) => setArea(a.id, { hoursPerWeek: Math.max(0, Number(e.target.value)) })} />
                </Field>
                <Field label="Users affected">
                  <TextInput type="number" min={0} value={a.usersAffected || ''} onChange={(e) => setArea(a.id, { usersAffected: Math.max(0, Number(e.target.value)) })} />
                </Field>
              </div>
              <Field label="Additional notes" className="md:col-span-2">
                <TextArea rows={2} value={a.notes} onChange={(e) => setArea(a.id, { notes: e.target.value })} />
              </Field>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
