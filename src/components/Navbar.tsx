import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowUpRight, Sparkles, Bot, ShieldCheck, Tag } from 'lucide-react';
import { getHeroBookingUrl } from '../utils/whatsapp';
import { SplLogo } from './SplLogo';

interface NavbarProps {
  onReplayIntro?: () => void;
  onOpenOffer?: () => void;
  onOpenAiConsultant?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro, onOpenOffer, onOpenAiConsultant }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPricing = () => {
    const pricingEl = document.getElementById('pricing');
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-blue-100 shadow-[0_8px_24px_-8px_rgba(0,51,153,0.1)] py-2.5'
          : 'bg-white/80 backdrop-blur-md border-b border-blue-50/80 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Agra Emblem */}
        <div className="flex items-center gap-3 select-none">
          <SplLogo size="sm" withGlow={false} />

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-serif-luxury font-black text-lg sm:text-xl tracking-[0.18em] text-[#0A192F]">
                SHIVAY
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0066FF] shadow-[0_0_8px_#0066FF]" />
            </div>
            <span className="text-[9px] tracking-[0.25em] text-slate-500 font-mono-tech uppercase font-semibold">
              PVT. LTD. • AGRA
            </span>
          </div>
        </div>

        {/* 100% Trust & Affordable Price Headline in Header (No Navigation Links) */}
        <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 via-indigo-50/50 to-blue-50 border border-blue-200/80 shadow-sm">
          <span className="text-sm font-black text-red-500">💯</span>
          <span className="text-xs font-extrabold tracking-wider text-[#0A192F] font-display uppercase">
            100% TRUST PRICE
          </span>
          <span className="text-[11px] text-slate-400 font-bold">•</span>
          <span className="text-xs font-semibold text-slate-600">
            Affordable Rates • Zero Hidden Charges
          </span>
        </div>

        {/* Right Direct Action Buttons (No Navigation Tabs) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Direct Affordable Pricing Scroll Button */}
          <button
            id="nav-affordable-pricing-btn"
            onClick={scrollToPricing}
            className="flex items-center gap-1.5 text-xs font-bold font-mono-tech px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-all shadow-sm"
          >
            <Tag className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">VIEW</span>
            <span>AFFORDABLE PLANS</span>
          </button>

          {/* AI Future Studio Scroll / Consultant Button */}
          <button
            id="nav-ai-studio-btn"
            onClick={() => {
              const el = document.getElementById('ai-future');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else if (onOpenAiConsultant) {
                onOpenAiConsultant();
              }
            }}
            className="hidden lg:flex items-center gap-1.5 text-xs font-bold font-mono-tech px-3 py-1.5 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200 hover:bg-blue-100/80 transition-all shadow-sm"
          >
            <Bot className="w-3.5 h-3.5 text-[#0066FF]" />
            <span>AI FUTURE STUDIO</span>
          </button>

          {onOpenOffer && (
            <button
              id="nav-special-offer-btn"
              onClick={onOpenOffer}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-[#0052FF] border border-blue-200 hover:border-blue-300 transition-all shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-[#0052FF] animate-pulse" />
              <span>Free First Offer</span>
            </button>
          )}

          <a
            id="nav-book-now-btn"
            href={getHeroBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wider text-white bg-gradient-to-r from-[#0052FF] to-[#0088FF] hover:from-[#0040D0] hover:to-[#0070E0] transition-all duration-300 shadow-[0_4px_14px_rgba(0,82,255,0.3)] hover:shadow-[0_6px_20px_rgba(0,82,255,0.45)] hover:scale-105 active:scale-95"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WHATSAPP</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </header>
  );
};

