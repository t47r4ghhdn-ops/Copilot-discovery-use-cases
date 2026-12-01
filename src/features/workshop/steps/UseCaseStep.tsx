import { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, Lightbulb, Plus, Search, Trash2 } from 'lucide-react';
import type { CopilotProduct, UseCase } from '../../../types';
import { Badge, Button, Card, Field, Select, TextArea, TextInput } from '../../../components/ui';
import { USE_CASE_CATALOG } from '../../../data/useCaseCatalog';
import { COPILOT_PRODUCTS, DEPARTMENTS } from '../../../data/reference';
import { createCustomUseCase, departmentName, catalogToUseCase } from '../../../lib/factory';
import { cn } from '../../../lib/utils';
import type { StepProps } from './types';

export function UseCaseStep({ workshop, update }: StepProps) {
  const inScope = workshop.businessAreas.filter((a) => a.selected).map((a) => a.id);
  const [scopeOnly, setScopeOnly] = useState(inScope.length > 0);
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const addedCatalogIds = new Set(workshop.useCases.map((u) => u.catalogId).filter(Boolean));

  const catalog = useMemo(
    () =>
      USE_CASE_CATALOG.filter(
        (c) =>
          (!scopeOnly || inScope.includes(c.department)) &&
          (!product || c.product === product) &&
          `${c.title} ${c.description} ${c.persona}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [scopeOnly, inScope, product, query],
  );

  const setUseCase = (id: string, patch: Partial<UseCase>) =>
    update((w) => ({ ...w, useCases: w.useCases.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
  const removeUseCase = (id: string) => update((w) => ({ ...w, useCases: w.useCases.filter((u) => u.id !== id) }));
  const addCustom = () => {
    const uc = createCustomUseCase(inScope[0] ?? DEPARTMENTS[0].id);
    update((w) => ({ ...w, useCases: [...w.useCases, uc] }));
    setExpanded(uc.id);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Card
        title="Use case library"
        description="Curated Microsoft Copilot scenarios. Add the ones that resonate."
        icon={<BookOpen className="h-5 w-5" />}
        className="self-start xl:sticky xl:top-36"
        bodyClassName="p-0"
      >
        <div className="space-y-3 border-b border-charcoal-100 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
            <input className="field-input pl-9" placeholder="Search use cases…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <Select options={COPILOT_PRODUCTS} placeholder="All Copilot products" value={product} onChange={(e) => setProduct(e.target.value)} />
            <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-charcoal-600">
              <input type="checkbox" className="h-4 w-4 rounded accent-brand-600" checked={scopeOnly} onChange={(e) => setScopeOnly(e.target.checked)} />
              In-scope areas only
            </label>
          </div>
        </div>
        <ul className="max-h-[60vh] divide-y divide-charcoal-100 overflow-y-auto">
          {catalog.length === 0 && <li className="p-6 text-center text-sm text-charcoal-500">No matching use cases.</li>}
          {catalog.map((c) => {
            const added = addedCatalogIds.has(c.id);
            return (
              <li key={c.id} className="flex gap-3 p-4 hover:bg-charcoal-50/60">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-charcoal-900">{c.title}</p>
                  <p className="mt-0.5 text-sm text-charcoal-500">{c.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Badge className="bg-brand-50 text-brand-700 ring-brand-600/20">{c.product}</Badge>
                    <Badge>{departmentName(c.department)}</Badge>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={added ? 'secondary' : 'primary'}
                  disabled={added}
                  icon={added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  onClick={() => update((w) => ({ ...w, useCases: [...w.useCases, catalogToUseCase(c)] }))}
                >
                  {added ? 'Added' : 'Add'}
                </Button>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card
        title={`Identified use cases (${workshop.useCases.length})`}
        description="Refine each opportunity with customer-specific context."
        icon={<Lightbulb className="h-5 w-5" />}
        actions={
          <Button size="sm" variant="dark" icon={<Plus className="h-4 w-4" />} onClick={addCustom}>
            Custom use case
          </Button>
        }
        bodyClassName="p-4 space-y-3"
      >
        {workshop.useCases.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-charcoal-200 p-10 text-center text-sm text-charcoal-500">
            Add use cases from the library or create a custom one based on the discussion.
          </div>
        )}
        {workshop.useCases.map((u) => {
          const open = expanded === u.id;
          return (
            <div key={u.id} className={cn('rounded-lg border bg-surface transition', open ? 'border-brand-300 shadow-card' : 'border-charcoal-200')}>
              <div className="flex items-center gap-3 px-4 py-3">
                <input
                  type="checkbox"
                  title="Include in evaluation"
                  className="h-4 w-4 shrink-0 rounded accent-brand-600"
                  checked={u.selected}
                  onChange={(e) => setUseCase(u.id, { selected: e.target.checked })}
                />
                <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setExpanded(open ? null : u.id)}>
                  <p className={cn('truncate font-medium', !u.selected && 'text-charcoal-400 line-through')}>{u.title || 'Untitled use case'}</p>
                  <p className="truncate text-xs text-charcoal-500">
                    {departmentName(u.department)} · {u.product}
                  </p>
                </button>
                <Button size="sm" variant="ghost" title="Remove" className="hover:!text-red-400" icon={<Trash2 className="h-4 w-4" />} onClick={() => removeUseCase(u.id)} />
                <Button size="sm" variant="ghost" title={open ? 'Collapse' : 'Edit'} icon={<ChevronDown className={cn('h-4 w-4 transition', open && 'rotate-180')} />} onClick={() => setExpanded(open ? null : u.id)} />
              </div>
              {open && (
                <div className="grid gap-4 border-t border-charcoal-100 p-4 md:grid-cols-2">
                  <Field label="Title" className="md:col-span-2">
                    <TextInput autoFocus={!u.title} value={u.title} onChange={(e) => setUseCase(u.id, { title: e.target.value })} />
                  </Field>
                  <Field label="Description" className="md:col-span-2">
                    <TextArea value={u.description} onChange={(e) => setUseCase(u.id, { description: e.target.value })} />
                  </Field>
                  <Field label="Business area">
                    <Select options={DEPARTMENTS.map((d) => d.name)} value={departmentName(u.department)} onChange={(e) => setUseCase(u.id, { department: DEPARTMENTS.find((d) => d.name === e.target.value)?.id ?? u.department })} />
                  </Field>
                  <Field label="Copilot product">
                    <Select options={COPILOT_PRODUCTS} value={u.product} onChange={(e) => setUseCase(u.id, { product: (e.target.value || u.product) as CopilotProduct })} />
                  </Field>
                  <Field label="Persona / users">
                    <TextInput value={u.persona} onChange={(e) => setUseCase(u.id, { persona: e.target.value })} />
                  </Field>
                  <Field label="Expected benefits">
                    <TextInput value={u.expectedBenefits} onChange={(e) => setUseCase(u.id, { expectedBenefits: e.target.value })} />
                  </Field>
                  <Field label="Workshop notes" className="md:col-span-2">
                    <TextArea rows={2} value={u.notes} onChange={(e) => setUseCase(u.id, { notes: e.target.value })} placeholder="Customer quotes, data sources, dependencies…" />
                  </Field>
                </div>
              )}
            </div>
          );
        })}
      </Card>
    </div>
  );
}
