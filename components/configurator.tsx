'use client';

import React, { useMemo, useState } from 'react';
import { GhostButton, Icon, RedButton } from './ui';

type Category = 'Wheels' | 'Aero' | 'Exhaust' | 'Suspension';

const categories: { key: Category; icon: Parameters<typeof Icon>[0]['name'] }[] = [
  { key: 'Wheels', icon: 'wheel' },
  { key: 'Aero', icon: 'aero' },
  { key: 'Exhaust', icon: 'exhaust' },
  { key: 'Suspension', icon: 'suspension' }
];

const wheelOptions = [
  { id: 'w1', name: 'BC Forged RZ', price: 4890 },
  { id: 'w2', name: 'BBS FI-R', price: 7420 },
  { id: 'w3', name: 'Vossen EVO-3R', price: 5360 },
  { id: 'w4', name: 'VOLK TE37', price: 5980 }
];

const aeroOptions = [
  { id: 'a1', name: 'Carbon Front Lip', price: 1290 },
  { id: 'a2', name: 'Carbon Side Skirts', price: 1690 },
  { id: 'a3', name: 'Carbon Rear Diffuser', price: 1890 }
];

const exhaustOptions = [
  { id: 'e1', name: 'Valved Cat-Back', price: 3190 },
  { id: 'e2', name: 'Mid-Pipe', price: 990 },
  { id: 'e3', name: 'Titanium Tips', price: 420 }
];

const suspensionOptions = [
  { id: 's1', name: 'Coilovers', price: 2790 },
  { id: 's2', name: 'Camber Plates', price: 420 },
  { id: 's3', name: 'Sway Bars', price: 690 }
];

