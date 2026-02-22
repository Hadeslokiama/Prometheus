import { Metadata } from 'next';
import { Flame, Shield, Lock, Eye, KeyRound } from 'lucide-react';
import { PasswordApp } from '@/components/features/PasswordApp';
import { FaqSection } from '@/components/features/FaqSection';

export const metadata: Metadata = {
  title: 'Prometheus | Generate Secure Passwords & Check Breaches',
  description:
    'Generate secure, cryptographically random passwords and check if they have been breached using privacy-preserving k-Anonymity.',
};

const SECURITY_CARDS = [
  {
    icon: Shield,
    title: 'Password Complexity Matters',
    description:
      'Strong passwords use a mix of uppercase and lowercase letters, numbers, and symbols. The more complex your password, the harder it is for attackers to crack through brute force methods. Aim for at least 12 characters with varied character types.',
  },
  {
    icon: Lock,
    title: 'Unique Passwords for Every Account',
    description:
      'Never reuse passwords across multiple accounts. If one account is compromised, attackers will try the same credentials on other services. Use a password manager to securely store unique passwords for each of your accounts.',
  },
  {
    icon: Eye,
    title: 'Watch Out for Data Breaches',
    description:
      'Millions of passwords are exposed in data breaches every year. Regularly check if your passwords have been compromised and change them immediately if they appear in breach databases. Enable breach notifications when available.',
  },
  {
    icon: KeyRound,
    title: 'Enable Two-Factor Authentication',
    description:
      "2FA adds an extra layer of security beyond your password. Even if someone obtains your password, they won't be able to access your account without the second factor. Use authenticator apps rather than SMS when possible.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">

      <nav className="flex items-center justify-between px-8 py-4 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <Flame className="w-6 h-6 text-red-500" />
          <span className="font-bold text-lg tracking-tight">Prometheus</span>
        </div>
        <div className="flex items-center gap-8">
          <a
            href="#generator"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Generator
          </a>
          <a
            href="#security"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Security
          </a>
          <a
            href="#faq"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            FAQ
          </a>
        </div>
      </nav>

      <section id="generator" className="px-6 py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          Secure Password Generator &amp; Checker
        </h1>
        <p className="text-zinc-400 text-lg mb-14 max-w-xl mx-auto leading-relaxed">
          Create strong, random passwords and check if your existing passwords
          have been compromised in data breaches
        </p>
        <div className="max-w-2xl mx-auto">
          <PasswordApp />
        </div>
      </section>

      <section id="security" className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">
            Password &amp; Cybersecurity Best Practices
          </h2>
          <p className="text-zinc-400 text-center mb-12">
            Protect your digital identity with these essential security principles
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SECURITY_CARDS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 transition-all duration-200 hover:border-[#f30c13] cursor-default"
              >
                <Icon className="w-7 h-7 text-red-500 mb-4" />
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-400 text-center mb-12">
            Common questions about password security and our tools
          </p>
          <FaqSection />
        </div>
      </section>

      <footer className="border-t border-zinc-800/60 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame className="w-5 h-5 text-red-500" />
          <span className="font-bold tracking-tight">Prometheus</span>
        </div>
        <p className="text-zinc-500 text-sm">© 2026 Prometheus by Hadeslokiama</p>
      </footer>

    </div>
  );
}
