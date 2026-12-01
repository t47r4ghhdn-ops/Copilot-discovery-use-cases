import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

export function Card({ title, description, actions, icon, className, bodyClassName, children }: CardProps) {
  return (
    <section className={cn('rounded-xl border border-charcoal-200/70 bg-surface shadow-card', className)}>
      {(title || actions) && (
        <header className="flex items-start justify-between gap-4 border-b border-charcoal-100 px-6 py-4">
          <div className="flex items-start gap-3">
            {icon && <div className="mt-0.5 rounded-lg bg-brand-50 p-2 text-brand-600">{icon}</div>}
            <div>
              {title && <h3 className="text-base font-semibold text-charcoal-900">{title}</h3>}
              {description && <p className="mt-0.5 text-sm text-charcoal-500">{description}</p>}
            </div>
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={bodyClassName ?? 'p-6'}>{children}</div>
    </section>
  );
}
