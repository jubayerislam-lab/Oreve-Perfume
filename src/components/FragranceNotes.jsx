import React, { useState } from 'react';
import { FRAGRANCE_NOTES } from '../data/products';
import { Sparkles, Clock, Compass, Droplet } from 'lucide-react';

export default function FragranceNotes() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { key: 'top', label: 'Top Notes', time: '0 – 30 Minutes', icon: '✦' },
    { key: 'heart', label: 'Heart Notes', time: '30 Min – 4 Hours', icon: '❖' },
    { key: 'base', label: 'Base Notes', time: '4 – 18+ Hours', icon: '◈' },
  ];

  return (
    <section id="notes" className="py-24 lg:py-32 bg-[#FAF7F2] relative overflow-hidden">
      
      {/* Editorial Decorative Elements */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#9E7D3B] font-medium font-sans">
              Olfactory Architecture
            </span>
            <span className="h-[1px] w-8 bg-[#C5A059]"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#121110] tracking-tight">
            The Olfactory Symphony
          </h2>
          
          <p className="mt-4 font-sans text-sm sm:text-base text-[#78716A] leading-relaxed max-w-2xl mx-auto font-light">
            Every drop of OREVÉ NO. 01 is structured like classical music — a vibrant opening overture, an emotional floral heart, and a lingering nocturnal resonance.
          </p>
        </div>

        {/* Pyramid Step Cards */}
        <div className="space-y-12">
          
          {/* 1. TOP NOTES */}
          <div className="bg-[#FAF7F2] border border-[#C5A059]/30 p-8 lg:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.03)] relative overflow-hidden group hover:border-[#C5A059] transition-colors duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-bl-full pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Category Info */}
              <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-[#EFE9DE] pb-6 lg:pb-0 lg:pr-8">
                <div className="flex items-center gap-2 text-[#C5A059]">
                  <Sparkles size={16} />
                  <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">01 · THE AWAKENING</span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl text-[#121110] tracking-wide">
                  {FRAGRANCE_NOTES.top.category}
                </h3>
                <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#9E7D3B] font-medium bg-[#EFE9DE] px-3 py-1">
                  {FRAGRANCE_NOTES.top.subtitle}
                </span>
                <p className="text-xs text-[#78716A] leading-relaxed pt-2">
                  {FRAGRANCE_NOTES.top.description}
                </p>
              </div>

              {/* Note Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {FRAGRANCE_NOTES.top.notes.map((note) => (
                  <div
                    key={note.name}
                    className="p-5 bg-[#F4EFE6]/70 border border-[#C5A059]/20 hover:border-[#C5A059] hover:bg-white transition-all duration-300"
                  >
                    <div className="text-2xl mb-2">{note.icon}</div>
                    <h4 className="font-serif text-lg text-[#121110] tracking-wide">{note.name}</h4>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] block font-medium mt-0.5">
                      {note.origin}
                    </span>
                    <p className="text-[11px] text-[#78716A] mt-2 italic">{note.vibe}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Golden Divider */}
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#C5A059]/40"></span>
            <span className="text-[12px] text-[#C5A059] font-serif tracking-[0.3em]">✦ EVOLUTION ✦</span>
            <span className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#C5A059]/40"></span>
          </div>

          {/* 2. HEART NOTES */}
          <div className="bg-[#FAF7F2] border border-[#C5A059]/30 p-8 lg:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.03)] relative overflow-hidden group hover:border-[#C5A059] transition-colors duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-bl-full pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Category Info */}
              <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-[#EFE9DE] pb-6 lg:pb-0 lg:pr-8">
                <div className="flex items-center gap-2 text-[#C5A059]">
                  <Droplet size={16} />
                  <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">02 · THE SOUL</span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl text-[#121110] tracking-wide">
                  {FRAGRANCE_NOTES.heart.category}
                </h3>
                <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#9E7D3B] font-medium bg-[#EFE9DE] px-3 py-1">
                  {FRAGRANCE_NOTES.heart.subtitle}
                </span>
                <p className="text-xs text-[#78716A] leading-relaxed pt-2">
                  {FRAGRANCE_NOTES.heart.description}
                </p>
              </div>

              {/* Note Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {FRAGRANCE_NOTES.heart.notes.map((note) => (
                  <div
                    key={note.name}
                    className="p-5 bg-[#F4EFE6]/70 border border-[#C5A059]/20 hover:border-[#C5A059] hover:bg-white transition-all duration-300"
                  >
                    <div className="text-2xl mb-2">{note.icon}</div>
                    <h4 className="font-serif text-lg text-[#121110] tracking-wide">{note.name}</h4>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] block font-medium mt-0.5">
                      {note.origin}
                    </span>
                    <p className="text-[11px] text-[#78716A] mt-2 italic">{note.vibe}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Golden Divider */}
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#C5A059]/40"></span>
            <span className="text-[12px] text-[#C5A059] font-serif tracking-[0.3em]">❖ DRY DOWN ❖</span>
            <span className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#C5A059]/40"></span>
          </div>

          {/* 3. BASE NOTES */}
          <div className="bg-[#1E1B18] text-[#FAF7F2] border border-[#C5A059]/40 p-8 lg:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.15)] relative overflow-hidden group hover:border-[#C5A059] transition-colors duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/10 rounded-bl-full pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Category Info */}
              <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-[#C5A059]/20 pb-6 lg:pb-0 lg:pr-8">
                <div className="flex items-center gap-2 text-[#C5A059]">
                  <Clock size={16} />
                  <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#E2C68A]">
                    03 · THE IMMORTAL SILLAGE
                  </span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl text-[#FAF7F2] tracking-wide">
                  {FRAGRANCE_NOTES.base.category}
                </h3>
                <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#121110] font-medium bg-[#C5A059] px-3 py-1">
                  {FRAGRANCE_NOTES.base.subtitle}
                </span>
                <p className="text-xs text-[#E6D5B8]/80 leading-relaxed pt-2">
                  {FRAGRANCE_NOTES.base.description}
                </p>
              </div>

              {/* Note Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {FRAGRANCE_NOTES.base.notes.map((note) => (
                  <div
                    key={note.name}
                    className="p-5 bg-[#121110]/80 border border-[#C5A059]/30 hover:border-[#C5A059] hover:bg-[#2A2623] transition-all duration-300"
                  >
                    <div className="text-2xl mb-2">{note.icon}</div>
                    <h4 className="font-serif text-lg text-[#FAF7F2] tracking-wide">{note.name}</h4>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] block font-medium mt-0.5">
                      {note.origin}
                    </span>
                    <p className="text-[11px] text-[#E6D5B8]/70 mt-2 italic">{note.vibe}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
