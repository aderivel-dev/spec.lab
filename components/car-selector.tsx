'use client';

import React, { useState } from 'react';

const cars = [
  { id: 'g80', name: 'BMW G80 M3' },
  { id: 'r35', name: 'Nissan R35 GT-R' },
  { id: 'mustang', name: 'Ford Mustang' },
  { id: 'supra', name: 'Toyota Supra' },
  { id: 'model3', name: 'Tesla Model 3' }
];

function CarCard({ name, selected }: { name: string; selected: boolean }) {
  return (
    <div
      className={
        'min-w-[260px] sm:min-w-[300px] rounded-sm2 overflow-hidden bg-gradient-to-b from-graphite-800 to-graphite-700 ring-1 shadow-panel transition ' +
        (selected ? 'ring-performance-red/70 shadow-redGlow' : 'ring-white/12 hover:ring-performance-red/35 hover:shadow-redGlowSoft')
      }
    >
      <div className="relative h-36">
        <div className="absolute inset-0 bg-carbon" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-transparent" />
        {/* Image placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-[10px] tracking-[0.26em] text-white/40" >
            CAR IMAGE PLACEHOLDER
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="px-5 py-4">
        <div className="text-sm tracking-[0.14em] uppercase text-white/90" >
          {name}
        </div>
        <div className="mt-2 text-xs text-white/55">Select platform to load fitment and parts.</div>
      </div>
    </div>
  );
}

export default function CarSelector() {
  const [selected, setSelected] = useState(cars[0].id);

  return (
    <section id="cars" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-graphite-900 to-ink" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[0.12em] uppercase" >
              SELECT YOUR CAR AND START BUILDING
            </h2>
            <p className="mt-3 text-sm text-white/65">Pick a platform. The configurator is ready.</p>
          </div>
          <a
            href="#configurator"
            className="hidden md:inline-flex text-xs tracking-[0.22em] text-white/60 hover:text-white transition"
            
          >
            GO TO CONFIGURATOR
          </a>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-2">
          {cars.map((car) => (
            <button key={car.id} onClick={() => setSelected(car.id)} className="text-left">
              <CarCard name={car.name} selected={car.id === selected} />
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-sm2 bg-graphite-900/25 ring-1 ring-white/10 px-5 py-4">
          <div className="text-[10px] tracking-[0.26em] text-white/45" >
            SELECTED PLATFORM
          </div>
          <div className="mt-2 text-sm text-white/80">
            {cars.find((c) => c.id === selected)?.name}
          </div>
        </div>
      </div>
    </section>
  );
}
