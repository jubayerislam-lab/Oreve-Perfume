import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';

export default function Navbar({ onOrderNow }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collection', href: '#collection' },
    { name: 'The Flacon', href: '#flagship' },
    { name: 'Olfactory Notes', href: '#notes' },
    { name: 'The Maison', href: '#story' },
    { name: 'Craftsmanship', href: '#craftsmanship' },
  ];

  return (
    <>
      {/* Top Luxury Hallmark Bar */}
      <div className="bg-[#121110] text-[#E6D5B8] py-2 px-6 text-center text-[10px] sm:text-[11px] tracking-[0.3em] uppercase font-sans border-b border-[#C5A059]/20 flex items-center justify-center gap-3">
        <span className="w-1 h-1 rounded-full bg-[#C5A059]"></span>
        <span>Maison De Haute Parfumerie · Paris · Private Reserves</span>
        <span className="hidden md:inline text-[#C5A059]/40">❖</span>
        <span className="hidden md:inline text-[#C5A059] font-serif italic tracking-wider">The Art of Your Presence</span>
      </div>

      {/* Main Navigation */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-700 ${
          isScrolled
            ? 'top-0 bg-[#FAF7F2]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.04)] border-b border-[#C5A059]/25 py-4'
            : 'top-[31px] bg-transparent py-6 lg:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Left: Desktop Nav Links (First 2) */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.slice(0, 2).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#1E1B18]/80 hover:text-[#C5A059] transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Left Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 -ml-2 text-[#1E1B18] hover:text-[#C5A059] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Center: Monogram & Brand Logo */}
          <a href="#home" className="flex flex-col items-center group">
            <span className="font-serif text-2xl sm:text-3xl lg:text-[32px] tracking-[0.25em] font-light text-[#121110] group-hover:text-[#9E7D3B] transition-colors leading-none">
              OREVÉ
            </span>
            <span className="text-[8.5px] uppercase tracking-[0.45em] text-[#C5A059] font-medium mt-1">
              PARFUM · PARIS
            </span>
          </a>

          {/* Right: Desktop Nav Links (Remaining 3) & Consultation CTA */}
          <div className="hidden lg:flex items-center gap-9">
            <nav className="flex items-center gap-9">
              {navLinks.slice(2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#1E1B18]/80 hover:text-[#C5A059] transition-colors relative group py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            <button
              onClick={() => onOrderNow && onOrderNow()}
              className="inline-flex items-center gap-2 px-5 py-2 text-[10px] uppercase tracking-[0.24em] font-medium bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] border border-[#C5A059]/60 hover:border-[#C5A059] transition-all duration-300 shadow-sm cursor-pointer"
            >
              <ShoppingBag size={13} />
              <span>Order Now</span>
            </button>
          </div>

          {/* Mobile Right Action */}
          <div className="lg:hidden">
            <button
              onClick={() => onOrderNow && onOrderNow()}
              className="text-[9.5px] uppercase tracking-[0.2em] font-medium bg-[#121110] text-[#FAF7F2] px-3 py-1.5 border border-[#C5A059]/50"
            >
              Order Now
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="fixed inset-0 bg-[#121110]/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        ></div>

        <div
          className={`fixed top-0 left-0 bottom-0 w-[82%] max-w-sm bg-[#FAF7F2] p-8 shadow-2xl flex flex-col justify-between transition-transform duration-500 ease-out z-10 border-r border-[#C5A059]/30 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#EFE9DE]">
              <div>
                <span className="font-serif text-2xl tracking-[0.22em] font-light text-[#121110]">
                  OREVÉ
                </span>
                <p className="text-[9px] uppercase tracking-[0.35em] text-[#C5A059]">PARFUM · PARIS</p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#1E1B18] hover:text-[#C5A059]"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-[0.08em] text-[#1E1B18] hover:text-[#C5A059] transition-colors py-1 flex items-center justify-between group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  <span className="text-[#C5A059] font-serif text-sm opacity-40">❖</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#EFE9DE] space-y-4">
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-4 bg-[#121110] text-[#FAF7F2] text-[11px] uppercase tracking-[0.25em] font-medium flex items-center justify-center gap-2 hover:bg-[#C5A059] hover:text-[#121110] transition-colors"
            >
              <span>Explore The Collection</span>
              <ArrowRight size={14} />
            </a>
            <div className="text-center text-[10px] tracking-[0.25em] uppercase text-[#78716A] font-serif italic">
              "The Art of Your Presence"
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
