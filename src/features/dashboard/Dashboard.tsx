import { useRef, useState } from 'react';
import { Building2, CalendarDays, Copy, FileUp, Lightbulb, Plus, Search, Target, Trash2, Users } from 'lucide-react';
import type { Workshop } from '../../types';
import { Badge, Button, StatTile } from '../../components/ui';
import { formatDate, formatDateTime } from '../../lib/utils';
import { quadrant, readinessScore, selectedUseCases } from '../../lib/scoring';
import { uid } from '../../lib/factory';
import { importWorkshopFromJson } from '../../services/export/jsonExport';
import { Logo } from '../../components/layout/Logo';

interface DashboardProps {
  workshops: Workshop[];
  onCreate: () => void;
  onOpen: (w: Workshop) => void;
  onSave: (w: Workshop) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const STATUS_STYLE: Record<Workshop['status'], string> = {
  draft: 'bg-charcoal-100 text-charcoal-700 ring-charcoal-500/20',
  'in-progress': 'bg-amber-500/10 text-amber-300 ring-amber-400/30',
  completed: 'bg-emerald-500/10 text-emerald-300 ring-emerald-400/30',
};

export function Dashboard({ workshops, onCreate, onOpen, onSave, onDelete }: DashboardProps) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = workshops.filter((w) =>
    [w.customer.companyName, w.customer.industry, w.customer.consultant].join(' ').toLowerCase().includes(query.toLowerCase()),
  );
  const totalUseCases = workshops.reduce((s, w) => s + selectedUseCases(w).length, 0);
  const quickWins = workshops.reduce((s, w) => s + selectedUseCases(w).filter((u) => quadrant(u.scores) === 'Quick Win').length, 0);

  const handleImport = async (file?: File) => {
    if (!file) return;
    try {
      setError(null);
      const w = await importWorkshopFromJson(file);
      await onSave(w);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Import failed');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const duplicate = async (w: Workshop) => {
    const now = new Date().toISOString();
    await onSave({ ...structuredClone(w), id: uid('ws'), createdAt: now, updatedAt: now, status: 'draft', customer: { ...w.customer, companyName: `${w.customer.companyName || 'Untitled'} (copy)` } });
  };

  return (
    <div>
      <div className="mx-auto max-w-[1440px] px-6 pt-8">
        <section className="overflow-hidden rounded-2xl bg-surface shadow-card ring-1 ring-charcoal-100">
          <div className="bg-gradient-to-r from-[#24212b] via-[#2d2934] to-[#3a3542] px-8 py-10 text-white">
            <div className="flex flex-wrap items-center gap-6">
              <Logo size="lg" />
              <span className="rounded-full border-2 border-brand-500 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-brand-500">Customer Discovery</span>
            </div>
            <h1 className="mt-8 max-w-4xl text-4xl font-extrabold tracking-tight md:text-5xl">Copilot Use Case Discovery</h1>
            <p className="mt-3 max-w-2xl text-lg text-white/70">
              Capture requirements live during workshops, map pain points to Copilot opportunities, score them objectively and export a
              customer-ready report in one click.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" icon={<Plus className="h-5 w-5" />} onClick={onCreate}>
                New discovery workshop
              </Button>
              <Button size="lg" variant="secondary" className="!bg-white/10 !text-white !ring-white/20 hover:!bg-white/20" icon={<FileUp className="h-5 w-5" />} onClick={() => fileRef.current?.click()}>
                Import workshop
              </Button>
              <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => void handleImport(e.target.files?.[0])} />
            </div>
            {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
          </div>
          <div className="h-1.5 bg-brand-500" />
        </section>
      </div>

      <div className="mx-auto max-w-[1440px] space-y-8 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile label="Workshops" value={workshops.length} icon={<CalendarDays className="h-5 w-5" />} />
          <StatTile label="Customers" value={new Set(workshops.map((w) => w.customer.companyName).filter(Boolean)).size} icon={<Building2 className="h-5 w-5" />} />
          <StatTile label="Use cases identified" value={totalUseCases} icon={<Lightbulb className="h-5 w-5" />} />
          <StatTile label="Quick wins" value={quickWins} icon={<Target className="h-5 w-5" />} sub="High value, high feasibility" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Workshops</h2>
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
            <input className="field-input pl-9" placeholder="Search customer, industry, consultant…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-charcoal-200 bg-surface px-6 py-16 text-center">
            <Lightbulb className="mx-auto h-10 w-10 text-charcoal-300" />
            <h3 className="mt-3 font-semibold">{workshops.length ? 'No workshops match your search' : 'No workshops yet'}</h3>
            <p className="mt-1 text-sm text-charcoal-500">Start a new discovery workshop to capture customer needs and Copilot opportunities.</p>
            {!workshops.length && (
              <Button className="mt-5" icon={<Plus className="h-4 w-4" />} onClick={onCreate}>
                New discovery workshop
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((w) => {
              const ucs = selectedUseCases(w);
              const readiness = readinessScore(w);
              return (
                <article
                  key={w.id}
                  className="group flex cursor-pointer flex-col rounded-xl border border-charcoal-200/70 bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
                  onClick={() => onOpen(w)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold">{w.customer.companyName || 'Untitled workshop'}</h3>
                      <p className="truncate text-sm text-charcoal-500">{w.customer.industry || 'Industry not set'}</p>
                    </div>
                    <Badge className={STATUS_STYLE[w.status]}>{w.status.replace('-', ' ')}</Badge>
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 rounded-lg bg-charcoal-50 p-3 text-center">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-charcoal-500">Use cases</dt>
                      <dd className="text-lg font-bold">{ucs.length}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-charcoal-500">Quick wins</dt>
                      <dd className="text-lg font-bold">{ucs.filter((u) => quadrant(u.scores) === 'Quick Win').length}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-charcoal-500">Readiness</dt>
                      <dd className="text-lg font-bold">{readiness === null ? '—' : `${readiness}%`}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex items-center gap-4 text-xs text-charcoal-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" /> {formatDate(w.customer.workshopDate)}
                    </span>
                    <span className="flex items-center gap-1 truncate">
                      <Users className="h-3.5 w-3.5" /> {w.customer.consultant || 'Unassigned'}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-charcoal-100 pt-3">
                    <span className="text-xs text-charcoal-400">Updated {formatDateTime(w.updatedAt)}</span>
                    <div className="flex gap-1 opacity-70 transition group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                      <Button size="sm" variant="ghost" title="Duplicate" icon={<Copy className="h-4 w-4" />} onClick={() => void duplicate(w)} />
                      <Button
                        size="sm"
                        variant="ghost"
                        title="Delete"
                        className="hover:!bg-red-500/10 hover:!text-red-400"
                        icon={<Trash2 className="h-4 w-4" />}
                        onClick={() => {
                          if (confirm(`Delete workshop "${w.customer.companyName || 'Untitled'}"? This cannot be undone.`)) void onDelete(w.id);
                        }}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
