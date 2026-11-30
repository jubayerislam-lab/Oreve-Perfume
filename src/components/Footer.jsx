import React, { useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone, Shield } from 'lucide-react';

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#121110] text-[#FAF7F2] pt-20 pb-12 border-t border-[#C5A059]/30 relative overflow-hidden dark-luxury-noise">
      
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Newsletter & Brand Monogram Banner */}
        <div className="pb-16 mb-16 border-b border-[#2A2623] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium block">
              Maison Privée
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF7F2] font-light tracking-wide">
              Join The OREVÉ Circle
            </h3>
            <p className="text-sm text-[#A39D93] font-light max-w-md">
              Receive private reserve announcements, olfactory monographs, and invitations to bespoke salon tastings.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 bg-[#1E1B18] border border-[#C5A059] text-[#E6D5B8] flex items-center gap-3">
                <Check size={18} className="text-[#C5A059]" />
                <span className="text-xs uppercase tracking-[0.2em] font-sans">
                  You are now enrolled in the OREVÉ Private Reserve.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="flex-1 bg-[#1E1B18] border border-[#C5A059]/40 focus:border-[#C5A059] px-5 py-3.5 text-xs text-[#FAF7F2] placeholder-[#78716A] focus:outline-none tracking-wider"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#C5A059] text-[#121110] hover:bg-[#E2C68A] text-[11px] uppercase tracking-[0.25em] font-medium transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
            <p className="text-[10px] text-[#78716A] tracking-wider mt-2.5">
              By subscribing you agree to receive communications from OREVÉ PARFUM. We respect your privacy.
            </p>
          </div>

        </div>

        {/* 4 Column Links & Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-[#2A2623]">
          
          {/* Col 1: Brand Info (2 cols width on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-3xl tracking-[0.25em] font-light text-[#FAF7F2]">
                OREVÉ
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059]">
                PARFUM · PARIS
              </span>
            </div>
            
            <p className="font-serif text-sm italic text-[#E6D5B8]/80 leading-relaxed max-w-sm pt-2">
              "The Art of Your Presence. Haute Parfumerie engineered for enduring distinction, crafted from the rarest botanicals on Earth."
            </p>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#C5A059]/30 flex items-center justify-center text-[#E6D5B8] hover:text-[#121110] hover:bg-[#C5A059] transition-all"
                aria-label="OREVÉ Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#C5A059]/30 flex items-center justify-center text-[#E6D5B8] hover:text-[#121110] hover:bg-[#C5A059] transition-all"
                aria-label="OREVÉ Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="#concierge"
                className="w-9 h-9 rounded-full border border-[#C5A059]/30 flex items-center justify-center text-[#E6D5B8] hover:text-[#121110] hover:bg-[#C5A059] transition-all"
                aria-label="OREVÉ Concierge Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: The Collection */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
              The Collection
            </h4>
            <ul className="space-y-2 text-xs font-light text-[#A39D93]">
              <li><a href="#fragrance" className="hover:text-[#FAF7F2] transition-colors">OREVÉ NO. 01 — Amber & Woods</a></li>
              <li><a href="#collection" className="hover:text-[#FAF7F2] transition-colors">OREVÉ NO. 02 — Floral Muse</a></li>
              <li><a href="#collection" className="hover:text-[#FAF7F2] transition-colors">OREVÉ NO. 03 — Midnight Oud</a></li>
              <li><a href="#collection" className="hover:text-[#FAF7F2] transition-colors">The Discovery Coffret</a></li>
              <li><a href="#fragrance" className="hover:text-[#FAF7F2] transition-colors">Bespoke Flacon Engraving</a></li>
            </ul>
          </div>

          {/* Col 3: The Maison & Story */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
              The Maison
            </h4>
            <ul className="space-y-2 text-xs font-light text-[#A39D93]">
              <li><a href="#story" className="hover:text-[#FAF7F2] transition-colors">Our Philosophy</a></li>
              <li><a href="#notes" className="hover:text-[#FAF7F2] transition-colors">Olfactory Pyramid</a></li>
              <li><a href="#why-us" className="hover:text-[#FAF7F2] transition-colors">Ethical Extraction</a></li>
              <li><a href="#reviews" className="hover:text-[#FAF7F2] transition-colors">Collector Reviews</a></li>
              <li><a href="#home" className="hover:text-[#FAF7F2] transition-colors">Sustainability Manifesto</a></li>
            </ul>
          </div>

          {/* Col 4: Concierge & Contact */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
              Concierge
            </h4>
            <ul className="space-y-2 text-xs font-light text-[#A39D93]">
              <li className="flex items-start gap-2">
                <MapPin size={13} className="text-[#C5A059] shrink-0 mt-0.5" />
                <span>18 Place Vendôme, 75001 Paris</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-[#C5A059] shrink-0" />
                <span>+33 1 42 68 00 24</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-[#C5A059] shrink-0" />
                <span>concierge@oreveparfum.com</span>
              </li>
              <li className="pt-2 text-[11px] text-[#C5A059] font-serif italic">
                Monday – Saturday · 10am – 7pm CET
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#78716A] gap-4">
          <p>© {new Date().getFullYear()} OREVÉ PARFUM. All Rights Reserved. The Art of Your Presence.</p>
          <div className="flex items-center gap-6 text-[10px] tracking-widest uppercase">
            <a href="#privacy" className="hover:text-[#FAF7F2] transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-[#FAF7F2] transition-colors">Terms of Luxury Service</a>
            <span>•</span>
            <a href="#shipping" className="hover:text-[#FAF7F2] transition-colors">Complimentary Shipping</a>
          </div>
        </div>

      </div>

    </footer>
  );
}
