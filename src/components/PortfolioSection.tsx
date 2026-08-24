import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Building,
  Monitor,
  Palette,
  Share2,
  Video,
  User,
  ArrowRight,
  Maximize2,
  X,
  Layers,
  Camera,
  Film,
  Smartphone,
  Compass,
  Crosshair,
  Grid,
  Sliders,
  Eye
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/agencyData';
import { PortfolioItem } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedMockup, setSelectedMockup] = useState<PortfolioItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const categories = [
    'All',
    'Branding',
    'Video & Animation',
    'Commercial Shoot',
    'UI/UX Design',
    'Social Media',
    'Real Estate',
    'Personal Brand'
  ];

  const filteredItems = activeCategory === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((item) => item.category === activeCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Branding':
        return <Palette className="w-3.5 h-3.5" />;
      case 'Video & Animation':
        return <Video className="w-3.5 h-3.5" />;
      case 'Commercial Shoot':
        return <Camera className="w-3.5 h-3.5" />;
      case 'UI/UX Design':
        return <Monitor className="w-3.5 h-3.5" />;
      case 'Social Media':
        return <Share2 className="w-3.5 h-3.5" />;
      case 'Real Estate':
        return <Building className="w-3.5 h-3.5" />;
      case 'Personal Brand':
        return <User className="w-3.5 h-3.5" />;
      default:
        return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  const handleOpenModal = (item: PortfolioItem) => {
    setSelectedMockup(item);
    setActiveGalleryIndex(0);
  };

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-white/80 overflow-hidden">
      {/* Page 4 Divine Background: Cosmic Lineage (Shiva, Ram, Krishna, Hanuman) (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/ccd819f32fd9978e7a9883743b49eff4.jpg"
          alt="Cosmic Divine Hierarchy Shiva Ram Krishna Hanuman Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Moon-lit Mountain Fog & Gradient Overlays for Supreme Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/65 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Background cyber lighting */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
              CURATED DESIGN &amp; MEDIA SHOWCASE
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
            ENGINEERED DESIGNS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
              THAT ACCELERATE GROWTH.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal max-w-2xl">
            From technical brand architectures and commercial product staging to 4K cinematic reels and responsive UI systems, explore high-impact creative engineering from Agra to global markets.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-200 whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white shadow-[0_4px_16px_rgba(0,82,255,0.35)] scale-105'
                  : 'bg-white text-slate-600 hover:text-[#0052FF] border border-blue-100 hover:border-blue-300 shadow-sm'
              }`}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl bg-white border border-blue-100/90 hover:border-[#0066FF] overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-[0_4px_24px_rgba(0,102,255,0.06)] hover:shadow-[0_22px_48px_-12px_rgba(0,82,255,0.28)] flex flex-col justify-between"
              >
                {/* Visual Image Mockup Container with Hover-Zoom */}
                <div
                  onClick={() => handleOpenModal(item)}
                  className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden border-b border-blue-100/80 cursor-pointer"
                >
                  {/* High-Res Color-Graded Portfolio Image */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-112 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Deep Cinematic Contrast Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/30 to-transparent opacity-85 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none" />

                  {/* Abstract Mockup Placeholder HUD Overlays based on Discipline */}
                  <div className="absolute inset-0 p-3 pointer-events-none flex flex-col justify-between z-10">
                    
                    {/* Top HUD Row */}
                    <div className="flex items-center justify-between gap-2">
                      {/* Left Category Badge */}
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold font-mono-tech tracking-wider uppercase px-2.5 py-1 rounded-md bg-white/95 text-[#0052FF] border border-blue-200 shadow-md backdrop-blur-md">
                        {getCategoryIcon(item.category)}
                        {item.category}
                      </span>

                      {/* Right Discipline HUD / Abstract Mockup Marker */}
                      {item.category === 'Branding' && (
                        <span className="text-[10px] font-mono-tech text-white/90 bg-black/60 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm flex items-center gap-1">
                          <Compass className="w-3 h-3 text-amber-400" />
                          <span>GRID SPEC 1:1.618</span>
                        </span>
                      )}

                      {item.category === 'Video & Animation' && (
                        <span className="text-[10px] font-mono-tech text-white/90 bg-black/60 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm flex items-center gap-1">
                          <Film className="w-3 h-3 text-red-400 animate-pulse" />
                          <span>4K 60FPS [REC]</span>
                        </span>
                      )}

                      {item.category === 'Commercial Shoot' && (
                        <span className="text-[10px] font-mono-tech text-white/90 bg-black/60 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm flex items-center gap-1">
                          <Crosshair className="w-3 h-3 text-cyan-400" />
                          <span>50MM • f/1.4</span>
                        </span>
                      )}

                      {item.category === 'UI/UX Design' && (
                        <span className="text-[10px] font-mono-tech text-white/90 bg-black/60 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm flex items-center gap-1">
                          <Grid className="w-3 h-3 text-blue-400" />
                          <span>BENTO UI SYSTEM</span>
                        </span>
                      )}

                      {item.category === 'Social Media' && (
                        <span className="text-[10px] font-mono-tech text-white/90 bg-black/60 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm flex items-center gap-1">
                          <Smartphone className="w-3 h-3 text-rose-400" />
                          <span>9:16 VIRAL FEED</span>
                        </span>
                      )}

                      {(item.category === 'Real Estate' || item.category === 'Personal Brand') && (
                        <span className="text-[10px] font-bold font-mono-tech text-white bg-[#0A192F]/70 px-2 py-0.5 rounded border border-white/20 backdrop-blur-sm">
                          {item.duration || 'Agra Studio'}
                        </span>
                      )}
                    </div>

                    {/* Middle Abstract Grid Accent (Reveals on Hover) */}
                    <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-95 group-hover:scale-100">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-[#0052FF] text-xs font-bold font-mono-tech tracking-wider shadow-2xl border border-blue-100 backdrop-blur-md">
                        <Eye className="w-3.5 h-3.5" />
                        INSPECT MOCKUP
                      </span>
                    </div>

                    {/* Bottom Color Swatches & Metric Pill */}
                    <div className="flex items-center justify-between gap-2">
                      {/* Color Grade Swatches */}
                      {item.colorPalette && item.colorPalette.length > 0 ? (
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                          {item.colorPalette.slice(0, 4).map((c, i) => (
                            <span
                              key={i}
                              className="w-2.5 h-2.5 rounded-full border border-white/30 shadow-sm"
                              style={{ backgroundColor: c }}
                              title={c}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono-tech text-white/80 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                          {item.duration}
                        </div>
                      )}

                      {/* Verified Impact Pill */}
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0A192F] bg-white/95 px-2.5 py-1 rounded-full border border-blue-200 backdrop-blur-md shadow-md">
                        <CheckCircle2 className="w-3 h-3 text-[#0066FF] shrink-0" />
                        <span className="truncate max-w-[130px] sm:max-w-none">{item.impactMetrics}</span>
                      </span>
                    </div>
                  </div>

                  {/* Corner Blueprint Target Crosshair lines for precision tech aesthetic */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-white/20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-white/20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity" />
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tech text-[#0066FF] font-bold uppercase mb-1">
                      <span>{item.clientType}</span>
                      {item.duration && <span className="text-slate-400 font-normal">{item.duration}</span>}
                    </div>

                    <h3
                      onClick={() => handleOpenModal(item)}
                      className="font-display text-base sm:text-lg font-bold text-[#0A192F] group-hover:text-[#0052FF] uppercase mb-2 transition-colors cursor-pointer leading-snug"
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 font-normal leading-relaxed mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Tag Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-semibold font-mono-tech px-2 py-0.5 rounded bg-blue-50 text-slate-600 border border-blue-100 group-hover:border-blue-200 transition-colors"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#0052FF] border border-slate-200 hover:border-blue-200 text-xs font-bold font-mono-tech tracking-wider transition-all"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#0052FF]" />
                      <span>CASE STUDY</span>
                    </button>

                    <a
                      href={createWhatsAppUrl(
                        `Hello Shivay Private Limited, I am interested in your "${item.title}" (${item.category}) service package and would like to discuss a custom project for my company.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0052FF] hover:bg-[#0040D0] text-white text-xs font-bold font-display tracking-wider transition-all duration-200 shadow-[0_4px_14px_rgba(0,82,255,0.25)] hover:shadow-[0_6px_18px_rgba(0,82,255,0.35)]"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>BOOK THIS</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Interactive High-Res Project Preview Modal */}
      <AnimatePresence>
        {selectedMockup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMockup(null)}
              className="fixed inset-0 bg-[#0A192F]/65 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl border border-blue-200 shadow-2xl overflow-hidden flex flex-col my-auto"
            >
              {/* Modal Top Header */}
              <div className="px-6 py-4 border-b border-blue-100 bg-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono-tech font-bold bg-blue-50 text-[#0052FF] border border-blue-200 flex items-center gap-1.5">
                    {getCategoryIcon(selectedMockup.category)}
                    {selectedMockup.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0A192F] uppercase hidden sm:block truncate max-w-md">
                    {selectedMockup.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedMockup(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body with Image Showcase & Details */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Main Hero Image Frame */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-blue-100 shadow-md bg-slate-950 group">
                  <img
                    src={selectedMockup.gallery?.[activeGalleryIndex] || selectedMockup.imageUrl}
                    alt={selectedMockup.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />

                  {/* Overlay Meta Badges */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="text-xs font-bold font-mono-tech text-white bg-[#0A192F]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20">
                      {selectedMockup.clientName || selectedMockup.clientType}
                    </span>
                    <span className="text-xs font-bold font-mono-tech text-[#0052FF] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm">
                      {selectedMockup.impactMetrics}
                    </span>
                  </div>
                </div>

                {/* Gallery Thumbnails */}
                {selectedMockup.gallery && selectedMockup.gallery.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {selectedMockup.gallery.map((thumb, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveGalleryIndex(idx)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                          activeGalleryIndex === idx
                            ? 'border-[#0052FF] shadow-md scale-105 ring-2 ring-blue-400/30'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumb}
                          alt="Thumbnail"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Technical Specifications Bar */}
                {selectedMockup.techSpec && (
                  <div className="p-3.5 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-3 text-xs font-mono-tech border border-slate-800">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="text-slate-400 uppercase">SPEC:</span>
                      <span className="text-slate-200 font-medium">{selectedMockup.techSpec}</span>
                    </div>

                    {selectedMockup.colorPalette && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        {selectedMockup.colorPalette.map((col, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border border-white/20"
                            style={{ backgroundColor: col }}
                            title={col}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Case Study Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h4 className="text-xs font-mono-tech font-bold text-[#0052FF] uppercase tracking-wider mb-1">
                        PROJECT BRIEF &amp; OBJECTIVE
                      </h4>
                      <h2 className="text-xl font-display font-bold text-[#0A192F] uppercase">
                        {selectedMockup.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {selectedMockup.description}
                      </p>
                    </div>

                    {/* Scope of Work */}
                    {selectedMockup.scope && (
                      <div>
                        <h4 className="text-xs font-mono-tech font-bold text-[#0A192F] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#0052FF]" />
                          Delivered Deliverables &amp; Scope:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedMockup.scope.map((s, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-50/70 border border-blue-100 text-xs font-medium text-slate-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />
                              <span>{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Meta Details Box */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-blue-100 space-y-4 h-fit">
                    <div>
                      <span className="text-[11px] font-mono-tech text-slate-400 uppercase block">Client / Discipline</span>
                      <span className="text-xs font-bold text-[#0A192F] font-mono-tech">{selectedMockup.clientName || selectedMockup.clientType}</span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono-tech text-slate-400 uppercase block">Execution Turnaround</span>
                      <span className="text-xs font-bold text-[#0052FF] font-mono-tech">{selectedMockup.duration || 'Fast-Track Delivery'}</span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono-tech text-slate-400 uppercase block">Verified Outcome</span>
                      <span className="text-xs font-bold text-emerald-600 font-mono-tech">{selectedMockup.impactMetrics}</span>
                    </div>

                    <a
                      href={createWhatsAppUrl(
                        `Hello Shivay Private Limited, I am looking at your "${selectedMockup.title}" case study and want a similar scope for my company.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white font-bold text-xs tracking-wider shadow-md hover:shadow-lg transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>INQUIRE VIA WHATSAPP</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

