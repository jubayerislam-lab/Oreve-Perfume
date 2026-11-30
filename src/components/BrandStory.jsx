import React from 'react';
import { ArrowRight, Sparkles, Feather } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="story" className="py-24 lg:py-36 bg-[#FAF7F2] relative overflow-hidden luxury-noise border-t border-[#EFE9DE]">
      
      {/* Background Subtle Typography */}
      <div className="absolute left-1/2 -translate-x-1/2 top-10 select-none pointer-events-none opacity-[0.03] text-center w-full">
        <span className="font-serif text-[180px] lg:text-[240px] leading-none text-[#121110] font-extralight block">
          HERITAGE
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Image Composition (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Backing decorative border */}
              <div className="absolute -inset-4 border border-[#C5A059]/30 translate-x-3 translate-y-3 pointer-events-none hidden sm:block"></div>

              {/* Main Image Container */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-[#EFE9DE] shadow-2xl group">
                <img
                  src="/images/oreve-03.jpg"
                  alt="OREVÉ Maison Editorial Perfume"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/50 via-transparent to-transparent opacity-50 pointer-events-none"></div>

                {/* Top floating stat badge */}
                <div className="absolute top-4 right-4 hidden sm:flex items-center gap-3 bg-[#121110]/90 backdrop-blur-md text-[#E6D5B8] p-3.5 border border-[#C5A059]/40 shadow-xl max-w-xs">
                  <Feather size={18} className="text-[#C5A059] shrink-0" />
                  <div className="text-[10px] font-sans leading-tight">
                    <span className="font-serif text-[#FAF7F2] text-xs block">Artisanal Extraction</span>
                    Hand-filtered in batches of 500 bottles.
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#FAF7F2]/90 backdrop-blur-md border border-[#C5A059]/30 text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] block font-medium">
                    The Paris Atelier & Grasse Sanctuary
                  </span>
                  <span className="font-serif text-sm text-[#121110] italic">
                    "Where light, shadow, and scent coalesce."
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Editorial Text & Philosophy (6 cols) */}
          <div className="lg:col-span-6 space-y-8 lg:pl-6">
            
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A059]"></span>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#9E7D3B] font-medium font-sans">
                The Philosophy
              </span>
            </div>

            {/* Exact Headline from prompt */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#121110] leading-[1.1] tracking-tight">
              MORE THAN <br />
              <span className="italic font-normal font-serif gold-gradient-text">
                A FRAGRANCE.
              </span>
            </h2>

            {/* Exact Text from prompt */}
            <blockquote className="font-serif text-xl sm:text-2xl text-[#121110] font-light leading-relaxed border-l-2 border-[#C5A059] pl-6 italic">
              "Some things are remembered without a word. OREVÉ was created for those who believe elegance is not about being seen — it is about being remembered."
            </blockquote>

            <div className="space-y-4 font-sans text-sm sm:text-base text-[#78716A] leading-relaxed font-light">
              <p>
                In an era dominated by fleeting impressions and loud gestures, OREVÉ champions the quiet revolution of nuance. Founded on the belief that a truly distinguished perfume should not announce its arrival, but instead remain an unforgettable memory long after you have departed.
              </p>
              <p>
                Each flacon is the culmination of six months of slow maturation, uniting ethically harvested botanicals from Grasse with rare resins from ancient Mediterranean groves. We do not mass-produce; we sculpt presence.
              </p>
            </div>

            {/* Founder Signoff & Seal */}
            <div className="pt-6 border-t border-[#EFE9DE] flex items-center justify-between">
              <div>
                <span className="font-serif text-2xl text-[#121110] italic block">Aurélie & Julien de Orevé</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">
                  Master Parfumeurs & Co-Founders
                </span>
              </div>
              <div className="w-12 h-12 rounded-full border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] font-serif text-lg bg-[#F4EFE6]">
                Ø
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
