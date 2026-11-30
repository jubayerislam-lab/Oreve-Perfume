import React from 'react';
import { Sparkles, Check } from 'lucide-react';

export default function Toast({ message, visible, onAction, actionLabel }) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in-slow">
      <div className="bg-[#121110] text-[#FAF7F2] border border-[#C5A059] px-5 py-3.5 shadow-2xl flex items-center gap-4">
        <div className="w-6 h-6 rounded-full bg-[#C5A059] text-[#121110] flex items-center justify-center shrink-0">
          <Check size={13} strokeWidth={2.5} />
        </div>
        <div>
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] block font-medium">
            Maison Orevé
          </span>
          <span className="text-xs font-serif tracking-wide text-[#FAF7F2]">
            {message}
          </span>
        </div>
        {actionLabel && (
          <button
            onClick={onAction}
            className="ml-2 text-[10px] uppercase tracking-wider text-[#C5A059] hover:underline font-semibold"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
