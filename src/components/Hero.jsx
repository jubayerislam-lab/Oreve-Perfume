import React from 'react';
import { ArrowDown, Compass, Sparkles, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function Hero({ onOrderNow }) {
  const product = PRODUCTS[0];
  return (
    <section id="home" className="relative min-h-[96vh] lg:min-h-screen pt-32 lg:pt-36 pb-20 flex items-center overflow-hidden bg-[#FAF7F2] luxury-noise">
      
      {/* Cinematic Ambient Lighting - Warm Ivory & Champagne Halo */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[1100px] h-[700px] lg:h-[1100px] bg-gradient-to-tr from-[#E6D5B8]/30 via-[#F4EFE6]/50 to-[#C5A059]/12 rounded-full blur-[130px] pointer-events-none -z-0"></div>
      
      {/* Soft Architectural Rim Shadows */}
      <div className="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-[#C5A059]/8 rounded-full blur-[100px] pointer-events-none -z-0"></div>

      {/* Subtle Background Watermark Typography */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden 2xl:block select-none pointer-events-none text-right z-0 opacity-15">
        <span className="font-serif text-[170px] leading-none text-[#121110] font-extralight tracking-widest block">
          OREVÉ
        </span>
        <span className="text-[12px] uppercase tracking-[0.5em] text-[#C5A059] font-sans block pr-3">
          HAUTE PARFUMERIE · PARIS
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: High-Fashion Headline & Editorial Details (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-9">
            
            {/* Top Brand Tagline Accent */}
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#C5A059]"></span>
              <span className="text-[11px] lg:text-[12px] uppercase tracking-[0.35em] text-[#9E7D3B] font-medium font-sans">
                The Art of Your Presence
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-[86px] font-light leading-[1.03] tracking-tight text-[#121110]">
                LEAVE A <br />
                <span className="italic font-normal font-serif text-[#121110]">
                  LASTING{' '}
                </span>
                <span className="gold-gradient-text font-serif italic font-normal">
                  IMPRESSION.
                </span>
              </h1>
            </div>

            {/* Subheadline & Editorial Narrative */}
            <p className="font-sans text-base sm:text-lg text-[#78716A] font-light max-w-lg leading-relaxed">
              An unforgettable fragrance. A presence that speaks before you do. Handcrafted with rare Grasse absolutes, warm amber, and golden woods for quiet, enduring distinction.
            </p>

            {/* Perfume Specifications - Pure Details */}
            <div className="p-5 bg-[#F4EFE6]/70 border-l-2 border-[#C5A059] border-y border-r border-[#C5A059]/15 shadow-sm space-y-3 max-w-lg">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-[#EFE9DE]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#78716A]">Flacon In Focus:</span>
                <span className="font-serif text-sm text-[#121110] font-medium">OREVÉ NO. 01 — Amber & Woods</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-[11px] font-sans">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#78716A] block">Type</span>
                  <span className="font-serif text-xs text-[#121110]">Eau de Parfum</span>
                </div>
                <div className="border-l border-[#EFE9DE] pl-3">
                  <span className="text-[9px] uppercase tracking-wider text-[#78716A] block">Volume</span>
                  <span className="font-serif text-xs text-[#121110]">100ml / 3.4 oz</span>
                </div>
                <div className="border-l border-[#EFE9DE] pl-3">
                  <span className="text-[9px] uppercase tracking-wider text-[#78716A] block">Valuation</span>
                  <span className="font-serif text-xs text-[#C5A059] font-semibold">৳3,490</span>
                </div>
              </div>
            </div>

            {/* Action Buttons with Buy Now / Order Now */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onOrderNow && onOrderNow(product)}
                className="px-8 py-4 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 flex items-center justify-center gap-3 border border-[#121110] hover:border-[#C5A059] shadow-lg hover:shadow-2xl group cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>Order Now · {product.formattedPrice}</span>
              </button>

              <a
                href="#collection"
                className="px-8 py-4 bg-transparent text-[#121110] hover:text-[#9E7D3B] hover:bg-[#EFE9DE]/60 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 flex items-center justify-center gap-2 border border-[#121110]/20 hover:border-[#C5A059]"
              >
                <span>Explore The Collection</span>
                <ArrowDown size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Hallmark Details */}
            <div className="pt-6 border-t border-[#EFE9DE] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="font-serif text-2xl lg:text-3xl text-[#121110] block font-light">18h+</span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A]">Persistent Sillage</span>
              </div>
              <div className="border-l border-[#EFE9DE] pl-4">
                <span className="font-serif text-2xl lg:text-3xl text-[#121110] block font-light">24%</span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A]">Extrait Concentration</span>
              </div>
              <div className="border-l border-[#EFE9DE] pl-4">
                <span className="font-serif text-2xl lg:text-3xl text-[#121110] block font-light">Grasse</span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A]">Botanical Origin</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dramatic, Large Perfume Bottle Composition (6 cols) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Dramatic Outer Framing with Gallery Corner Accents */}
            <div className="relative w-full max-w-[520px]">
              
              {/* Soft Ambient Cinematic Glow behind bottle */}
              <div className="absolute -inset-6 bg-gradient-to-b from-[#C5A059]/20 via-[#E6D5B8]/30 to-[#121110]/5 blur-2xl rounded-full transform scale-95 pointer-events-none"></div>

              {/* Architectural Gold Hairline Offset Frame */}
              <div className="absolute -inset-3.5 border border-[#C5A059]/40 translate-x-3 translate-y-3 pointer-events-none hidden sm:block"></div>

              {/* Main Dramatic Flacon Canvas */}
              <div className="relative bg-[#EFE9DE] p-3 sm:p-4 shadow-[0_30px_70px_rgba(0,0,0,0.12)] border border-[#C5A059]/30 overflow-hidden group">
                
                {/* Large, Tall High-Fashion Aspect Ratio */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#FAF7F2]">
                  <img
                    src="/images/oreve-01.jpg"
                    alt="OREVÉ NO. 01 — Flacon Sculpture in Travertine and Amber"
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-106"
                    loading="eager"
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/50 via-transparent to-black/10 opacity-60 pointer-events-none"></div>

                  {/* Top Editorial Floating Hallmarks */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                    <span className="bg-[#121110]/85 backdrop-blur-md px-3.5 py-1.5 border border-[#C5A059]/40 text-[#E6D5B8] text-[9.5px] tracking-[0.3em] uppercase font-sans">
                      FLACON N° 01
                    </span>
                    <span className="bg-[#FAF7F2]/90 backdrop-blur-md px-3 py-1.5 border border-[#C5A059]/30 text-[#121110] text-[9.5px] tracking-[0.2em] uppercase font-serif italic">
                      Private Edition
                    </span>
                  </div>

                  {/* Bottom Editorial Caption Plaque */}
                  <div className="absolute bottom-5 left-5 right-5 bg-[#FAF7F2]/95 backdrop-blur-md p-5 border border-[#C5A059]/30 shadow-xl">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFE9DE]">
                      <div>
                        <h2 className="font-serif text-2xl text-[#121110] tracking-wide">OREVÉ NO. 01</h2>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] block font-medium">
                          Amber & Woods · Eau de Parfum
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-serif text-2xl font-medium text-[#121110] block">৳3,490</span>
                        <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A]">100ml / 3.4 oz</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#EFE9DE]">
                      <p className="font-serif text-xs italic text-[#78716A] leading-relaxed pr-2">
                        "Travertine stone, amber crystal, & sacred Mysore sandalwood."
                      </p>
                      <button
                        onClick={() => onOrderNow && onOrderNow(product)}
                        className="px-4 py-2 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[9.5px] uppercase tracking-[0.2em] font-medium transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag size={12} />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating Artistic Hallmark Seal */}
              <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-3.5 bg-[#121110] text-[#FAF7F2] px-5 py-3.5 border border-[#C5A059]/40 shadow-2xl">
                <Sparkles size={16} className="text-[#C5A059]" />
                <div>
                  <span className="text-[8.5px] uppercase tracking-[0.3em] text-[#C5A059] block">Artisanal Sculpture</span>
                  <span className="text-xs font-serif tracking-wider text-[#E6D5B8]">Natural Travertine & Organic Pebble Cap</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
