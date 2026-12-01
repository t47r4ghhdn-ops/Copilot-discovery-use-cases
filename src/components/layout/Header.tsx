import type { ReactNode } from 'react';
import { LogOut } from 'lucide-react';
import { authEnabled } from '../../config';
import { activeAccount, signOut } from '../../services/auth/msal';
import { Logo } from './Logo';

const YEAR = new Date().getFullYear();

function UserMenu() {
  const account = authEnabled ? activeAccount() : null;
  if (!account) return null;
  const name = account.name || account.username;
  const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="ml-2 flex items-center gap-2 border-l border-white/15 pl-4">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-ink" title={account.username}>
        {initials}
      </span>
      <span className="hidden max-w-[160px] truncate text-sm text-white/80 lg:block">{name}</span>
      <button type="button" onClick={() => void signOut()} title="Sign out" className="rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white">
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

export function Header({ onHome, right }: { onHome: () => void; right?: ReactNode }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b-4 border-brand-500 bg-gradient-to-r from-[#1c1a23] via-[#26232e] to-[#34303c] text-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6">
        <button type="button" onClick={onHome} className="flex items-center gap-4 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
          <Logo size="sm" />
          <span className="hidden text-lg font-bold tracking-tight text-white sm:block">Copilot Use Case Discovery</span>
        </button>
        <div className="flex items-center gap-2">
          {right}
          <UserMenu />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="no-print border-t border-charcoal-100 bg-page">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 text-xs text-charcoal-400">
        <span>&copy; {YEAR} Uni Systems. Confidential &ndash; for customer workshop use.</span>
        <span>Drafts stay in this browser only. Export Excel to share results; JSON to back up drafts.</span>
      </div>
    </footer>
  );
}
