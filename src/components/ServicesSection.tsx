import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  Palette,
  Share2,
  Video,
  Building2,
  Sparkles,
  UserCheck,
  Flame,
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  Eye,
  Info
} from 'lucide-react';
import { SERVICES_DATA } from '../data/agencyData';
import { ServiceItem } from '../types';
import { getServiceDiscussUrl } from '../utils/whatsapp';
import { ServiceDetailModal } from './ServiceDetailModal';
import { playSoftClick } from '../utils/audioFeedback';

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Check URL search parameters on mount (e.g. ?service=web-dev or ?service=website-development)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const serviceParam = params.get('service');
      if (serviceParam) {
        const found = SERVICES_DATA.find(
          (s) => s.id === serviceParam || s.slug === serviceParam || s.id.toLowerCase() === serviceParam.toLowerCase()
        );
        if (found) {
          setSelectedService(found);
        }
      }
    }
  }, []);

  const handleOpenServiceDetails = (service: ServiceItem) => {
    playSoftClick();
    setSelectedService(service);
  };

  const getServiceIcon = (name: string, _accent: string) => {
    // Map accents to high-contrast royal blue, azure, and sapphire tones
    const props = { className: 'w-6 h-6 text-[#0066FF]' };
    switch (name) {
      case 'Globe':
        return <Globe {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'Share2':
        return <Share2 {...props} />;
      case 'Video':
        return <Video {...props} />;
      case 'Building2':
        return <Building2 {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'UserCheck':
        return <UserCheck {...props} />;
      case 'Flame':
        return <Flame {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-slate-50/60 overflow-hidden">
      {/* Page 3 Divine Background: Shri Krishna Celestial Aura (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/30daf8c8bea7bb67ce4347419ee51a96.jpg"
          alt="Shri Krishna Divine Flute Melody Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Celestial Glow & Dark-to-Light Gradients for Perfect Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/65 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Glow Backdrops */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
                CAPABILITIES &amp; SOLUTIONS
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
              PRECISION SERVICES.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
                MEASURABLE LUXURY.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal">
              From full-stack development to high-ticket real estate media campaigns, every deliverable is crafted to place your enterprise at the top of your market.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono-tech text-slate-500 font-medium">
            <span className="px-3 py-1.5 rounded-lg bg-white border border-blue-100 shadow-sm">
              08 Core Disciplines
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white border border-blue-100 shadow-sm">
              Agra HQ &amp; Global Delivery
            </span>
          </div>
        </div>

        {/* 8 Services 3D Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative rounded-2xl bg-white/95 border border-blue-100/90 hover:border-[#0066FF]/40 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 shadow-[0_4px_20px_rgba(0,102,255,0.05)] hover:shadow-[0_16px_36px_-10px_rgba(0,102,255,0.2)] flex flex-col justify-between"
            >
              {/* Card Top */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* 3D Icon Container */}
                  <div
                    onClick={() => handleOpenServiceDetails(service)}
                    className="w-12 h-12 rounded-xl bg-blue-50/90 border border-blue-200/80 group-hover:border-[#0066FF]/60 flex items-center justify-center transition-all duration-300 shadow-sm group-hover:scale-110 cursor-pointer"
                    title="Click to view details &amp; share"
                  >
                    {getServiceIcon(service.iconName, service.accentColor)}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenServiceDetails(service)}
                      id={`share-btn-${service.id}`}
                      title="Share service page &amp; view preview"
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-[#0052FF] transition-all"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-tech text-xs font-bold text-slate-400 group-hover:text-[#0066FF] transition-colors tracking-widest">
                      {service.number}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] font-mono-tech font-bold tracking-wider text-[#0066FF] uppercase mb-1.5">
                  {service.tag}
                </div>

                <h3
                  onClick={() => handleOpenServiceDetails(service)}
                  className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0A192F] group-hover:text-[#0052FF] uppercase mb-3 leading-snug transition-colors cursor-pointer"
                >
                  {service.title}
                </h3>

                <p className="text-xs text-slate-600 font-normal leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                {/* Key Features Pill List */}
                <div className="space-y-1.5 mb-6">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px] text-slate-600 font-medium">
                      <CheckCircle2 className="w-3 h-3 text-[#0066FF] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <button
                  onClick={() => handleOpenServiceDetails(service)}
                  id={`details-btn-${service.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100/90 hover:bg-blue-100/80 text-slate-700 hover:text-[#0052FF] text-[11px] font-bold font-mono-tech transition-all"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0052FF]" />
                  <span>VIEW DETAILS &amp; SHARE</span>
                </button>

                <a
                  id={`discuss-${service.id}`}
                  href={getServiceDiscussUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-blue-50/70 hover:bg-[#0052FF] text-slate-700 hover:text-white border border-blue-100 hover:border-[#0052FF] transition-all duration-200 text-xs font-bold font-display tracking-wider group/btn shadow-sm"
                >
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#0066FF] group-hover/btn:text-white transition-colors" />
                    DISCUSS PROJECT
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Consultation Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-50 via-white to-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(0,102,255,0.08)]">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-blue-100/70 border border-blue-200 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-[#0066FF]" />
            </div>
            <div>
              <h4 className="font-display text-lg sm:text-xl font-bold text-[#0A192F] uppercase">
                Need a Custom Multidisciplinary Solution?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-normal">
                We combine Web Development, Video, Brand Identity, and Paid Ads into seamless growth suites.
              </p>
            </div>
          </div>

          <a
            href={getServiceDiscussUrl('Custom Multidisciplinary Suite')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3.5 rounded-xl font-display font-bold text-xs tracking-wider text-white bg-gradient-to-r from-[#0052FF] to-[#0088FF] hover:from-[#0040D0] hover:to-[#0070E0] transition-all shadow-[0_4px_16px_rgba(0,82,255,0.35)] flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>DISCUSS VIA WHATSAPP</span>
          </a>
        </div>

      </div>

      {/* Service Detail & Open Graph Sharing Modal */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
};

