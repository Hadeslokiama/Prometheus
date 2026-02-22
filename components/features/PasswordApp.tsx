'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { CriteriaPanel } from './CriteriaPanel';
import PasswordGenerator from './PasswordGenerator';
import { StrengthMeter } from './StrengthMeter';
import { BreachChecker } from './BreachChecker';
import { generatePassword, generatePassphrase, PasswordConfig, PassphraseConfig } from '@/lib/generate';

interface AppState {
  config: PasswordConfig;
  passphraseConfig: PassphraseConfig;
  password: string;
  tab: 'generate' | 'check';
  mode: 'password' | 'passphrase';
}

type AppAction =
  | { type: 'UPDATE_CONFIG'; payload: Partial<PasswordConfig> }
  | { type: 'UPDATE_PASSPHRASE_CONFIG'; payload: Partial<PassphraseConfig> }
  | { type: 'REGENERATE' }
  | { type: 'SET_TAB'; payload: 'generate' | 'check' }
  | { type: 'SET_MODE'; payload: 'password' | 'passphrase' }
  | { type: 'SET_PASSWORD'; payload: string };

const DEFAULT_CONFIG: PasswordConfig = {
  length: 16,
  uppercase: false,
  lowercase: false,
  numbers: false,
  symbols: false,
};

const DEFAULT_PASSPHRASE_CONFIG: PassphraseConfig = {
  wordCount: 4,
  separator: '-',
};

function safeGenerate(mode: 'password' | 'passphrase', config: PasswordConfig, passphraseConfig: PassphraseConfig): string {
  try {
    if (mode === 'passphrase') {
      return generatePassphrase(passphraseConfig);
    }
    if (!config.uppercase && !config.lowercase && !config.numbers && !config.symbols) {
      return '';
    }
    return generatePassword(config);
  } catch {
    return '';
  }
}

const INITIAL_STATE: AppState = {
  config: DEFAULT_CONFIG,
  passphraseConfig: DEFAULT_PASSPHRASE_CONFIG,
  password: '',
  tab: 'generate',
  mode: 'password',
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'UPDATE_CONFIG': {
      const newConfig = { ...state.config, ...action.payload };
      return {
        ...state,
        config: newConfig,
        password: safeGenerate(state.mode, newConfig, state.passphraseConfig),
      };
    }
    case 'UPDATE_PASSPHRASE_CONFIG': {
      const newPConfig = { ...state.passphraseConfig, ...action.payload };
      return {
        ...state,
        passphraseConfig: newPConfig,
        password: safeGenerate(state.mode, state.config, newPConfig),
      };
    }
    case 'REGENERATE':
      return { ...state, password: safeGenerate(state.mode, state.config, state.passphraseConfig) };
    case 'SET_TAB':
      return { ...state, tab: action.payload };
    case 'SET_MODE': {
      const newMode = action.payload;
      return {
        ...state,
        mode: newMode,
        password: safeGenerate(newMode, state.config, state.passphraseConfig),
      };
    }
    case 'SET_PASSWORD':
      return { ...state, password: action.payload };
    default:
      return state;
  }
}

export function PasswordApp() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const { config, passphraseConfig, password, tab, mode } = state;

  useEffect(() => {
    dispatch({ type: 'REGENERATE' });
  }, []);

  const handleGenerate = useCallback(() => {
    dispatch({ type: 'REGENERATE' });
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    dispatch({ type: 'SET_PASSWORD', payload: value });
  }, []);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full">

      <div className="flex bg-zinc-800 rounded-full p-1 mb-6">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'generate' })}
          className={cn(
            'flex-1 py-2.5 px-4 rounded-full text-sm font-medium transition-all duration-200',
            tab === 'generate'
              ? 'bg-red-600 text-white shadow-sm'
              : 'text-zinc-400 hover:text-white'
          )}
        >
          Generate Password
        </button>
        <button
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'check' })}
          className={cn(
            'flex-1 py-2.5 px-4 rounded-full text-sm font-medium transition-all duration-200',
            tab === 'check'
              ? 'bg-red-600 text-white shadow-sm'
              : 'text-zinc-400 hover:text-white'
          )}
        >
          Check Password
        </button>
      </div>

      {tab === 'generate' && (
        <div className="space-y-5">
          <PasswordGenerator
            password={password}
            onGenerate={handleGenerate}
            onPasswordChange={handlePasswordChange}
          />
          <StrengthMeter password={password} />
          <CriteriaPanel
            mode={mode}
            onModeChange={(m) => dispatch({ type: 'SET_MODE', payload: m })}
            length={config.length}
            onLengthChange={(length) =>
              dispatch({ type: 'UPDATE_CONFIG', payload: { length } })
            }
            uppercase={config.uppercase}
            onUppercaseChange={(uppercase) =>
              dispatch({ type: 'UPDATE_CONFIG', payload: { uppercase } })
            }
            lowercase={config.lowercase}
            onLowercaseChange={(lowercase) =>
              dispatch({ type: 'UPDATE_CONFIG', payload: { lowercase } })
            }
            numbers={config.numbers}
            onNumbersChange={(numbers) =>
              dispatch({ type: 'UPDATE_CONFIG', payload: { numbers } })
            }
            symbols={config.symbols}
            onSymbolsChange={(symbols) =>
              dispatch({ type: 'UPDATE_CONFIG', payload: { symbols } })
            }
            wordCount={passphraseConfig.wordCount}
            onWordCountChange={(wordCount) =>
              dispatch({ type: 'UPDATE_PASSPHRASE_CONFIG', payload: { wordCount } })
            }
            separator={passphraseConfig.separator}
            onSeparatorChange={(separator) =>
              dispatch({ type: 'UPDATE_PASSPHRASE_CONFIG', payload: { separator } })
            }
          />
        </div>
      )}

      {tab === 'check' && (
        <BreachChecker initialPassword="" />
      )}
    </div>
  );
}
