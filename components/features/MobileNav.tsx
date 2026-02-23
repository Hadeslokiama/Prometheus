'use client';

import { useState } from 'react';
import { Flame, Menu, X } from 'lucide-react';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#generator', label: 'Generator' },
    { href: '#security', label: 'Security' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-zinc-800/60 relative">
      <div className="flex items-center gap-2">
        <Flame className="w-6 h-6 text-red-500" />
        <span className="font-bold text-lg tracking-tight">Prometheus</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Dropdown menu - positioned below nav, not full screen */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 mr-4 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl z-50 md:hidden overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
            <span className="font-semibold text-sm text-white">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="py-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-left"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
