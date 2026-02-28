import { RedButton } from './ui';

function CarSilhouette() {
  return (
    <svg viewBox="0 0 960 420" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="carMetal" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(232,233,237,0.10)" />
          <stop offset="0.5" stopColor="rgba(232,233,237,0.22)" />
          <stop offset="1" stopColor="rgba(232,233,237,0.08)" />
        </linearGradient>
        <linearGradient id="carShadow" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(0,0,0,0.0)" />
          <stop offset="0.45" stopColor="rgba(0,0,0,0.35)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.0)" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0.88  0 1 0 0 0.02  0 0 1 0 0.0  0 0 0 0.35 0"
            result="redGlow"
          />
          <feMerge>
            <feMergeNode in="redGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ground reflection */}
      <ellipse cx="520" cy="346" rx="360" ry="26" fill="rgba(255,255,255,0.06)" />
      <ellipse cx="520" cy="354" rx="400" ry="40" fill="url(#carShadow)" opacity="0.9" />

      {/* Car body */}
      <path
        d="M140 270c20-58 62-104 120-128 76-31 176-38 280-18 40 8 76 24 104 52l46 46h92c30 0 54 24 54 54v24H140v-30c0-0 0-0 0 0z"
        fill="url(#carMetal)"
        stroke="rgba(232,233,237,0.16)"
        strokeWidth="2"
      />
      <path
        d="M292 152c64-24 144-28 232-10 30 6 56 18 76 38l38 40H324l-32-68z"
        fill="rgba(232,233,237,0.06)"
        stroke="rgba(232,233,237,0.14)"
        strokeWidth="2"
      />

      {/* Red accent line */}
      <path
        d="M172 260c88-50 192-66 312-46 54 9 98 30 130 58"
        fill="none"
        stroke="rgba(225,6,0,0.55)"
        strokeWidth="3"
        filter="url(#glow)"
        strokeLinecap="round"
      />

      {/* Wheels */}
      <g>
        <circle cx="298" cy="304" r="56" fill="rgba(0,0,0,0.55)" stroke="rgba(232,233,237,0.14)" strokeWidth="2" />
        <circle cx="298" cy="304" r="40" fill="rgba(0,0,0,0.25)" stroke="rgba(225,6,0,0.35)" strokeWidth="2" />
        <circle cx="298" cy="304" r="8" fill="rgba(232,233,237,0.20)" />
      </g>
      <g>
        <circle cx="674" cy="304" r="56" fill="rgba(0,0,0,0.55)" stroke="rgba(232,233,237,0.14)" strokeWidth="2" />
        <circle cx="674" cy="304" r="40" fill="rgba(0,0,0,0.25)" stroke="rgba(225,6,0,0.35)" strokeWidth="2" />
        <circle cx="674" cy="304" r="8" fill="rgba(232,233,237,0.20)" />
      </g>

      {/* Bronze wheel hint */}
      <path
        d="M298 264c14 10 22 24 22 40s-8 30-22 40"
        stroke="rgba(205,160,80,0.55)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M674 264c14 10 22 24 22 40s-8 30-22 40"
        stroke="rgba(205,160,80,0.55)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-carbon red-streaks" />
      <div className="absolute inset-0 bg-gradient-to-b from-graphite-800 to-ink" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-3 rounded-sm2 bg-graphite-900/40 ring-1 ring-white/10 px-4 py-2 mb-6">
              <span className="h-2 w-2 rounded-full bg-performance-red shadow-redGlowSoft animate-pulse" />
              <span className="text-xs tracking-[0.22em] text-white/65" >
                PREMIUM PERFORMANCE LAB
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] uppercase"
              style={{ letterSpacing: '' }}
            >
              AFTERMARKET CAR MODDING
              <br />
              TAKEN TO THE <span className="text-performance-red drop-shadow-[0_0_18px_rgba(225,6,0,0.22)]">NEXT LEVEL</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/70 max-w-xl">
              Visualize. Customize. Build with confidence.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <a href="#configurator">
                <RedButton>START BUILDING</RedButton>
              </a>
              <a
                href="#cars"
                className="text-xs tracking-[0.22em] text-white/70 hover:text-white transition"
                
              >
                SELECT YOUR PLATFORM
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              {[
                { k: '3D', v: 'Viewer Ready' },
                { k: 'OEM+', v: 'Fitment Focused' },
                { k: 'LAB', v: 'Engineered Builds' }
              ].map((s) => (
                <div key={s.k} className="rounded-sm2 bg-graphite-900/30 ring-1 ring-white/10 px-4 py-4 shadow-panel">
                  <div className="text-performance-red text-sm tracking-[0.28em]" >
                    {s.k}
                  </div>
                  <div className="mt-2 text-xs text-white/65 tracking-wide">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-performance-red/10 blur-2xl opacity-60" />
            <div className="relative rounded-sm2 bg-gradient-to-b from-graphite-800 to-graphite-700 ring-1 ring-white/12 shadow-panel overflow-hidden">
              <div className="absolute inset-0 bg-carbon" />
              <div className="absolute inset-x-0 top-0 h-[2px] bg-performance-red/70 shadow-redGlowSoft" />
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="text-xs tracking-[0.22em] text-white/65" >
                    G80-STYLE PERFORMANCE SEDAN
                  </div>
                  <div className="text-[10px] tracking-[0.26em] text-white/45">3D RENDER PLACEHOLDER</div>
                </div>
                <div className="mt-5">
                  <CarSilhouette />
                </div>
              </div>
              <div className="h-10 bg-gradient-to-r from-transparent via-performance-red/20 to-transparent" />
            </div>

            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-performance-red/12 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
