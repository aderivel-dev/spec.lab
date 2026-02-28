const brands = ['BBS', 'VOSSEN', 'BC FORGED', 'VOLK', 'KW'];

export default function Brands() {
  return (
    <section id="brands" className="relative py-16 sm:py-18">
      <div className="absolute inset-0 bg-carbon" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[0.12em] uppercase" >
            TOP AFTERMARKET BRANDS
          </h2>
          <p className="mt-3 text-sm text-white/60">White logos. Red energy on hover.</p>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((b) => (
            <div
              key={b}
              className="group rounded-sm2 bg-graphite-900/25 ring-1 ring-white/10 px-5 py-6 text-center transition hover:ring-performance-red/40 hover:shadow-redGlowSoft"
            >
              <div
                className="text-lg sm:text-xl font-semibold tracking-[0.20em] text-white/85 group-hover:text-performance-red transition"
                
              >
                {b}
              </div>
              <div className="mt-2 text-[10px] tracking-[0.24em] text-white/35">AUTHORIZED PARTNER</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
