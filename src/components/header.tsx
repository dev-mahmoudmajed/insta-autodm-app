export default function Header() {
  return (
    <header className="border-b border-slate-700/30 bg-slate-900/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-slate-900 font-bold text-sm">S</span>
          </div>
          <span className="text-white font-semibold text-lg">Slide</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <a href="#features" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
            Features
          </a>
          <a href="#pricing" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
            Pricing
          </a>
          <a href="#about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
            About
          </a>
        </nav>
      </div>
    </header>
  )
}
