export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070f]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#05070f]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-[0.18em]">GYROSPACE</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-[#8b98ad] md:flex">
          <a href="#experience" className="transition hover:text-white">Experience</a>
          <a href="#how" className="transition hover:text-white">How it works</a>
          <a href="#privacy" className="transition hover:text-white">Privacy</a>
        </div>
        <a href="#experience" className="btn-primary !px-5 !py-2.5 text-xs">Open workspace</a>
      </nav>
    </header>
  )
}
