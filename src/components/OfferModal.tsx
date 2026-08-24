import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, Sparkles, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { getOfferClaimUrl, createWhatsAppUrl, COMPANY_PHONE } from '../utils/whatsapp';
import { SplLogo } from './SplLogo';

interface OfferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfferModal: React.FC<OfferModalProps> = ({ isOpen, onClose }) => {
  const [brandName, setBrandName] = useState('');
  const [clientName, setClientName] = useState('');

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Shivay Private Limited! I am claiming the FIRST PROJECT SPECIAL (FREE Logo + Video + Animation).
Name: ${clientName || 'Valued Client'}
Business: ${brandName || 'My Brand'}
Please guide me on the onboarding steps.`;
    window.open(createWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#071120]/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white border border-blue-200 p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(0,82,255,0.3)] overflow-hidden"
          >
            {/* Ambient Corner Glows */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-400/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-sky-400/20 rounded-full blur-2xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <SplLogo size="xs" withGlow={false} />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider bg-blue-50 text-[#0052FF] border border-blue-200 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  LIMITED OFFER FOR NEW CLIENTS
                </span>
              </div>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black text-[#0A192F] uppercase leading-tight">
              FIRST PROJECT SPECIAL
            </h3>
            
            <div className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] uppercase mt-1">
              FREE LOGO + VIDEO + ANIMATION
            </div>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
              We provide an original vector logo design, commercial brand video reel, and animated motion sting with zero creative fee on your first agency project with Shivay Private Limited.
            </p>

            {/* Included Breakdown */}
            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-blue-100 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                <span><strong>Custom Vector Logo Suite:</strong> Full commercial master files (AI, SVG, PNG)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                <span><strong>Promotional Brand Reel:</strong> High-impact 4K social media video cut</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                <span><strong>3D Animated Logo Sting:</strong> Motion-graphics opener for videos &amp; websites</span>
              </div>
            </div>

            {/* Quick Form */}
            <form onSubmit={handleClaim} className="mt-6 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0052FF]"
                />
                <input
                  type="text"
                  placeholder="Your Business / Brand"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0052FF]"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-display font-bold text-xs tracking-wider text-white bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] hover:from-[#0040D0] hover:to-[#00A8E0] transition-all shadow-[0_4px_16px_rgba(0,82,255,0.4)]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>CLAIM NOW ON WHATSAPP ({COMPANY_PHONE})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-4 text-center text-[10px] text-slate-500 font-mono-tech flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>Direct execution by Shivay Private Limited • Agra, UP</span>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
