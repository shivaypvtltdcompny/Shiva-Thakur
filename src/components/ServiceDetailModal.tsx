import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Share2,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Copy,
  Check,
  Globe,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Send,
  Eye
} from 'lucide-react';
import { ServiceItem } from '../types';
import { getServiceDiscussUrl, COMPANY_PHONE } from '../utils/whatsapp';
import { updateMetaForService } from '../utils/metaTags';
import { playSoftClick } from '../utils/audioFeedback';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService?: (serviceName: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'preview'>('overview');

  useEffect(() => {
    if (service) {
      updateMetaForService(service);
      // Update URL search param without full reload
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.set('service', service.id);
      window.history.replaceState({}, '', newUrl.toString());
    } else {
      updateMetaForService(null);
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete('service');
      window.history.replaceState({}, '', newUrl.toString());
    }

    return () => {
      updateMetaForService(null);
    };
  }, [service]);

  if (!service) return null;

  const currentUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/?service=${service.id}`
    : `https://ais-pre-mfrriwbxo2z5vbtjncx2u6-212939145609.asia-east1.run.app/?service=${service.id}`;

  const shareTitle = service.ogTitle || `${service.title} | Shivay Private Limited Agra`;
  const shareDesc = service.ogDescription || service.shortDesc;

  const handleCopyLink = () => {
    playSoftClick();
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    playSoftClick();
    const text = encodeURIComponent(`Check out *${shareTitle}* by Shivay Private Limited Agra:\n${shareDesc}\n\n👉 View Service: ${currentUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleShareTwitter = () => {
    playSoftClick();
    const text = encodeURIComponent(`Explore ${service.title} by Shivay Private Limited (@ShivayAgra) — Agra's Premier Digital & Creative Agency:\n${currentUrl}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const handleShareLinkedIn = () => {
    playSoftClick();
    const url = encodeURIComponent(currentUrl);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const handleShareFacebook = () => {
    playSoftClick();
    const url = encodeURIComponent(currentUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleBookClick = () => {
    playSoftClick();
    onClose();
    if (onBookService) {
      onBookService(service.title);
    } else {
      const el = document.getElementById('booking');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-md">
        
        {/* Modal Backdrop click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-3xl rounded-3xl bg-white border border-blue-100 shadow-[0_20px_60px_rgba(0,82,255,0.2)] overflow-hidden my-auto"
        >
          {/* Top Banner with Image Header */}
          <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-900">
            <img
              src={service.ogImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop'}
              alt={service.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

            {/* Top Close Button */}
            <button
              onClick={onClose}
              id="close-service-modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Service Tag & Title Overlay */}
            <div className="absolute bottom-4 left-6 right-6 z-10">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0052FF] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                  {service.tag}
                </span>
                <span className="text-white/80 font-mono-tech text-xs font-bold">
                  {service.number} • SHIVAY AGRA
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-display text-white tracking-tight leading-tight uppercase">
                {service.title}
              </h2>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="flex items-center justify-between px-6 py-2.5 bg-slate-50 border-b border-slate-200/80">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#0052FF] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                Service Overview
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'preview'
                    ? 'bg-[#0052FF] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                Social Share &amp; OG Preview
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-emerald-600 text-xs font-mono-tech font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Trust Delivery</span>
            </div>
          </div>

          {/* Modal Body Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
            {activeTab === 'overview' ? (
              <>
                {/* Description */}
                <div>
                  <h4 className="text-xs font-mono-tech font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Executive Scope &amp; Craftsmanship
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {service.fullDesc}
                  </p>
                </div>

                {/* Grid: Deliverables + Key Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Features */}
                  <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                    <h5 className="text-xs font-bold font-mono-tech text-[#0052FF] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Key Capabilities Included
                    </h5>
                    <ul className="space-y-2">
                      {service.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0052FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <h5 className="text-xs font-bold font-mono-tech text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-slate-600" />
                      Standard Deliverables
                    </h5>
                    <ul className="space-y-2">
                      {service.deliverables.map((deliv, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF] shrink-0 mt-1.5" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              /* Social Share & Open Graph Preview Tab */
              <div className="space-y-5">
                <div>
                  <h4 className="text-xs font-mono-tech font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Live Open Graph Preview (WhatsApp / Meta / Twitter / LinkedIn)
                  </h4>
                  <p className="text-xs text-slate-500">
                    When this service page link is shared on social media, platforms automatically render this preview card:
                  </p>
                </div>

                {/* Simulated Social Media Open Graph Preview Card */}
                <div className="rounded-2xl border border-slate-300/80 bg-white overflow-hidden shadow-md max-w-lg mx-auto">
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                      src={service.ogImage}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white font-mono-tech text-[10px]">
                      shivayprivatelimited.com
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 border-t border-slate-200">
                    <p className="text-[11px] font-mono-tech text-[#0052FF] font-bold uppercase truncate">
                      {service.tag} • SHIVAY PRIVATE LIMITED AGRA
                    </p>
                    <h5 className="text-sm font-bold text-slate-900 line-clamp-1 mt-0.5">
                      {shareTitle}
                    </h5>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {shareDesc}
                    </p>
                  </div>
                </div>

                {/* Share Link Direct Copy */}
                <div className="p-3.5 rounded-2xl bg-slate-100/80 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono-tech text-slate-500 uppercase block">
                      Direct Service URL
                    </span>
                    <p className="text-xs font-mono text-slate-800 truncate font-semibold">
                      {currentUrl}
                    </p>
                  </div>
                  <button
                    onClick={handleCopyLink}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs font-mono-tech font-bold transition-all flex items-center gap-1.5 ${
                      copied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0052FF] hover:bg-[#0040D0] text-white shadow-sm'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY LINK</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 1-Click Social Media Share Buttons */}
                <div>
                  <span className="text-xs font-mono-tech font-bold text-slate-600 block mb-3">
                    One-Click Share to Social Media:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <button
                      onClick={handleShareWhatsApp}
                      className="px-3 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold font-mono-tech flex items-center justify-center gap-1.5 transition-all shadow-sm"
                    >
                      <span>💬 WhatsApp</span>
                    </button>
                    <button
                      onClick={handleShareTwitter}
                      className="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold font-mono-tech flex items-center justify-center gap-1.5 transition-all shadow-sm"
                    >
                      <span>𝕏 Twitter</span>
                    </button>
                    <button
                      onClick={handleShareLinkedIn}
                      className="px-3 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold font-mono-tech flex items-center justify-center gap-1.5 transition-all shadow-sm"
                    >
                      <span>💼 LinkedIn</span>
                    </button>
                    <button
                      onClick={handleShareFacebook}
                      className="px-3 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#1565C0] text-white text-xs font-bold font-mono-tech flex items-center justify-center gap-1.5 transition-all shadow-sm"
                    >
                      <span>📘 Facebook</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="text-xs font-mono-tech text-slate-500">
                Direct WhatsApp Dispatch: <strong className="text-slate-800">{COMPANY_PHONE}</strong>
              </p>
              <p className="text-[11px] text-[#0052FF] font-semibold">
                HQ: 25/56 Basai Khurd, Tajganj, Agra
              </p>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <a
                href={getServiceDiscussUrl(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-white border border-blue-200 hover:border-[#0052FF] text-[#0052FF] text-xs font-bold font-mono-tech flex items-center justify-center gap-1.5 transition-all shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>CHAT ON WHATSAPP</span>
              </a>

              <button
                onClick={handleBookClick}
                className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0040D0] text-white text-xs font-bold font-display tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>BOOK SERVICE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
