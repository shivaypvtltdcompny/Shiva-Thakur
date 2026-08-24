import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Clock,
  Zap,
  Tag,
  ThumbsUp,
  RotateCcw,
  Headphones
} from 'lucide-react';
import { PRICING_DATA } from '../data/agencyData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export const PricingSection: React.FC = () => {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  const alaCarteServices = [
    {
      title: 'Vector Logo & Brand Crest',
      priceInr: '₹999',
      priceUsd: '$19',
      time: '48 Hours',
      desc: '3 unique concepts + all vector source files (AI/PNG/SVG)'
    },
    {
      title: '4K Cinematic Reel / Shorts Edit',
      priceInr: '₹1,499',
      priceUsd: '$25',
      time: '24-48 Hours',
      desc: 'Beat-sync, kinetic subtitles, sound effects & color grading'
    },
    {
      title: 'Commercial Product Shoot Staging',
      priceInr: '₹2,499',
      priceUsd: '$39',
      time: '3 Days',
      desc: 'High-end lighting, color balance & luxury mockups'
    },
    {
      title: 'Responsive 1-Page Web Launch',
      priceInr: '₹4,999',
      priceUsd: '$69',
      time: '4-5 Days',
      desc: 'Ultra-fast mobile UI + WhatsApp lead button integration'
    },
    {
      title: 'Real Estate / Investor Pitch Deck',
      priceInr: '₹3,499',
      priceUsd: '$49',
      time: '3-4 Days',
      desc: 'High-ticket architectural layout & investor presentation'
    }
  ];

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-slate-50/80 overflow-hidden">
      {/* Page 5 Divine Background: Lord Hanuman Ji Watercolor Majesty (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/30162b29cc5394a3dc92fbd32f87509c.jpg"
          alt="Lord Hanuman Ji Royal Blue Watercolor Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Royal Watercolor Fog & Contrast Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/65 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 100 💯 Trust Badges */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-4 shadow-sm">
            <span className="text-sm font-black text-red-500">💯</span>
            <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
              100% TRUST PRICE &amp; AFFORDABLE PACKAGES
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
            AFFORDABLE RATES.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
              100 💯 TRUST GUARANTEE.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal">
            No inflated agency overheads or hidden surprises. Get premium creative engineering, 4K video editing, and modern web architecture at honest, transparent rates backed by a 100% satisfaction promise.
          </p>

          {/* Currency Switcher Toggle */}
          <div className="mt-7 inline-flex items-center p-1 rounded-xl bg-white border border-blue-200 shadow-sm">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-all ${
                currency === 'INR'
                  ? 'bg-[#0052FF] text-white shadow-md'
                  : 'text-slate-600 hover:text-[#0052FF]'
              }`}
            >
              🇮🇳 INR (₹) Special Indian Rates
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-[#0052FF] text-white shadow-md'
                  : 'text-slate-600 hover:text-[#0052FF]'
              }`}
            >
              🌐 USD ($) Global Rates
            </button>
          </div>
        </div>

        {/* 3 Core Transparent Affordable Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14 items-stretch">
          {PRICING_DATA.map((plan, index) => {
            const isHighlight = plan.highlight;
            const displayPrice = currency === 'INR' ? plan.priceInr : plan.priceUsd;
            const originalPrice = currency === 'INR' ? plan.originalPriceInr : undefined;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 ${
                  isHighlight
                    ? 'bg-gradient-to-b from-blue-50/90 via-white to-blue-50/60 border-2 border-[#0066FF] shadow-[0_20px_50px_-10px_rgba(0,102,255,0.25)] lg:-translate-y-2'
                    : 'bg-white/95 border border-blue-100/90 hover:border-[#0066FF]/40 shadow-[0_6px_24px_rgba(0,102,255,0.06)]'
                } p-7 sm:p-8 backdrop-blur-xl`}
              >
                {/* Highlight Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white shadow-[0_4px_14px_rgba(0,82,255,0.45)] whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Tier Title & Audience */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl font-black text-[#0A192F] uppercase tracking-wider">
                      {plan.tier}
                    </h3>
                    <span className="text-[10px] font-mono-tech font-bold text-slate-500 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                      TIER 0{index + 1}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-normal min-h-[36px] mb-5">
                    {plan.targetAudience}
                  </p>

                  {/* Price Tag with Savings and 100% Trust Pill */}
                  <div className="py-4 px-5 rounded-2xl bg-blue-50/80 border border-blue-100/90 mb-6">
                    {/* Savings Tag */}
                    {plan.savingsBadge && (
                      <div className="inline-flex items-center gap-1 text-[10px] font-mono-tech font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md mb-2">
                        <Tag className="w-3 h-3 text-emerald-600" />
                        <span>{plan.savingsBadge}</span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-2">
                      <div className="text-3xl sm:text-4xl font-black text-[#0A192F] font-display">
                        {displayPrice}
                      </div>
                      {originalPrice && (
                        <div className="text-sm font-semibold text-slate-400 line-through">
                          {originalPrice}
                        </div>
                      )}
                    </div>

                    {/* 100% Trust Guarantee Text */}
                    <div className="text-[11px] font-mono-tech text-[#0052FF] font-bold mt-1.5 flex items-center gap-1.5">
                      <span className="text-red-500 font-black">💯</span>
                      <span>{plan.trustBadge}</span>
                    </div>

                    <div className="text-[11px] text-slate-600 mt-2 flex items-center gap-1.5 font-medium pt-2 border-t border-blue-200/50">
                      <Clock className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                      <span>Estimated Turnaround: <strong className="text-[#0A192F] font-bold">{plan.turnaroundTime}</strong></span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <div className="text-[11px] font-mono-tech text-slate-500 uppercase tracking-wider font-bold">
                      What's Included:
                    </div>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-6 border-t border-slate-100 space-y-3">
                  <a
                    id={`pricing-cta-${plan.tier.toLowerCase()}`}
                    href={createWhatsAppUrl(
                      `Hello Shivay Private Limited, I want to book the "${plan.tier}" Affordable Trust Package (${displayPrice}). Please share the onboarding details and invoice breakdown.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-display font-bold text-xs tracking-wider transition-all duration-300 shadow-md ${
                      isHighlight
                        ? 'bg-gradient-to-r from-[#0052FF] via-[#0066FF] to-[#0088FF] text-white hover:from-[#0040D0] hover:to-[#0070E0] shadow-[0_6px_20px_rgba(0,82,255,0.4)] hover:scale-102'
                        : 'bg-blue-50 text-[#0052FF] hover:bg-[#0052FF] hover:text-white border border-blue-200 hover:border-[#0052FF]'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>BOOK {plan.tier} VIA WHATSAPP</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <p className="text-[10px] text-center text-slate-500">
                    Direct confirmation with Shiva Tomar in Agra HQ (9286187959).
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* À La Carte Fast Price Estimator */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-white border border-blue-100 shadow-[0_8px_30px_rgba(0,102,255,0.06)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#0052FF] uppercase mb-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                À LA CARTE SINGLE-SERVICE RATES
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A192F] uppercase">
                Need Just One Specific Service? Affordable Flat Rates:
              </h3>
            </div>

            <span className="text-xs font-mono-tech text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 font-bold w-fit">
              💯 100% Fixed Quote • No Surprise Invoices
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {alaCarteServices.map((srv, idx) => {
              const price = currency === 'INR' ? srv.priceInr : srv.priceUsd;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-200 transition-all flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-xs font-bold text-[#0A192F] font-display uppercase group-hover:text-[#0052FF] transition-colors">
                        {srv.title}
                      </h4>
                      <span className="text-xs font-mono-tech font-black text-[#0052FF] bg-white px-2 py-0.5 rounded border border-blue-100 shrink-0">
                        {price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[10px] font-mono-tech text-slate-500">
                    <span>⚡ Turnaround: {srv.time}</span>
                    <a
                      href={createWhatsAppUrl(
                        `Hello Shivay Private Limited, I would like to book the à la carte "${srv.title}" service (${price}). Please confirm timeline.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0052FF] hover:underline"
                    >
                      Book Now &rarr;
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Trust Pillars: 100% Trust Guarantee 💯 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <div className="p-5 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center shrink-0 border border-blue-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#0A192F] uppercase font-display flex items-center gap-1">
                <span className="text-red-500">💯</span> 0% Hidden Charges
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                What you agree on is exactly what you pay. No sudden server taxes or surprise add-on bills.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
              <ThumbsUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#0A192F] uppercase font-display flex items-center gap-1">
                <span className="text-red-500">💯</span> 100% Quality Trust
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                Industry-grade 4K color grading, vector precision, and responsive code testing on all real devices.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-200">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#0A192F] uppercase font-display flex items-center gap-1">
                <span className="text-red-500">💯</span> Milestone Safety
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                Review work in progress with structured milestones before final master delivery and rollout.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-200">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#0A192F] uppercase font-display flex items-center gap-1">
                <span className="text-red-500">💯</span> Founder Contact
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                Direct WhatsApp connectivity with founder Shiva Tomar in Agra HQ for instant strategic clarity.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

