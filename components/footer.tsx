import { SpecLogo } from './ui';

function SocialIcon({ name }: { name: 'x' | 'ig' | 'yt' }) {
  const common = 'w-5 h-5';
  if (name === 'x') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 3h4l3.2 4.5L18 3h3l-5.3 7.4L21 21h-4l-3.8-5.4L8 21H5l6-8.4L7 3Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === 'ig') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 16a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M17.5 6.6h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 8 16 12 10 16V8Z" fill="currentColor" />
      <path d="M21 12c0 4.97-4.03 9-9 9H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h5c4.97 0 9 4.03 9 9Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative">
      <div className="h-[2px] bg-performance-red/70 shadow-redGlowSoft" />
      <div className="bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <div className="flex justify-center mb-8">
            <SpecLogo compact />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="text-xs tracking-[0.22em] text-white/60 uppercase" >
                About
              </div>
              <p className="mt-3 text-sm text-white/55">
                SPEC.LAB is a premium performance configurator concept. Swap the placeholders with real parts, real fitment, and real 3D.
              </p>
            </div>

            <div>
              <div className="text-xs tracking-[0.22em] text-white/60 uppercase" >
                Contact
              </div>
              <ul className="mt-3 space-y-2 text-sm text-white/55">
                <li>hello@spec.lab</li>
                <li>Los Angeles, CA</li>
              </ul>
            </div>

            <div>
              <div className="text-xs tracking-[0.22em] text-white/60 uppercase" >
                Legal
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a className="text-white/55 hover:text-white transition" href="#">Privacy Policy</a></li>
                <li><a className="text-white/55 hover:text-white transition" href="#">Terms</a></li>
              </ul>
            </div>

            <div>
              <div className="text-xs tracking-[0.22em] text-white/60 uppercase" >
                Social
              </div>
              <div className="mt-3 flex items-center gap-3">
                {(['x', 'ig', 'yt'] as const).map((s) => (
                  <a
                    key={s}
                    href="#"
                    aria-label={s}
                    className="rounded-sm2 p-2 ring-1 ring-white/10 text-white/70 hover:text-white hover:ring-performance-red/45 hover:shadow-redGlowSoft transition"
                  >
                    <SocialIcon name={s} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-center text-[10px] tracking-[0.24em] text-white/35" >
            © {new Date().getFullYear()} SPEC.LAB. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
