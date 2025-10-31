import { ShoppingBag, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-6 h-6 rounded-full bg-white" />
            <span className="text-white/90 group-hover:text-white transition-colors font-medium tracking-tight">Apple</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#design" className="text-white/70 hover:text-white transition-colors">Design</a>
            <a href="#audio" className="text-white/70 hover:text-white transition-colors">Audio</a>
            <a href="#support" className="text-white/70 hover:text-white transition-colors">Support</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-white/80 hover:text-white transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button className="md:hidden text-white/80 hover:text-white" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <div className="grid gap-2 text-sm">
              <a href="#features" className="text-white/80 hover:text-white py-2">Features</a>
              <a href="#design" className="text-white/80 hover:text-white py-2">Design</a>
              <a href="#audio" className="text-white/80 hover:text-white py-2">Audio</a>
              <a href="#support" className="text-white/80 hover:text-white py-2">Support</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