function currency(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export default function Configurator() {
  const [active, setActive] = useState<Category>('Wheels');
  const [selected, setSelected] = useState<{ Wheels?: string; Aero?: string; Exhaust?: string; Suspension?: string }>(
    {
      Wheels: wheelOptions[0].id,
      Aero: aeroOptions[0].id,
      Exhaust: exhaustOptions[0].id,
      Suspension: suspensionOptions[0].id
    }
  );

  const optionsByCategory = useMemo(() => {
    return {
      Wheels: wheelOptions,
      Aero: aeroOptions,
      Exhaust: exhaustOptions,
      Suspension: suspensionOptions
    } as const;
  }, []);

  const chosen = useMemo(() => {
    const wheels = wheelOptions.find((x) => x.id === selected.Wheels);
    const aero = aeroOptions.find((x) => x.id === selected.Aero);
    const exhaust = exhaustOptions.find((x) => x.id === selected.Exhaust);
    const suspension = suspensionOptions.find((x) => x.id === selected.Suspension);
    const list = [
      { label: 'Wheels', item: wheels },
      { label: 'Aero', item: aero },
      { label: 'Exhaust', item: exhaust },
      { label: 'Suspension', item: suspension }
    ].filter((x) => !!x.item) as { label: string; item: { name: string; price: number } }[];

    const total = list.reduce((sum, x) => sum + x.item.price, 0);
    return { list, total };
  }, [selected]);

  const activeOptions = optionsByCategory[active];
  const isMobile = false; // placeholder for future responsive logic

  return (
    <section id="configurator" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-ink to-graphite-900" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[0.12em] uppercase" >
              CONFIGURATOR
            </h2>
            <p className="mt-3 text-sm text-white/65 max-w-2xl">
              Modular components. Clean UI. A build experience that feels engineered.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.24em] text-white/45">
            3D VIEWER PLACEHOLDER INCLUDED
          </div>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr_320px] gap-6">
          {/* Sidebar */}
          <aside className="rounded-sm2 bg-gradient-to-b from-graphite-800 to-graphite-700 ring-1 ring-white/12 shadow-panel overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10">
              <div className="text-xs tracking-[0.22em] text-white/65" >
                CATEGORIES
              </div>
            </div>
            <div className="p-2">
              {categories.map((c) => {
                const isActive = c.key === active;
                return (
                  <button
                    key={c.key}
                    onClick={() => setActive(c.key)}
                    className={
                      'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-sm2 transition ' +
                      (isActive
                        ? 'bg-graphite-900/40 ring-1 ring-performance-red/55 shadow-redGlowSoft'
                        : 'hover:bg-graphite-900/25 ring-1 ring-transparent hover:ring-white/10')
                    }
                  >
                    <span className="flex items-center gap-3">
                      <span className={isActive ? 'text-performance-red' : 'text-white/75'}>
                        <Icon name={c.icon} />
                      </span>
                      <span
                        className={(isActive ? 'text-white' : 'text-white/75') + ' text-xs tracking-[0.18em] uppercase'}
                        
                      >
                        {c.key}
                      </span>
                    </span>
                    <span className={isActive ? 'h-2 w-2 rounded-full bg-performance-red shadow-redGlowSoft' : 'h-2 w-2 rounded-full bg-white/15'} />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Viewer */}
          <div className="rounded-sm2 bg-gradient-to-b from-graphite-800 to-graphite-700 ring-1 ring-white/12 shadow-panel overflow-hidden relative">
            <div className="absolute inset-0 bg-carbon" />
            <div className="relative px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="text-xs tracking-[0.22em] text-white/65" >
                3D VIEWER
              </div>
              <div className="text-[10px] tracking-[0.24em] text-white/45">
                {active.toUpperCase()} SELECTION
              </div>
            </div>

            <div className="relative p-6">
              {/* Placeholder stage */}
              <div className="h-[360px] sm:h-[420px] rounded-sm2 bg-black/35 ring-1 ring-white/10 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-xs tracking-[0.28em] text-white/55" >
                      3D VIEWER CONTAINER
                    </div>
                    <div className="mt-2 text-sm text-white/55 max-w-xs">
                      Plug your Three.js or product viewer here.
                    </div>
                  </div>
                </div>

                {/* Reflective floor */}
                <div className="absolute inset-x-0 bottom-0 h-24 opacity-70" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.08), rgba(255,255,255,0.00))' }} />
              </div>

              {/* Bottom carousel (options) */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] tracking-[0.24em] text-white/45" >
                    OPTIONS
                  </div>
                  <div className="text-[10px] tracking-[0.24em] text-white/35">SCROLL</div>
                </div>
                <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
                  {activeOptions.map((opt) => {
                    const isSelected = selected[active] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelected((s) => ({ ...s, [active]: opt.id }))}
                        className={
                          'min-w-[220px] rounded-sm2 p-4 text-left transition ' +
                          (isSelected
                            ? 'bg-graphite-900/45 ring-1 ring-performance-red/60 shadow-redGlow'
                            : 'bg-graphite-900/20 ring-1 ring-white/10 hover:ring-performance-red/30 hover:shadow-redGlowSoft')
                        }
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-xs tracking-[0.18em] uppercase text-white/85" >
                              {opt.name}
                            </div>
                            <div className="mt-2 text-sm text-white/60">{currency(opt.price)}</div>
                          </div>
                          <span className={isSelected ? 'h-2 w-2 rounded-full bg-performance-red shadow-redGlowSoft animate-pulse' : 'h-2 w-2 rounded-full bg-white/12'} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="rounded-sm2 bg-gradient-to-b from-graphite-800 to-graphite-700 ring-1 ring-performance-red/25 shadow-panel overflow-hidden relative">
            <div className="absolute -inset-6 bg-performance-red/10 blur-2xl opacity-60" />
            <div className="relative px-6 py-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="text-xs tracking-[0.22em] text-white/65" >
                  BUILD SUMMARY
                </div>
                <div className="text-xs text-white/70" style={{ letterSpacing: '' }}>
                  {currency(chosen.total)}
                </div>
              </div>
            </div>

            <div className="relative p-6">
              <div className="space-y-4">
                {chosen.list.map((row) => (
                  <div key={row.label} className="rounded-sm2 bg-graphite-900/25 ring-1 ring-white/10 px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[10px] tracking-[0.26em] text-white/45 uppercase" >
                          {row.label}
                        </div>
                        <div className="mt-2 text-sm text-white/80">{row.item.name}</div>
                      </div>
                      <div className="text-sm text-white/65">{currency(row.item.price)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-3">
                <RedButton className="w-full">CHECKOUT</RedButton>
                <GhostButton className="w-full">
                  <Icon name="share" />
                  SHARE BUILD
                </GhostButton>
              </div>

              <div className="mt-6 text-[10px] text-white/40 tracking-[0.24em]" >
                MOBILE: SUMMARY PANEL CAN COLLAPSE
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
