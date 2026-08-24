import React from 'react';
import { motion } from 'motion/react';
import { Crown, Compass, Layers, TrendingUp, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { DIRECTORS_DATA, AGRA_HERITAGE_POINTS } from '../data/agencyData';
import { Director } from '../types';

export const AboutSection: React.FC = () => {
  const getLeadershipIcon = (type: Director['iconType']) => {
    switch (type) {
      case 'leadership':
        return <Crown className="w-6 h-6 text-[#0066FF]" />;
      case 'strategy':
        return <Compass className="w-6 h-6 text-[#00C8FF]" />;
      case 'execution':
        return <Layers className="w-6 h-6 text-[#0066FF]" />;
      case 'growth':
        return <TrendingUp className="w-6 h-6 text-[#0052FF]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#0066FF]" />;
    }
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden bg-slate-50/70">
      {/* Page 2 Divine Background: Lord Shiva & Sacred Nandi at Mount Kailash (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/d2b28d37f3300f3a1b8894e9bc5ec042.jpg"
          alt="Lord Shiva & Nandi Kailash Dhyan Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Crystalline Himalayan Fog & Glow Gradients for Flawless Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/65 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Subtle Structural Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#0066FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
              ABOUT SHIVAY PRIVATE LIMITED
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
            CREATIVE VISION.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
              DIGITAL PRECISION.
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Shivay Private Limited is an Agra-based creative and digital powerhouse dedicated to architecting indelible brand identities, high-converting digital platforms, and cinematic media campaigns for visionary enterprises across India and global markets.
          </p>
        </div>

        {/* Narrative & Cultural Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
          {AGRA_HERITAGE_POINTS.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-7 sm:p-8 rounded-2xl bg-white/90 border border-blue-100 shadow-sm backdrop-blur-xl hover:border-[#0066FF]/40 hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <MapPin className="w-5 h-5 text-[#0066FF]" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A192F] uppercase">
                    {point.title}
                  </h3>
                  <div className="text-xs text-[#0066FF] font-mono-tech tracking-wider font-semibold">
                    {point.subtitle}
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 font-normal leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Leadership Glass Cards — STRICTLY NO PHOTOS, ONLY ELEGANT TYPOGRAPHY & 3D ABSTRACT INSIGNIA */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono-tech tracking-[0.25em] text-[#0066FF] uppercase mb-1 font-bold">
                CORPORATE GOVERNANCE &amp; DIRECTORS
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] uppercase">
                EXECUTIVE STEWARDSHIP
              </h3>
            </div>
            <div className="text-xs text-slate-500 font-mono-tech">
              Registered in Agra • MCA Compliant Entity
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIRECTORS_DATA.map((director, index) => (
              <motion.div
                key={director.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl bg-white/95 border border-blue-100/90 hover:border-[#0066FF]/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_20px_rgba(0,102,255,0.06)] hover:shadow-[0_15px_35px_-10px_rgba(0,102,255,0.18)] flex flex-col justify-between"
              >
                {/* 3D Abstract Insignia Emblem (Zero Photos) */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 group-hover:border-[#0066FF]/50 flex items-center justify-center shadow-inner transition-colors">
                      {getLeadershipIcon(director.iconType)}
                    </div>
                    <span className="text-[10px] font-bold font-mono-tech tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-slate-700 border border-blue-100">
                      {director.badge}
                    </span>
                  </div>

                  {/* Name in Bold Luxury Typography */}
                  <h4 className="font-serif-luxury text-lg font-black tracking-wider text-[#0A192F] group-hover:text-[#0066FF] transition-colors uppercase">
                    {director.name}
                  </h4>

                  {/* Designation */}
                  <div className="text-xs font-bold tracking-[0.2em] text-[#0066FF] font-mono-tech uppercase mt-1 mb-3">
                    {director.role}
                  </div>

                  <p className="text-xs text-slate-600 font-normal leading-relaxed">
                    {director.description}
                  </p>
                </div>

                {/* Bottom Trust Seal */}
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono-tech">
                  <span>SHIVAY PVT. LTD.</span>
                  <span className="text-[#0066FF] flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3 h-3" /> Certified
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
