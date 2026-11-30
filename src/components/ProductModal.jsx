import React from 'react';
import { X, Sparkles, Clock, Wind, Award, Droplets, Compass, Shield, ShoppingBag } from 'lucide-react';

export default function ProductModal({ product, isOpen, onClose, onOrderNow }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Dark Ambient Backdrop */}
      <div
        className="fixed inset-0 bg-[#121110]/85 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative bg-[#FAF7F2] max-w-4xl w-full border border-[#C5A059]/40 shadow-2xl overflow-hidden z-10">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-[#FAF7F2]/90 backdrop-blur-sm text-[#121110] hover:text-[#C5A059] border border-[#C5A059]/20 transition-colors"
            aria-label="Close dossier"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            
            {/* Left: Dramatic Large Bottle Visual (5 cols) */}
            <div className="md:col-span-5 relative bg-[#EFE9DE] p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#C5A059]/20">
              <div className="relative aspect-[3/4] w-full max-w-sm shadow-2xl border border-[#C5A059]/30 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-3 left-3 bg-[#121110]/90 text-[#E6D5B8] px-3 py-1 text-[9px] uppercase tracking-[0.25em] font-sans border border-[#C5A059]/30">
                  {product.badge}
                </div>
                <div className="absolute bottom-3 left-3 right-3 bg-[#FAF7F2]/90 backdrop-blur-sm p-2.5 text-center border border-[#C5A059]/20">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716A]">
                    {product.name} · {product.volume.split('/')[0]}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Pure Olfactory Profile & Perfume Details (7 cols) */}
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 max-h-[85vh] overflow-y-auto">
              
              <div className="space-y-4">
                
                {/* Brand & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                      Maison Orevé Paris · Monograph
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#121110] font-light">
                    {product.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#78716A] mt-0.5">
                    {product.subtitle} · {product.type}
                  </p>
                </div>

                {/* Price & Presentation Details */}
                <div className="flex items-baseline justify-between pb-4 border-b border-[#EFE9DE]">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#78716A] block">Valuation</span>
                    <span className="font-serif text-3xl font-medium text-[#121110]">
                      {product.formattedPrice}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#78716A] block">Concentration</span>
                    <span className="font-serif text-lg text-[#C5A059]">24% Extrait</span>
                  </div>
                </div>

                {/* Description */}
                <blockquote className="font-serif text-sm sm:text-base text-[#1E1B18]/90 leading-relaxed font-light italic border-l-2 border-[#C5A059] pl-4">
                  "{product.description}"
                </blockquote>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-2 gap-3 p-4 bg-[#F4EFE6] border border-[#C5A059]/20 text-xs font-sans">
                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-[#78716A] flex items-center gap-1">
                      <Clock size={12} className="text-[#C5A059]" />
                      Longevity:
                    </span>
                    <span className="font-serif text-sm text-[#121110]">{product.specs.longevity}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-[#78716A] flex items-center gap-1">
                      <Wind size={12} className="text-[#C5A059]" />
                      Sillage:
                    </span>
                    <span className="font-serif text-sm text-[#121110]">{product.specs.sillage}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-[#78716A] flex items-center gap-1">
                      <Sparkles size={12} className="text-[#C5A059]" />
                      Character:
                    </span>
                    <span className="font-serif text-sm text-[#121110]">{product.specs.character}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase tracking-wider text-[#78716A] flex items-center gap-1">
                      <Award size={12} className="text-[#C5A059]" />
                      Best Season:
                    </span>
                    <span className="font-serif text-sm text-[#121110]">{product.specs.season}</span>
                  </div>
                </div>

                {/* Olfactory Pyramid Breakdown */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-medium block">
                    Olfactory Architecture:
                  </span>
                  
                  <div className="space-y-2 text-xs font-sans">
                    <div className="p-3 bg-white border border-[#EFE9DE]">
                      <span className="text-[9.5px] uppercase tracking-wider text-[#9E7D3B] font-semibold block mb-0.5">
                        Top Notes (Opening Awakening)
                      </span>
                      <span className="font-serif text-sm text-[#121110]">{product.pyramid.top.join(' · ')}</span>
                    </div>

                    <div className="p-3 bg-white border border-[#EFE9DE]">
                      <span className="text-[9.5px] uppercase tracking-wider text-[#9E7D3B] font-semibold block mb-0.5">
                        Heart Notes (The Soul & Bouquet)
                      </span>
                      <span className="font-serif text-sm text-[#121110]">{product.pyramid.heart.join(' · ')}</span>
                    </div>

                    <div className="p-3 bg-white border border-[#EFE9DE]">
                      <span className="text-[9.5px] uppercase tracking-wider text-[#9E7D3B] font-semibold block mb-0.5">
                        Base Notes (The Lingering Dry-Down)
                      </span>
                      <span className="font-serif text-sm text-[#121110]">{product.pyramid.base.join(' · ')}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Dossier Footnote & Order Action */}
              <div className="pt-4 border-t border-[#EFE9DE] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[10.5px] text-[#78716A] flex items-center gap-2">
                  <Shield size={13} className="text-[#C5A059]" />
                  <span>Hand-Bottled at the Grasse Sanctuary</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      onClose();
                      if (onOrderNow) onOrderNow(product);
                    }}
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-1.5 border border-[#121110] hover:border-[#C5A059] cursor-pointer"
                  >
                    <ShoppingBag size={13} />
                    <span>Order Now · {product.formattedPrice}</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="px-4 py-2.5 bg-transparent hover:bg-[#EFE9DE] text-[#78716A] hover:text-[#121110] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors border border-[#121110]/20 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
