import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, CheckCircle, Quote, Sparkles, MapPin, Building2, TrendingUp, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/agencyData';
import { getHeroBookingUrl } from '../utils/whatsapp';

export const TestimonialsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Web & Video Production', 'UI/UX & Social Media', 'Real Estate & Billboard Design', 'Brand Identity & Catalogues'];

  const filteredTestimonials = selectedCategory === 'All'
    ? TESTIMONIALS_DATA
    : TESTIMONIALS_DATA.filter((item) => item.serviceCategory === selectedCategory);

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-slate-50/80 overflow-hidden">
      {/* Background with blurred divine grace */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/ccd819f32fd9978e7a9883743b49eff4.jpg"
          alt="Shivay Client Trust Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 sm:opacity-35 filter blur-[8px] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/90 via-[#F8FAFC]/75 to-[#F8FAFC]/92" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#0052FF]" />
            <span className="text-xs font-bold font-mono-tech uppercase tracking-wider text-[#0052FF]">
              100% VERIFIED AGRA CLIENT REVIEWS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#0A192F] mb-5">
            Real Words. <span className="text-[#0052FF]">Real Impact</span> in Agra.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            From premier boutique hotels and healthcare institutions to top real estate developers across Agra, see how Shivay Private Limited delivers results that command prestige.
          </p>

          {/* Social Proof Stats Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-4 border-t border-slate-200/80">
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold font-display text-slate-900">5.0 / 5.0 Rating</span>
            </div>

            <div className="flex items-center gap-2 text-slate-700 text-sm font-medium">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>120+ Completed Projects</span>
            </div>

            <div className="flex items-center gap-2 text-slate-700 text-sm font-medium">
              <MapPin className="w-4 h-4 text-[#0052FF]" />
              <span>Agra & NCR Region</span>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono-tech font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0052FF] text-white shadow-[0_4px_12px_rgba(0,82,255,0.35)] scale-105'
                  : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-[#0052FF] border border-slate-200/80'
              }`}
            >
              {cat === 'All' ? '🌟 All Reviews' : cat}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTestimonials.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 hover:border-blue-300 shadow-[0_4px_20px_rgba(0,51,153,0.06)] hover:shadow-[0_12px_32px_rgba(0,82,255,0.14)] transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Top Row: Stars + Metric Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>

                    {item.metric && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-mono-tech font-bold">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        {item.metric}
                      </span>
                    )}
                  </div>

                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-blue-500/15 mb-2 -scale-x-100" />

                  {/* Review Text */}
                  <p className="text-slate-700 text-sm leading-relaxed mb-6 font-normal">
                    "{item.reviewText}"
                  </p>
                </div>

                {/* Client Info Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                  <img
                    src={item.avatarUrl}
                    alt={item.clientName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border-2 border-blue-200/80 shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-[#0A192F] truncate">
                        {item.clientName}
                      </h4>
                      {item.verified && (
                        <span title="Verified Client">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-600 fill-blue-100 shrink-0" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate font-medium">
                      {item.clientRole}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] text-[#0052FF] font-mono-tech truncate mt-0.5 font-semibold">
                      <Building2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{item.businessName}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#0052FF] via-[#0066FF] to-[#00C8FF] text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_12px_36px_rgba(0,82,255,0.35)]">
          <div className="space-y-1.5">
            <span className="text-xs font-mono-tech font-bold uppercase tracking-widest text-blue-100 flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              JOIN AGRA'S GROWING BUSINESS LEADERS
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight">
              Ready to Upgrade Your Brand's Digital Presence?
            </h3>
            <p className="text-sm text-blue-100 max-w-xl">
              Get direct 1-on-1 creative direction, transparent milestone pricing, and 24/7 dedicated support.
            </p>
          </div>

          <a
            href={getHeroBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-7 py-3.5 rounded-full bg-white text-[#0052FF] hover:bg-slate-50 font-bold font-display text-sm tracking-wide shadow-lg hover:scale-105 transition-all"
          >
            DISCUSS YOUR PROJECT 💬
          </a>
        </div>

      </div>
    </section>
  );
};
