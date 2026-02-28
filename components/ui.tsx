import Link from 'next/link';
import React from 'react';

export function SpecLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2 select-none">
      <span
        className="font-semibold tracking-[0.22em] text-sm sm:text-base"
        
      >
        SPEC
      </span>
      <span className="relative inline-flex items-center">
        <span
          className="px-1.5 py-0.5 rounded-sm2 border border-performance-red/55 text-performance-red font-semibold tracking-[0.18em] text-sm sm:text-base"
          
        >
          LAB
        </span>
        <span className="absolute -inset-2 rounded-sm2 opacity-0 blur-md bg-performance-red/25 group-hover:opacity-100 transition-opacity" />
      </span>
      {!compact && (
        <span className="hidden md:inline-flex ml-2 text-xs text-white/55 tracking-[0.22em]">
          PERFORMANCE CONFIGURATOR
        </span>
      )}
    </Link>
  );
}

export function Icon({ name }: { name: 'user' | 'cart' | 'search' | 'wheel' | 'aero' | 'exhaust' | 'suspension' | 'share' }) {
  const common = 'w-5 h-5';
  switch (name) {
    case 'search':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10.5 19a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'user':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 12a4.25 4.25 0 1 0-4.25-4.25A4.25 4.25 0 0 0 12 12Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 21a7.5 7.5 0 0 1 15 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cart':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 7h15l-1.5 8.5H8L6 7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6 7 5 3H2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 21a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 9 21ZM18 21a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 18 21Z" fill="currentColor" />
        </svg>
      );
    case 'wheel':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 15.5a3.5 3.5 0 1 0-3.5-3.5 3.5 3.5 0 0 0 3.5 3.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 3v5M12 16v5M3 12h5M16 12h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'aero':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 15c5.5 0 7.5-6 18-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M3 18c8 0 10-9 18-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          <path d="M19.5 6.5 21 9l-2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'exhaust':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 14h10c2.5 0 4-1.5 4-4V7h4v10h-4v-3c0-2.5-1.5-4-4-4H3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6 10h3M6 18h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'suspension':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 3v6l6 6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15 3v6l-6 6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 9h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
        </svg>
      );
    case 'share':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 8a3 3 0 1 0-2.86-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 14a3 3 0 1 0 0-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 21a3 3 0 1 0-2.86-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8.5 11.5 15.5 8.5M8.5 12.5 15.5 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function RedButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={
        `btn-sheen relative inline-flex items-center justify-center gap-2 rounded-sm2 px-5 py-3 text-sm font-semibold tracking-[0.14em] uppercase ` +
        `bg-gradient-to-b from-performance-red to-[#A50400] ` +
        `shadow-[0_10px_28px_rgba(225,6,0,0.18)] ` +
        `transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(225,6,0,0.22)] active:translate-y-0 ` +
        (className ?? '')
      }
      
    >
      <span className="absolute inset-0 rounded-sm2 ring-1 ring-white/10" />
      <span className="relative">{children}</span>
    </button>
  );
}

export function GhostButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={
        `relative inline-flex items-center justify-center gap-2 rounded-sm2 px-5 py-3 text-sm font-semibold tracking-[0.14em] uppercase ` +
        `bg-white/0 text-white/90 ring-1 ring-white/12 hover:ring-performance-red/45 hover:text-white ` +
        `transition-all duration-200 hover:shadow-redGlowSoft ` +
        (className ?? '')
      }
      
    >
      {children}
    </button>
  );
}
