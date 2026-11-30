import React from 'react';
import { Sparkles, Eye, Droplet, Clock, Compass, Shield, Feather, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function FeaturedProduct({ onOpenDetails, onOrderNow }) {
  const product = PRODUCTS[0]; // OREVÉ NO. 01

  return (
    <section id="flagship" className="py-28 lg:py-36 bg-[#F4EFE6] relative overflow-hidden border-t border-[#EFE9DE]">
      
      {/* Ambient Lighting & Shadow Artistry */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-[#E6D5B8]/40 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#9E7D3B] font-medium font-sans">
              The Flagship Flacon
            </span>
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#121110] tracking-tight">
            Anatomy of an Icon
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#78716A] leading-relaxed font-light">
            An extraordinary convergence of geological texture, hand-blown crystal, and Grasse botanical absolutes.
          </p>
        </div>

        {/* Grand Editorial Showcase Card */}
        <div className="bg-[#FAF7F2] border border-[#C5A059]/30 shadow-[0_25px_60px_rgba(0,0,0,0.06)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Left Column: Dramatic Large Perfume Bottle Visual (6 cols) */}
          <div className="lg:col-span-6 relative bg-[#EFE9DE] p-8 lg:p-14 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#C5A059]/20">
            <div className="relative w-full max-w-md group">
              
              {/* Radial Lighting Highlight */}
              <div className="absolute inset-0 bg-radial from-[#FAF7F2] to-transparent opacity-90 rounded-full filter blur-xl transform scale-95 pointer-events-none"></div>

              {/* Large Product Flacon Artwork */}
              <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden shadow-2xl border border-[#C5A059]/30">
                <img
                  src={product.image}
                  alt="OREVÉ NO. 01 Luxury Flacon Detail"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-106"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/50 via-transparent to-transparent opacity-50 pointer-events-none"></div>

                <div className="absolute top-4 left-4 bg-[#121110]/90 backdrop-blur-sm text-[#E6D5B8] px-3.5 py-1 text-[9.5px] tracking-[0.25em] uppercase font-sans border border-[#C5A059]/30">
                  {product.badge}
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/90 backdrop-blur-md p-3 border border-[#C5A059]/20 text-center">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#78716A] font-sans">
                    Hand-Polished Limestone Base · Organic Stone Finial
                  </span>
                </div>
              </div>

              {/* Editorial Caption Footnote */}
              <div className="mt-4 flex items-center justify-between text-[11px] text-[#78716A] uppercase tracking-[0.2em] font-sans px-1">
                <span>Formula N° 01 / 180 Days Aged</span>
                <span>Grasse · France</span>
              </div>

            </div>
          </div>

          {/* Right Column: Pure Perfume Details & Olfactory Breakdown (6 cols) */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              
              {/* Title & Valuation */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10.5px] uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                    Signature Icon · Series I
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#121110] font-light tracking-wide">
                  {product.name}
                </h3>

                <p className="text-[12px] uppercase tracking-[0.25em] text-[#78716A] font-medium mt-1">
                  {product.subtitle} · {product.type}
                </p>
              </div>

              {/* Exact Price & Details Row */}
              <div className="flex items-baseline gap-6 pb-4 border-b border-[#EFE9DE]">
                <div>
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A] block">Valuation</span>
                  <span className="font-serif text-3xl sm:text-4xl font-medium text-[#121110]">
                    {product.formattedPrice}
                  </span>
                </div>
                <div className="border-l border-[#EFE9DE] pl-6">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#78716A] block">Presentation</span>
                  <span className="font-serif text-lg text-[#121110]">{product.volume}</span>
                </div>
                <div className="border-l border-[#EFE9DE] pl-6 hidden sm:block">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#C5A059] block font-medium">Concentration</span>
                  <span className="font-serif text-lg text-[#121110]">24% Extrait</span>
                </div>
              </div>

              {/* Exact Description from prompt */}
              <blockquote className="font-serif text-base sm:text-lg text-[#1E1B18]/90 leading-relaxed font-light italic border-l-2 border-[#C5A059] pl-5">
                "{product.description}"
              </blockquote>

              {/* Olfactory Architecture Summary */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-medium block">
                  Olfactory Pyramid Summary:
                </span>
                
                <div className="space-y-2 text-xs font-sans">
                  <div className="p-3 bg-[#F4EFE6]/70 border border-[#C5A059]/20 flex items-start gap-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7D3B] font-semibold w-16 shrink-0 mt-0.5">
                      Top
                    </span>
                    <span className="text-[#1E1B18]">Calabrian Bergamot, Sparkling Mandarin, Madagascar Pink Pepper</span>
                  </div>

                  <div className="p-3 bg-[#F4EFE6]/70 border border-[#C5A059]/20 flex items-start gap-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7D3B] font-semibold w-16 shrink-0 mt-0.5">
                      Heart
                    </span>
                    <span className="text-[#1E1B18]">French Rose de Mai, Night-Blooming Jasmine, Florentine Iris</span>
                  </div>

                  <div className="p-3 bg-[#F4EFE6]/70 border border-[#C5A059]/20 flex items-start gap-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7D3B] font-semibold w-16 shrink-0 mt-0.5">
                      Base
                    </span>
                    <span className="text-[#1E1B18]">Golden Amber, Mysore Sandalwood, Madagascar Vanilla Orchid</span>
                  </div>
                </div>
              </div>

              {/* Artisanal Craftsmanship Specs */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2 text-[#78716A]">
                  <Clock size={14} className="text-[#C5A059] shrink-0" />
                  <span>16 - 18h Intimate Sillage</span>
                </div>
                <div className="flex items-center gap-2 text-[#78716A]">
                  <Feather size={14} className="text-[#C5A059] shrink-0" />
                  <span>Handcrafted Sculpted Cap</span>
                </div>
                <div className="flex items-center gap-2 text-[#78716A]">
                  <Compass size={14} className="text-[#C5A059] shrink-0" />
                  <span>Macerated for 180 Days</span>
                </div>
                <div className="flex items-center gap-2 text-[#78716A]">
                  <Shield size={14} className="text-[#C5A059] shrink-0" />
                  <span>IFRA Certified Botanical Purity</span>
                </div>
              </div>

            </div>

            {/* Actions: Order Now / Buy Now & View Dossier */}
            <div className="pt-6 border-t border-[#EFE9DE] flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOrderNow && onOrderNow(product)}
                className="flex-1 py-4 bg-[#121110] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-[#121110] text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 flex items-center justify-center gap-2 border border-[#121110] hover:border-[#C5A059] shadow-lg cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>Order Now · {product.formattedPrice}</span>
              </button>

              <button
                onClick={() => onOpenDetails(product)}
                className="sm:px-6 py-4 bg-transparent text-[#121110] hover:bg-[#EFE9DE] text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-500 flex items-center justify-center gap-2 border border-[#121110]/25 hover:border-[#C5A059] cursor-pointer"
              >
                <Eye size={15} />
                <span>View Dossier</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
