'use client';

import { useState } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';

interface PasswordGeneratorProps {
  password: string;
  onGenerate: () => void;
  onPasswordChange: (value: string) => void;
}

export default function PasswordGenerator({ password, onGenerate, onPasswordChange }: PasswordGeneratorProps) {
  const [copied, setCopied] = useState(false);

  function copyToClipboard() {
    if (!password) return;
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => {
        navigator.clipboard.writeText('').catch(() => {});
        setCopied(false);
      }, 60_000);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3">
        <input
          type="text"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          placeholder="Generated password will appear here"
          className="flex-1 font-mono text-sm text-white bg-transparent border-none outline-none placeholder:text-zinc-500 min-w-0"
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={copyToClipboard}
            title={copied ? 'Copied!' : 'Copy password'}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
            type="button"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onGenerate}
            title="Regenerate password"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
            type="button"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
