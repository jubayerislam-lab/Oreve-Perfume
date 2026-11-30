import React from 'react';
import { TESTIMONIALS } from '../data/products';
import { Star, Quote, CheckCircle2, Sparkles } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 lg:py-36 bg-[#121110] text-[#FAF7F2] relative overflow-hidden dark-luxury-noise border-y border-[#C5A059]/20">
      
      {/* Ambient Champagne Glow Behind Cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E2C68A] font-medium font-sans">
              Critical Acclaim
            </span>
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF7F2] tracking-tight">
            Voices of Distinction
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#A39D93] leading-relaxed font-light max-w-xl mx-auto">
            Cherished by discerning collectors, connoisseurs, and tastemakers worldwide who understand the nuance of silent elegance.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E1B18]/90 border border-[#C5A059]/30 hover:border-[#C5A059] p-8 lg:p-10 shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between group relative"
            >
              
              {/* Subtle Corner Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
                <div className="absolute transform rotate-45 bg-[#C5A059]/10 text-center text-white font-semibold py-0.5 right-[-35px] top-[18px] w-[120px]"></div>
              </div>

              <div>
                {/* 5 Star Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1 text-[#C5A059]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={15} fill="#C5A059" className="text-[#C5A059]" />
                    ))}
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] flex items-center gap-1 font-sans">
                    <CheckCircle2 size={12} className="text-[#C5A059]" />
                    Verified Flacon
                  </span>
                </div>

                {/* Quote Icon */}
                <Quote size={28} className="text-[#C5A059]/30 mb-4" />

                {/* Review Text */}
                <p className="font-serif text-base sm:text-lg text-[#E6D5B8] leading-relaxed italic font-light mb-8">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-[#C5A059]/20">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-lg text-[#FAF7F2] font-normal tracking-wide">
                    {item.author}
                  </h3>
                  <span className="text-[11px] text-[#A39D93] font-light">{item.location}</span>
                </div>
                
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-medium mt-0.5">
                  {item.title}
                </p>

                <p className="text-[10px] text-[#A39D93]/70 font-sans mt-2 tracking-wider">
                  Selected: {item.scent}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Editorial Press Strip */}
        <div className="mt-20 pt-12 border-t border-[#C5A059]/20 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#A39D93] block mb-8">
            Featured In Esteemed Publications
          </span>
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="font-serif text-2xl tracking-[0.25em] text-[#FAF7F2]">VOGUE HAUTE</span>
            <span className="font-serif text-2xl tracking-[0.25em] text-[#FAF7F2]">L'OFFICIEL</span>
            <span className="font-serif text-2xl tracking-[0.25em] text-[#FAF7F2]">HARPER'S BAZAAR</span>
            <span className="font-serif text-2xl tracking-[0.25em] text-[#FAF7F2]">ELLE LUXE</span>
          </div>
        </div>

      </div>

    </section>
  );
}
