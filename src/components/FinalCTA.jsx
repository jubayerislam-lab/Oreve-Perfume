import React from 'react';
import { ArrowDown, Compass, Sparkles, MapPin, Feather, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function FinalCTA({ onOrderNow }) {
  const product = PRODUCTS[0]; // OREVÉ NO. 01

  return (
    <section id="consultation" className="py-28 lg:py-40 bg-[#F4EFE6] relative overflow-hidden">
      
      {/* Ambient Champagne & Ivory Light Halos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[1000px] h-[700px] lg:h-[1000px] bg-gradient-to-r from-[#E6D5B8]/40 via-[#FDFBF7] to-[#C5A059]/15 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="bg-[#FAF7F2] border border-[#C5A059]/40 shadow-[0_25px_70px_rgba(0,0,0,0.06)] p-8 sm:p-14 lg:p-20 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Grand Campaign Typography & Details (7 cols) */}
            <div className="lg:col-span-7 space-y-9">
              
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A059]"></span>
                <span className="text-[11px] uppercase tracking-[0.35em] text-[#9E7D3B] font-medium font-sans">
                  The Final Chapter
                </span>
              </div>

              {/* Exact Headline from Prompt */}
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-[#121110] leading-[1.05] tracking-tight">
                YOUR SIGNATURE <br />
                <span className="italic font-normal font-serif gold-gradient-text">
                  SCENT AWAITS.
                </span>
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#78716A] font-light max-w-xl leading-relaxed">
                Step into a world where perfume transcends adornment and becomes your unforgettable presence. Experience OREVÉ NO. 01 in our signature presentation flacon with numbered batch certificate.
              </p>

              {/* Exact Price and Perfume Details Highlight */}
              <div className="p-6 bg-[#F4EFE6]/80 border-l-2 border-[#C5A059] border-y border-r border-[#C5A059]/20 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b border-[#EFE9DE]">
                  <div>
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A] block">
                      OREVÉ NO. 01 · Eau de Parfum
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-medium text-[#121110]">
                      {product.formattedPrice}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#C5A059] block font-medium">
                      Flacon Presentation
                    </span>
                    <span className="text-xs text-[#1E1B18] font-serif italic">
                      100ml / 3.4 FL. OZ. · Travertine Finial
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[11px] text-[#78716A] font-sans">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#9E7D3B] block">Concentration</span>
                    <span className="text-[#121110] font-serif">24% Pure Extrait</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#9E7D3B] block">Maceration</span>
                    <span className="text-[#121110] font-serif">180 Days in Vaults</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#9E7D3B] block">Presentation</span>
                    <span className="text-[#121110] font-serif">Embossed Coffret</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Order Now & Explore Collection */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => onOrderNow && onOrderNow(product)}
                  className="px-8 py-4 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 flex items-center justify-center gap-2.5 border border-[#121110] hover:border-[#C5A059] shadow-lg cursor-pointer"
                >
                  <ShoppingBag size={15} />
                  <span>Order Now · {product.formattedPrice}</span>
                </button>

                <a
                  href="#collection"
                  className="px-8 py-4 bg-transparent text-[#121110] hover:bg-[#EFE9DE] text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 flex items-center justify-center gap-2 border border-[#121110]/30 hover:border-[#C5A059]"
                >
                  <span>Explore The Full Collection</span>
                  <ArrowDown size={14} />
                </a>
              </div>

            </div>

            {/* Right Column: Dramatic Perfume Bottle Showcase (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE9DE] shadow-2xl border border-[#C5A059]/40 group">
                <img
                  src={product.image}
                  alt="OREVÉ NO. 01 Signature Scent Flacon"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-106"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/60 via-transparent to-transparent opacity-60 pointer-events-none"></div>

                <div className="absolute top-4 right-4 bg-[#121110]/90 backdrop-blur-md px-3.5 py-1.5 border border-[#C5A059]/40 text-[#E6D5B8] text-[9.5px] tracking-[0.25em] uppercase font-sans">
                  The Art of Your Presence
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-center space-y-2">
                  <div>
                    <span className="font-serif text-2xl text-[#FAF7F2] font-light tracking-wide block">
                      OREVÉ NO. 01
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#E2C68A] block mt-0.5">
                      Amber & Woods · 100ml
                    </span>
                    <span className="font-serif text-lg text-[#FAF7F2] font-medium block mt-1">
                      {product.formattedPrice}
                    </span>
                  </div>
                  <button
                    onClick={() => onOrderNow && onOrderNow(product)}
                    className="w-full py-2.5 bg-[#FAF7F2] text-[#121110] hover:bg-[#C5A059] hover:text-[#FAF7F2] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <ShoppingBag size={12} />
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
