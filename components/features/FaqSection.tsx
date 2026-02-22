'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const FAQ_ITEMS = [
  {
    question: 'How does the password generator work?',
    answer:
      "Our password generator uses the Web Crypto API's crypto.getRandomValues() function to generate cryptographically secure random passwords. This is far more secure than Math.random() and ensures true randomness for each generated password.",
  },
  {
    question: 'Is it safe to use an online password generator?',
    answer:
      'Yes — Prometheus generates passwords entirely in your browser using the Web Crypto API. No password data is ever sent to our servers. The generation happens locally on your device.',
  },
  {
    question: 'How does the breach checker work?',
    answer:
      'We use the Have I Been Pwned k-Anonymity model. Your password is hashed with SHA-1 in the browser, and only the first 5 characters of the hash are sent to our server. The server fetches all matching hashes from HIBP and matches the suffix locally — your full hash and plaintext password never leave your browser.',
  },
  {
    question: 'What makes a password strong?',
    answer:
      'A strong password is long (12+ characters), uses a mix of uppercase and lowercase letters, numbers, and symbols, and is unique to each account. Avoid dictionary words, personal information, and predictable patterns.',
  },
  {
    question: 'How often should I change my passwords?',
    answer:
      'Change passwords immediately if you suspect a breach or if a service you use reports a data breach. Otherwise, focus on using strong, unique passwords rather than changing them on a fixed schedule.',
  },
  {
    question: 'Should I use a password manager?',
    answer:
      'Yes. Password managers allow you to use strong, unique passwords for every account without having to memorize them. They are significantly more secure than reusing passwords or using weak, memorable ones.',
  },
  {
    question: 'What is two-factor authentication (2FA)?',
    answer:
      '2FA adds a second verification step beyond your password — typically a time-based code from an authenticator app. Even if your password is compromised, an attacker cannot access your account without the second factor.',
  },
  {
    question: 'Can I trust password strength meters?',
    answer:
      'Prometheus uses zxcvbn, a realistic password strength estimator that analyzes patterns, dictionary words, and common substitutions. It provides a more accurate assessment than simple character-count meters.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, index) => (
        <div
          key={index}
          className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-white hover:bg-zinc-800/50 transition-colors"
            aria-expanded={openIndex === index}
          >
            <span>{item.question}</span>
            <ChevronDown
              className={cn(
                'w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200',
                openIndex === index && 'rotate-180'
              )}
            />
          </button>
          {openIndex === index && (
            <div className="px-5 pb-4 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800">
              <p className="pt-3">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
