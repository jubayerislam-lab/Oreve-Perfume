import React from 'react';
import { BRAND_VALUES } from '../data/products';
import { Clock, Flower2, PackageCheck, Compass, Sparkles } from 'lucide-react';

export default function WhyOreve() {
  const iconMap = {
    '01': <Clock size={28} strokeWidth={1.3} className="text-[#C5A059]" />,
    '02': <Flower2 size={28} strokeWidth={1.3} className="text-[#C5A059]" />,
    '03': <PackageCheck size={28} strokeWidth={1.3} className="text-[#C5A059]" />,
    '04': <Compass size={28} strokeWidth={1.3} className="text-[#C5A059]" />,
  };

  return (
    <section id="why-us" className="py-24 lg:py-32 bg-[#F4EFE6] relative overflow-hidden">
      
      {/* Background Decorative Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#9E7D3B] font-medium font-sans">
              The Orevé Standard
            </span>
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#121110] tracking-tight">
            Why OREVÉ
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#78716A] leading-relaxed max-w-xl mx-auto font-light">
            Craftsmanship without compromise. An uncompromising devotion to sensory artistry, longevity, and timeless form.
          </p>
        </div>

        {/* 4 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {BRAND_VALUES.map((item) => (
            <div
              key={item.number}
              className="bg-[#FAF7F2] p-8 lg:p-9 border border-[#C5A059]/20 hover:border-[#C5A059] transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle top gold line animation */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div>
                {/* Number & Icon Row */}
                <div className="flex items-center justify-between mb-8">
                  <div className="p-3 bg-[#F4EFE6] border border-[#C5A059]/30 transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#121110] group-hover:text-[#FAF7F2]">
                    {iconMap[item.number]}
                  </div>
                  <span className="font-serif text-2xl text-[#C5A059]/40 group-hover:text-[#C5A059] transition-colors font-light">
                    {item.number}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-serif text-xl lg:text-2xl text-[#121110] font-normal tracking-wide mb-2 group-hover:text-[#9E7D3B] transition-colors">
                  {item.title}
                </h3>
                
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block mb-4">
                  {item.subtitle}
                </span>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#78716A] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Detail Footer */}
              <div className="pt-6 mt-6 border-t border-[#EFE9DE] text-[11px] text-[#1E1B18]/70 italic flex items-center gap-1.5">
                <Sparkles size={12} className="text-[#C5A059] shrink-0" />
                <span>{item.detail}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
