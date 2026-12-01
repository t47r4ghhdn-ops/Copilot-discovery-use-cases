import { cn } from '../../lib/utils';

/**
 * Uni Systems logo: dark wordmark with the signature yellow dot on a white tile.
 * To use the official artwork, place the file in /public (e.g. /public/uni-systems-logo.svg) and set LOGO_SRC.
 */
const LOGO_SRC: string | null = null;

export function Logo({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const dims = { sm: 'h-9 px-3 text-lg', md: 'h-11 px-4 text-xl', lg: 'h-16 px-5 text-3xl' }[size];
  return (
    <div className={cn('inline-flex shrink-0 items-center rounded-lg bg-white shadow-sm', dims, className)} aria-label="Uni Systems">
      {LOGO_SRC ? (
        <img src={LOGO_SRC} alt="Uni Systems" className="h-3/5 w-auto" />
      ) : (
        <span className="flex items-center gap-[0.3em] font-semibold leading-none tracking-tight text-ink" aria-hidden>
          uni
          <span className="inline-block h-[0.38em] w-[0.38em] rounded-full bg-[#e8b900]" />
          systems
        </span>
      )}
    </div>
  );
}
