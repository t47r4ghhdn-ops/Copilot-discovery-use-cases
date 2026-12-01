import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Loader2, LogIn } from 'lucide-react';
import { authEnabled } from '../../config';
import { initAuth, signIn } from '../../services/auth/msal';
import { Logo } from '../../components/layout/Logo';
import { Button } from '../../components/ui';

type State = 'loading' | 'signed-out' | 'signed-in' | 'error';

/** Requires Microsoft Entra ID sign-in for the hosted app. */
export function AuthGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(authEnabled ? 'loading' : 'signed-in');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authEnabled) return;
    initAuth()
      .then((account) => setState(account ? 'signed-in' : 'signed-out'))
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : String(e));
        setState('error');
      });
  }, []);

  if (state === 'signed-in') return <>{children}</>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-page px-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-surface shadow-card ring-1 ring-charcoal-100">
        <div className="bg-gradient-to-r from-[#24212b] via-[#2d2934] to-[#3a3542] px-8 py-8 text-white">
          <Logo size="md" />
          <h1 className="mt-6 text-2xl font-extrabold tracking-tight">Copilot Use Case Discovery</h1>
          <p className="mt-1 text-sm text-white/70">Sign in with your Uni Systems account to continue.</p>
        </div>
        <div className="h-1.5 bg-brand-500" />
        <div className="px-8 py-6">
          {state === 'loading' ? (
            <p className="flex items-center gap-2 text-sm text-charcoal-500">
              <Loader2 className="h-4 w-4 animate-spin" /> Checking sign-in…
            </p>
          ) : (
            <>
              <Button className="w-full" size="lg" icon={<LogIn className="h-5 w-5" />} onClick={() => void signIn().catch((e: unknown) => {
                setError(e instanceof Error ? e.message : String(e));
                setState('error');
              })}>
                Sign in with Microsoft
              </Button>
              {state === 'error' && <p className="mt-3 text-sm text-red-400">Sign-in failed: {error}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
