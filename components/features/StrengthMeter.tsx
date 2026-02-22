'use client';

import React from 'react';

const STRENGTH_LABELS = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'] as const;
const STRENGTH_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e'] as const;

interface StrengthMeterProps {
  password: string;
}

export function StrengthMeter({ password }: StrengthMeterProps) {
  const [score, setScore] = React.useState<number>(0);
  const [crackTime, setCrackTime] = React.useState<string>('');
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    if (!password) {
      setScore(0);
      setCrackTime('');
      setReady(false);
      return;
    }
    import('zxcvbn').then((mod) => {
      const zxcvbn = mod.default ?? mod;
      const result = zxcvbn(password);
      setScore(result.score);
      setCrackTime(
        String(result.crack_times_display?.offline_fast_hashing_1e10_per_second ?? '')
      );
      setReady(true);
    });
  }, [password]);

  const label = STRENGTH_LABELS[score];
  const color = STRENGTH_COLORS[score];
  const percentage = (score + 1) * 20;

  return (
    <div className="space-y-3">

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-400">Password Strength</span>
        {password && ready ? (
          <span className="text-xs font-semibold" style={{ color }}>
            {label}
          </span>
        ) : (
          <span className="text-xs text-zinc-600">—</span>
        )}
      </div>

      <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: password && ready ? `${percentage}%` : '0%',
            backgroundColor: color,
          }}
        />
      </div>

      {password && ready && crackTime && (
        <p className="text-xs text-zinc-500">
          Est. crack time:{' '}
          <span className="text-zinc-400 font-medium">{crackTime}</span>
        </p>
      )}

    </div>
  );
}
