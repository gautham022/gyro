export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> AI depth + gyroscope parallax
          </div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-gradient sm:text-6xl lg:text-7xl">
            Turn a photo into a depth world.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8b98ad] sm:text-lg">
            Upload a single image. GYROSPACE estimates depth, builds a layered 3D surface, and lets your phone's gyroscope — or your mouse — move through it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#experience" className="btn-primary">Create your experience</a>
            <a href="#how" className="btn-ghost">See how it works</a>
          </div>
          <div className="mt-10 flex items-center gap-8 text-xs text-[#8b98ad]">
            <div><span className="block text-lg font-semibold text-white">Local</span> inference</div>
            <div><span className="block text-lg font-semibold text-white">Zero</span> uploads required</div>
            <div><span className="block text-lg font-semibold text-white">iOS</span> + Android</div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 animate-pulse-soft rounded-full bg-primary/10 blur-3xl" />
          <div className="relative animate-float rounded-2xl border border-white/15 bg-white/[0.04] p-2 backdrop-blur">
            <div className="rounded-xl bg-[#0b0f1a] p-4">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#8b98ad]">
                <span>Live parallax</span>
                <span className="flex items-center gap-1.5 text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> active</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-lg">
                <HeroArt />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-[#8b98ad]">
                <div className="rounded-lg border border-white/10 px-3 py-2">Depth<br /><span className="text-white">estimated</span></div>
                <div className="rounded-lg border border-white/10 px-3 py-2">Motion<br /><span className="text-white">gyroscope</span></div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-full border border-white/15 bg-[#0b0f1a] px-4 py-2 text-xs text-white/80 shadow-xl">
            tilt to explore
          </div>
          <div className="absolute -right-3 -top-5 rounded-full border border-white/15 bg-[#0b0f1a] px-4 py-2 text-xs text-white/80 shadow-xl">
            drag to look
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroArt() {
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label="Abstract depth illustration">
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2b4a86" /><stop offset="100%" stopColor="#1b2a45" /></linearGradient>
        <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c5cff" stopOpacity="0.7" /><stop offset="100%" stopColor="#4f8cff" stopOpacity="0.1" /></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#a)" />
      <g opacity="0.9">
        <path d="M0 230 C90 160 170 250 260 190 S380 140 400 190V300H0Z" fill="url(#b)" />
        <ellipse cx="120" cy="140" rx="70" ry="50" fill="none" stroke="#9db4d0" strokeOpacity="0.35" strokeWidth="1.5" />
        <ellipse cx="260" cy="120" rx="50" ry="36" fill="none" stroke="#9db4d0" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="210" cy="175" r="26" fill="#05070f" opacity="0.7" />
        <path d="M40 260 L90 210 L140 260 Z" fill="#7c5cff" opacity="0.35" />
        <path d="M260 250 L320 200 L380 250 Z" fill="#4f8cff" opacity="0.3" />
      </g>
      <rect width="400" height="300" fill="url(#b)" opacity="0.25" />
    </svg>
  )
}
