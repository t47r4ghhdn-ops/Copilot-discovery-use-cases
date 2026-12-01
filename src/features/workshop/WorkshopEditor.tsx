import { useEffect, useState, type ReactNode } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Building2, Check, ClipboardList, Download, FileBarChart, Gauge, Lightbulb, Loader2, ShieldCheck } from 'lucide-react';
import type { Workshop } from '../../types';
import { Button } from '../../components/ui';
import { Header } from '../../components/layout/Header';
import { useWorkshopDraft } from '../../hooks/useWorkshops';
import { cn, formatDateTime } from '../../lib/utils';
import { exportWorkshopToExcel } from '../../services/export';
import { CustomerProfileStep } from './steps/CustomerProfileStep';
import { BusinessNeedsStep } from './steps/BusinessNeedsStep';
import { UseCaseStep } from './steps/UseCaseStep';
import { EvaluationStep } from './steps/EvaluationStep';
import { ReadinessStep } from './steps/ReadinessStep';
import { SummaryStep } from './steps/SummaryStep';
import type { StepProps } from './steps/types';

const STEPS: { id: string; label: string; description: string; icon: typeof Building2; component: (p: StepProps) => ReactNode }[] = [
  { id: 'customer', label: 'Customer', description: 'Profile & objectives', icon: Building2, component: CustomerProfileStep },
  { id: 'needs', label: 'Business needs', description: 'Areas & pain points', icon: ClipboardList, component: BusinessNeedsStep },
  { id: 'usecases', label: 'Use cases', description: 'Identify opportunities', icon: Lightbulb, component: UseCaseStep },
  { id: 'evaluate', label: 'Evaluate', description: 'Score & prioritise', icon: Gauge, component: EvaluationStep },
  { id: 'readiness', label: 'Readiness', description: 'Foundations check', icon: ShieldCheck, component: ReadinessStep },
  { id: 'summary', label: 'Summary', description: 'Report & export', icon: FileBarChart, component: SummaryStep },
];

export function WorkshopEditor({ initial, onExit }: { initial: Workshop; onExit: () => void }) {
  const { workshop, update, saveState, lastSaved } = useWorkshopDraft(initial);
  const [step, setStep] = useState(0);
  const Current = STEPS[step].component;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  return (
    <>
      <Header
        onHome={onExit}
        right={
          <>
            <span className="mr-2 hidden items-center gap-1.5 text-xs text-white/70 md:flex">
              {saveState === 'saving' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {saveState === 'saved' && <Check className="h-3.5 w-3.5 text-emerald-400" />}
              {saveState === 'error' && <AlertCircle className="h-3.5 w-3.5 text-red-400" />}
              {saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Save failed' : `Draft saved ${formatDateTime(lastSaved)}`}
            </span>
            <Button size="sm" variant="secondary" className="!bg-white/10 !text-white !ring-white/20 hover:!bg-white/20" icon={<Download className="h-4 w-4" />} onClick={() => void exportWorkshopToExcel(workshop)}>
              Excel
            </Button>
            <Button size="sm" variant="ghost" className="!text-white/80 hover:!bg-white/10 hover:!text-white" icon={<ArrowLeft className="h-4 w-4" />} onClick={onExit}>
              All workshops
            </Button>
          </>
        }
      />

      <nav className="no-print sticky top-16 z-20 border-b border-charcoal-200 bg-page/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center gap-6 overflow-x-auto px-6">
          <div className="hidden min-w-0 shrink-0 py-3 lg:block">
            <p className="max-w-[200px] truncate text-sm font-semibold">{workshop.customer.companyName || 'New workshop'}</p>
            <p className="text-xs text-charcoal-500">Step {step + 1} of {STEPS.length}</p>
          </div>
          <ol className="flex flex-1 items-center gap-2 py-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    title={s.description}
                    aria-current={active ? 'step' : undefined}
                    className={cn(
                      'flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                      active
                        ? 'border-brand-500/70 bg-brand-500/20 text-brand-800'
                        : done
                          ? 'border-charcoal-200 bg-charcoal-100 text-charcoal-800 hover:border-charcoal-300'
                          : 'border-charcoal-200 bg-charcoal-50 text-charcoal-500 hover:border-charcoal-300 hover:text-charcoal-700',
                    )}
                  >
                    {done ? <Check className="h-4 w-4 text-brand-500" /> : <Icon className="h-4 w-4" />}
                    <span className={cn(!active && 'hidden md:inline')}>{i + 1}. {s.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <main className="mx-auto max-w-[1440px] px-6 py-8">
        <div className="no-print mb-6">
          <h1 className="text-2xl font-bold tracking-tight">{STEPS[step].label}</h1>
          <p className="text-sm text-charcoal-500">{STEPS[step].description}</p>
        </div>

        <Current workshop={workshop} update={update} />

        <div className="no-print mt-8 flex items-center justify-between border-t border-charcoal-200 pt-6">
          <Button variant="secondary" icon={<ArrowLeft className="h-4 w-4" />} disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>
              Next: {STEPS[step + 1].label} <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button icon={<Download className="h-4 w-4" />} onClick={() => void exportWorkshopToExcel(workshop)}>
              Export to Excel
            </Button>
          )}
        </div>
      </main>
    </>
  );
}
