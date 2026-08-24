import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowRight, Sparkles, Shield, Gift, Zap, CheckCircle2, ChevronDown, Bot } from 'lucide-react';
import { getHeroBookingUrl, getOfferClaimUrl, COMPANY_PHONE } from '../utils/whatsapp';

interface HeroSectionProps {
  onOpenOffer: () => void;
  onOpenAiConsultant?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenOffer, onOpenAiConsultant }) => {
  const [cardMousePos, setCardMousePos] = useState({ x: 0, y: 0 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardMousePos({ x: x * 15, y: -y * 15 });
  };

  const handleCardMouseLeave = () => {
    setCardMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Page 1 Divine Background: Lord Shiva Celestial Grace (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/1f78b116a2fc6cafeb75b5de38bb5a7e.jpg"
          alt="Lord Shiva Celestial Grace Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Ethereal Atmospheric Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/80 via-[#F8FAFC]/55 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-gradient-to-l from-sky-100/20 via-transparent to-transparent" />

        {/* Subtle Cyber Tajganj Architectural Lines */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1100px] md:h-[1100px] opacity-[0.06]">
          <svg viewBox="0 0 1000 1000" className="w-full h-full text-[#0066FF]">
            <circle cx="500" cy="500" r="450" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="12 8" />
            <circle cx="500" cy="500" r="320" fill="none" stroke="#00C8FF" strokeWidth="1" />
            <path d="M200,800 Q500,200 800,800" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M500,100 L500,900" stroke="#0A192F" strokeWidth="1" strokeDasharray="8 8" />
            <polygon points="500,180 820,500 500,820 180,500" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Hero Copy (Col 1-7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Agra Luxury Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 backdrop-blur-md mb-6 shadow-[0_2px_12px_rgba(0,102,255,0.1)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#0055FF] font-mono-tech uppercase">
                WHERE AGRA MEETS DIGITAL LUXURY
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0A192F] leading-[1.08] uppercase"
            >
              BUILDING BRANDS.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
                DESIGNING DIGITAL
              </span>{' '}
              <span className="relative inline-block">
                EXPERIENCES.
                {/* Subtle royal blue baseline glow */}
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0066FF] via-[#00C8FF] to-transparent rounded-full shadow-[0_0_10px_rgba(0,102,255,0.4)]" />
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed"
            >
              Shivay Private Limited is a premium creative and digital agency from Agra, helping businesses build powerful brands, high-performance websites and immersive digital experiences.
            </motion.p>

            {/* Value Highlights Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-wrap gap-y-2 gap-x-4 mt-6 text-xs sm:text-sm text-slate-700 font-medium"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF]" />
                <span>Web Dev &amp; 3D Design</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0088FF]" />
                <span>Social Media &amp; Video</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF]" />
                <span>Real Estate Marketing</span>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              {/* Primary CTA - WhatsApp Booking */}
              <a
                id="hero-primary-cta"
                href={getHeroBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-display font-bold text-sm tracking-wider text-white bg-gradient-to-r from-[#0052FF] via-[#0066FF] to-[#00A2FF] hover:from-[#0040D0] hover:to-[#008AE0] transition-all duration-300 shadow-[0_6px_25px_rgba(0,82,255,0.35)] hover:shadow-[0_8px_35px_rgba(0,82,255,0.55)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>BOOK YOUR PROJECT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* AI Future Studio Button */}
              <button
                id="hero-ai-consultant-btn"
                onClick={() => {
                  const el = document.getElementById('ai-future');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  } else if (onOpenAiConsultant) {
                    onOpenAiConsultant();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-display font-semibold text-sm tracking-wider text-[#0055FF] bg-blue-50/80 hover:bg-blue-100 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-sm"
              >
                <Bot className="w-4 h-4 text-[#0066FF]" />
                <span>AI FUTURE STUDIO</span>
              </button>

              {/* Secondary CTA - View Affordable Pricing */}
              <a
                id="hero-secondary-cta"
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-display font-semibold text-sm tracking-wider text-[#0A192F] bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all duration-300 shadow-sm group"
              >
                <span className="text-red-500 font-bold">💯</span>
                <span>AFFORDABLE PRICING</span>
                <ChevronDown className="w-4 h-4 text-[#0066FF] group-hover:translate-y-0.5 transition-transform" />
              </a>
            </motion.div>

            {/* Quick Contact Micro-bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex items-center gap-4 text-xs text-slate-500 font-mono-tech"
            >
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#0066FF]" />
                Direct WhatsApp: <strong className="text-[#0A192F] font-semibold">{COMPANY_PHONE}</strong>
              </span>
              <span className="text-slate-300">•</span>
              <span>Agra, Uttar Pradesh</span>
            </motion.div>
          </div>

          {/* Special Floating Offer Card & 3D Interactive Visual (Col 8-12) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${cardMousePos.y}deg) rotateY(${cardMousePos.x}deg)`,
                transition: 'transform 0.15s ease-out'
              }}
              className="w-full max-w-md relative rounded-2xl p-1 bg-gradient-to-b from-[#0066FF]/30 via-blue-100 to-[#00C8FF]/20 shadow-[0_15px_45px_-10px_rgba(0,102,255,0.2)]"
            >
              {/* Glass Inner Card Container */}
              <div className="relative rounded-[14px] bg-white/95 backdrop-blur-2xl p-6 sm:p-7 border border-blue-100 overflow-hidden">
                
                {/* Background Ambient Glow Ribbon */}
                <div className="absolute -right-16 -top-16 w-36 h-36 bg-blue-400/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-sky-400/10 rounded-full blur-2xl pointer-events-none" />

                {/* Offer Header with Glowing Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                      <Gift className="w-4 h-4 text-[#0066FF]" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-slate-700 font-mono-tech uppercase">
                      FIRST PROJECT SPECIAL
                    </span>
                  </div>

                  {/* Glowing Limited Offer Badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider bg-blue-100/80 text-[#0055FF] border border-blue-200 shadow-sm animate-pulse">
                    <Sparkles className="w-3 h-3" />
                    LIMITED OFFER
                  </span>
                </div>

                {/* Big Offer Callout */}
                <div className="my-5 py-4 px-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/60 border border-blue-100 relative overflow-hidden">
                  <div className="text-[11px] font-bold tracking-wider text-[#0066FF] uppercase mb-1">
                    Complimentary Package
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight text-[#0A192F] uppercase">
                    LOGO + VIDEO + ANIMATION
                  </h3>
                  <div className="mt-2 text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] to-[#0099FF] uppercase">
                    FREE FOR FIRST-TIME CLIENTS
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    Kickstart your company's digital transformation with a custom vector logo, promotional reel &amp; motion graphics at zero charge on your inaugural engagement.
                  </p>
                </div>

                {/* What's Included Bullets */}
                <div className="space-y-2 mb-6 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                    <span>Original Vector Logo Suite (Master Files)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                    <span>Commercial Brand Promotional Video Reel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                    <span>3D Animated Logo Sting / Motion Graphics</span>
                  </div>
                </div>

                {/* CTA to Claim Offer */}
                <div className="space-y-2">
                  <a
                    id="hero-claim-offer-btn"
                    href={getOfferClaimUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-display font-bold text-xs tracking-wider text-white bg-gradient-to-r from-[#0052FF] to-[#0088FF] hover:from-[#0040D0] hover:to-[#0070E0] transition-all duration-300 shadow-[0_4px_16px_rgba(0,82,255,0.3)] hover:shadow-[0_6px_22px_rgba(0,82,255,0.5)] group"
                  >
                    <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                    <span>CLAIM FREE OFFER ON WHATSAPP</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <button
                    onClick={onOpenOffer}
                    className="w-full text-center text-[11px] text-slate-500 hover:text-[#0052FF] transition-colors py-1 font-medium"
                  >
                    View Offer Terms &amp; Instant Application &rarr;
                  </button>
                </div>

                {/* Trust Footer */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono-tech">
                  <span className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-[#0066FF]" />
                    Shivay Verified Guarantee
                  </span>
                  <span>Agra, UP • Direct Support</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
