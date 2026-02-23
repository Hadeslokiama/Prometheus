'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sha1 } from '@/lib/crypto';
import { validatePrefix } from '@/lib/validate';

type BreachStatus =
  | { type: 'idle' }
  | { type: 'loading' }
  | { type: 'breached'; count: number }
  | { type: 'clean' }
  | { type: 'inconclusive'; message: string };

interface BreachCheckerProps {
  initialPassword?: string;
}

// Detect if input is a passphrase (multiple words separated by spaces or common separators)
function detectInputType(input: string): 'password' | 'passphrase' {
  if (!input) return 'password';
  // Check for multiple words separated by spaces, hyphens, or underscores
  const words = input.split(/[\s\-_]+/).filter(w => w.length > 0);
  return words.length >= 2 ? 'passphrase' : 'password';
}

export function BreachChecker({ initialPassword = '' }: BreachCheckerProps) {
  const [password, setPassword] = React.useState(initialPassword);
  const [status, setStatus] = React.useState<BreachStatus>({ type: 'idle' });

  const inputType = detectInputType(password);
  const inputTypeLabel = inputType === 'passphrase' ? 'Passphrase' : 'Password';

  React.useEffect(() => {
    if (initialPassword) {
      setPassword(initialPassword);
      setStatus({ type: 'idle' });
    }
  }, [initialPassword]);

  const handleCheck = async () => {
    if (!password) return;

    setStatus({ type: 'loading' });

    try {
      const fullHash = await sha1(password);
      const prefix = fullHash.slice(0, 5);
      const suffix = fullHash.slice(5);

      if (!validatePrefix(prefix)) {
        setStatus({ type: 'inconclusive', message: 'Internal hash error. Result is inconclusive.' });
        return;
      }

      const response = await fetch('/api/check-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prefix, suffix }),
      });

      if (response.status === 503) {
        setStatus({
          type: 'inconclusive',
          message: 'Breach check unavailable — result is inconclusive. Do not assume this password is safe.',
        });
        return;
      }

      if (response.status === 429) {
        setStatus({
          type: 'inconclusive',
          message: 'Rate limit exceeded. Please try again in a minute.',
        });
        return;
      }

      if (!response.ok) {
        setStatus({
          type: 'inconclusive',
          message: `Unexpected error (${response.status}). Result is inconclusive.`,
        });
        return;
      }

      const data = await response.json();

      if (data.breached) {
        setStatus({ type: 'breached', count: data.count });
      } else {
        setStatus({ type: 'clean' });
      }
    } catch {
      setStatus({
        type: 'inconclusive',
        message: 'Network error. Result is inconclusive.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <input
        type="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setStatus({ type: 'idle' });
        }}
        onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
        placeholder="Enter Password/Passphrase"
        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-zinc-500 transition-colors"
        aria-label="Password or passphrase to check for breaches"
      />

      <Button
        onClick={handleCheck}
        disabled={!password || status.type === 'loading'}
        className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold rounded-xl py-2.5 transition-colors"
        type="button"
      >
        {status.type === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Checking…
          </>
        ) : (
          `Check ${inputTypeLabel}`
        )}
      </Button>

      <div role="status" aria-live="polite" aria-atomic="true">
        {status.type === 'idle' && (
          <p className="text-sm text-zinc-500 text-center">
            Enter a {inputType.toLowerCase()} to verify.
          </p>
        )}

        {status.type === 'breached' && (
          <div className="flex items-start gap-3 p-4 rounded-xl border bg-red-950/30 border-red-900/40">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-semibold text-red-400">{inputTypeLabel} Compromised</p>
              <p className="text-xs text-red-500/80">
                Found in{' '}
                <span className="font-medium">{status.count.toLocaleString()}</span>{' '}
                known breach{status.count !== 1 ? 'es' : ''}. Do not use this {inputType.toLowerCase()}.
              </p>
            </div>
            <span className="shrink-0 text-xs font-semibold bg-red-600/20 text-red-400 border border-red-600/30 px-2 py-0.5 rounded-full">
              High Risk
            </span>
          </div>
        )}

        {status.type === 'clean' && (
          <div className="flex items-start gap-3 p-4 rounded-xl border bg-green-950/20 border-green-900/30">
            <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-green-400">Not Found in Known Breaches</p>
              <p className="text-xs text-green-500/80">No matches found in the HIBP database.</p>
            </div>
            <span className="shrink-0 text-xs font-semibold bg-green-600/20 text-green-400 border border-green-600/30 px-2 py-0.5 rounded-full">
              Clean
            </span>
          </div>
        )}

        {status.type === 'inconclusive' && (
          <div className="flex items-start gap-3 p-4 rounded-xl border bg-yellow-950/20 border-yellow-900/30">
            <AlertCircle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-yellow-400">Result Inconclusive</p>
              <p className="text-xs text-yellow-500/80">{status.message}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
