import React from 'react';
import { PRODUCTS } from '../data/products';
import { Eye, Sparkles, Droplets, Clock, Compass, ShoppingBag } from 'lucide-react';

export default function Collection({ onOpenDetails, onOrderNow }) {
  return (
    <section id="collection" className="py-28 lg:py-40 bg-[#FAF7F2] relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-tr from-[#E6D5B8]/20 via-transparent to-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-24 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#C5A059]"></span>
              <span className="text-[11px] uppercase tracking-[0.35em] text-[#9E7D3B] font-medium font-sans">
                Haute Parfumerie Editions
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#121110] tracking-tight">
              The Signature Collection
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-[#78716A] font-light leading-relaxed">
              Three master olfactory compositions. Each flacon houses an original universe crafted for presence, permanence, and poetry.
            </p>
          </div>

          <div className="text-left md:text-right pb-1">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#78716A] block">
              Pure Extrait Grade · 100ml / 3.4 oz
            </span>
            <span className="text-xs text-[#C5A059] font-serif italic">
              Crafted in limited seasonal allocations
            </span>
          </div>
        </div>

        {/* 3 Fragrance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {PRODUCTS.map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#FAF7F2] border border-[#C5A059]/25 hover:border-[#C5A059] transition-all duration-700 flex flex-col justify-between group shadow-[0_10px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] relative overflow-hidden"
            >
              
              {/* Top Image Showcase - Large, Dramatic Aspect Ratio */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE9DE]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-106"
                />

                {/* Soft Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/60 via-transparent to-black/10 opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>

                {/* Badge (Top Left) */}
                <div className="absolute top-4 left-4 bg-[#121110]/90 backdrop-blur-md text-[#E6D5B8] px-3.5 py-1 text-[9px] uppercase tracking-[0.25em] font-sans border border-[#C5A059]/30">
                  {item.badge}
                </div>

                {/* Series Identification (Top Right) */}
                <div className="absolute top-4 right-4 bg-[#FAF7F2]/90 backdrop-blur-md px-3 py-1 text-[9.5px] text-[#121110] font-serif italic border border-[#C5A059]/30">
                  Edition 0{idx + 1}
                </div>

                {/* Hover Reveal Actions: Order Now & View Dossier */}
                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex gap-2">
                  <button
                    onClick={() => onOrderNow && onOrderNow(item)}
                    className="flex-1 py-3 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[9.5px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-1.5 border border-[#C5A059]/40 shadow-xl cursor-pointer"
                  >
                    <ShoppingBag size={13} />
                    <span>Order Now</span>
                  </button>
                  <button
                    onClick={() => onOpenDetails(item)}
                    className="p-3 bg-[#FAF7F2]/95 text-[#121110] hover:bg-[#C5A059] hover:text-[#121110] transition-colors border border-[#C5A059]/40 shadow-xl cursor-pointer"
                    title="View Olfactory Dossier"
                  >
                    <Eye size={14} />
                  </button>
                </div>
              </div>

              {/* Card Bottom Content - Perfume Details & Order Button */}
              <div className="p-7 lg:p-8 flex flex-col justify-between flex-1 bg-[#FAF7F2]">
                
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                      N° 0{idx + 1} · {item.type}
                    </span>
                    <span className="text-[10.5px] text-[#78716A] tracking-wider font-sans">
                      {item.volume.split('/')[0]}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl lg:text-3xl text-[#121110] font-light tracking-wide mb-1 group-hover:text-[#9E7D3B] transition-colors">
                    {item.name}
                  </h3>

                  <p className="font-serif text-sm italic text-[#78716A] mb-4">
                    {item.subtitle}
                  </p>

                  <p className="text-xs text-[#78716A] leading-relaxed line-clamp-3 font-light mb-6">
                    {item.description}
                  </p>

                  {/* Olfactory Accords Breakdown */}
                  <div className="space-y-2 pb-6 border-b border-[#EFE9DE]">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#78716A] block">
                      Prominent Accords:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.pyramid.base.slice(0, 3).map((baseNote) => (
                        <span
                          key={baseNote}
                          className="text-[10px] px-2.5 py-1 bg-[#F4EFE6] text-[#1E1B18] border border-[#C5A059]/20 font-sans"
                        >
                          {baseNote}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Character & Longevity Specs */}
                  <div className="py-4 grid grid-cols-2 gap-2 text-[10.5px] text-[#78716A] font-sans border-b border-[#EFE9DE]">
                    <div>
                      <span className="block text-[8.5px] uppercase tracking-wider text-[#9E7D3B]">Longevity</span>
                      <span className="text-[#121110] font-serif">{item.specs.longevity}</span>
                    </div>
                    <div>
                      <span className="block text-[8.5px] uppercase tracking-wider text-[#9E7D3B]">Character</span>
                      <span className="text-[#121110] font-serif truncate block">{item.specs.character}</span>
                    </div>
                  </div>
                </div>

                {/* Price and Order Now / Details Row */}
                <div className="pt-6 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#78716A] block">Valuation</span>
                    <span className="font-serif text-2xl font-medium text-[#121110]">{item.formattedPrice}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOrderNow && onOrderNow(item)}
                      className="px-4 py-2.5 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center gap-1.5 border border-[#121110] hover:border-[#C5A059] shadow-sm cursor-pointer"
                    >
                      <ShoppingBag size={12} />
                      <span>Order Now</span>
                    </button>

                    <button
                      onClick={() => onOpenDetails(item)}
                      className="p-2.5 bg-transparent hover:bg-[#EFE9DE] text-[#121110] text-[10px] uppercase tracking-[0.22em] font-medium transition-all duration-300 border border-[#121110]/20 hover:border-[#C5A059] cursor-pointer"
                      title="View Olfactory Profile"
                    >
                      <Eye size={13} />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
