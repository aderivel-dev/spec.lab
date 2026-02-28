'use client';

import React from 'react';
import { Icon, SpecLogo } from './ui';

const navItems = [
  { label: 'HOME', href: '#' },
  { label: 'BROWSE CARS', href: '#cars' },
  { label: 'PARTS', href: '#configurator' },
  { label: 'BRANDS', href: '#brands' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-ink/70 bg-ink/92">
      <div className="absolute inset-x-0 bottom-0 hairline opacity-90" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <SpecLogo />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-xs tracking-[0.22em] text-white/70 hover:text-white transition-colors"
                
              >
                <span>{item.label}</span>
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-performance-red shadow-redGlowSoft transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-sm2 bg-graphite-900/40 ring-1 ring-white/10 px-3 py-2 focus-within:ring-performance-red/55 focus-within:shadow-redGlowSoft transition">
              <span className="text-white/60"><Icon name="search" /></span>
              <input
                aria-label="Search"
                placeholder="Search"
                className="w-44 md:w-56 bg-transparent text-sm text-white/90 placeholder:text-white/35 outline-none"
              />
            </div>

            <button
              aria-label="User"
              className="rounded-sm2 p-2 ring-1 ring-white/10 hover:ring-performance-red/45 hover:shadow-redGlowSoft transition"
            >
              <span className="text-white/80"><Icon name="user" /></span>
            </button>

            <button
              aria-label="Cart"
              className="rounded-sm2 p-2 ring-1 ring-white/10 hover:ring-performance-red/45 hover:shadow-redGlowSoft transition"
            >
              <span className="text-white/80"><Icon name="cart" /></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
