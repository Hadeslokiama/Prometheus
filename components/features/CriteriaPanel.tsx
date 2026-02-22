'use client';

import { cn } from '@/lib/utils';

interface CriteriaPanelProps {
  mode: 'password' | 'passphrase';
  onModeChange: (mode: 'password' | 'passphrase') => void;
  // Password options
  length: number;
  onLengthChange: (length: number) => void;
  uppercase: boolean;
  onUppercaseChange: (value: boolean) => void;
  lowercase: boolean;
  onLowercaseChange: (value: boolean) => void;
  numbers: boolean;
  onNumbersChange: (value: boolean) => void;
  symbols: boolean;
  onSymbolsChange: (value: boolean) => void;
  // Passphrase options
  wordCount: number;
  onWordCountChange: (count: number) => void;
  separator: string;
  onSeparatorChange: (sep: string) => void;
}

const CHARACTER_TYPES = [
  { key: 'uppercase', label: 'Uppercase', sample: 'A-Z' },
  { key: 'lowercase', label: 'Lowercase', sample: 'a-z' },
  { key: 'numbers',   label: 'Numbers',   sample: '0-9' },
  { key: 'symbols',   label: 'Symbols',   sample: '!@#$' },
] as const;

const SEPARATOR_OPTIONS = [
  { value: '-', label: 'Hyphen (-)' },
  { value: '_', label: 'Underscore (_)' },
  { value: '.', label: 'Period (.)' },
  { value: ' ', label: 'Space ( )' },
];

export function CriteriaPanel({
  mode,
  onModeChange,
  length,
  onLengthChange,
  uppercase,
  onUppercaseChange,
  lowercase,
  onLowercaseChange,
  numbers,
  onNumbersChange,
  symbols,
  onSymbolsChange,
  wordCount,
  onWordCountChange,
  separator,
  onSeparatorChange,
}: CriteriaPanelProps) {
  const values = { uppercase, lowercase, numbers, symbols };
  const handlers = {
    uppercase: onUppercaseChange,
    lowercase: onLowercaseChange,
    numbers: onNumbersChange,
    symbols: onSymbolsChange,
  };

  return (
    <div className="space-y-5">

      <div>
        <span className="text-sm font-medium text-zinc-300 mb-3 block">Mode</span>
        <div className="flex bg-zinc-800 rounded-xl p-1 gap-1">
          <button
            type="button"
            onClick={() => onModeChange('password')}
            className={cn(
              'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-150',
              mode === 'password'
                ? 'bg-green-500/15 text-green-400 border border-green-500/40'
                : 'text-zinc-400 hover:text-zinc-300'
            )}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => onModeChange('passphrase')}
            className={cn(
              'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-150',
              mode === 'passphrase'
                ? 'bg-green-500/15 text-green-400 border border-green-500/40'
                : 'text-zinc-400 hover:text-zinc-300'
            )}
          >
            Passphrase
          </button>
        </div>
      </div>

      {mode === 'password' && (
        <>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-zinc-300">Password Length</span>
              <span className="text-sm font-semibold text-white bg-zinc-800 px-2.5 py-0.5 rounded-full">
                {length}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={64}
              step={1}
              value={length}
              onChange={(e) => onLengthChange(Number(e.target.value))}
              aria-label="Password length"
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer
                bg-zinc-700
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-4
                [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-red-500
                [&::-webkit-slider-thumb]:cursor-pointer
                [&::-moz-range-thumb]:w-4
                [&::-moz-range-thumb]:h-4
                [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-red-500
                [&::-moz-range-thumb]:border-0
                [&::-moz-range-thumb]:cursor-pointer"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1.5">
              <span>0</span>
              <span>64</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CHARACTER_TYPES.map(({ key, label, sample }) => {
              const active = values[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handlers[key](!active)}
                  aria-pressed={active}
                  aria-label={`Include ${label}`}
                  className={cn(
                    'flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-150',
                    active
                      ? 'bg-green-500/10 border-green-500/60 text-white'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300'
                  )}
                >
                  <span>{label}</span>
                  <span
                    className={cn(
                      'font-mono text-xs',
                      active ? 'text-green-400' : 'text-zinc-500'
                    )}
                  >
                    {sample}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {mode === 'passphrase' && (
        <>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-zinc-300">Word Count</span>
              <span className="text-sm font-semibold text-white bg-zinc-800 px-2.5 py-0.5 rounded-full">
                {wordCount}
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={20}
              step={1}
              value={wordCount}
              onChange={(e) => onWordCountChange(Number(e.target.value))}
              aria-label="Word count"
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer
                bg-zinc-700
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-4
                [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-red-500
                [&::-webkit-slider-thumb]:cursor-pointer
                [&::-moz-range-thumb]:w-4
                [&::-moz-range-thumb]:h-4
                [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-red-500
                [&::-moz-range-thumb]:border-0
                [&::-moz-range-thumb]:cursor-pointer"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1.5">
              <span>3</span>
              <span>20</span>
            </div>
          </div>

          <div>
            <span className="text-sm font-medium text-zinc-300 mb-3 block">Separator</span>
            <div className="grid grid-cols-2 gap-3">
              {SEPARATOR_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onSeparatorChange(value)}
                  aria-pressed={separator === value}
                  className={cn(
                    'px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-150',
                    separator === value
                      ? 'bg-green-500/10 border-green-500/60 text-white'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

    </div>
  );
}
