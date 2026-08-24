import React from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  ArrowUp,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  MessageSquare
} from 'lucide-react';
import {
  COMPANY_PHONE,
  COMPANY_EMAIL,
  COMPANY_INSTAGRAM,
  COMPANY_ADDRESS,
  getHeroBookingUrl
} from '../utils/whatsapp';
import { SplLogo } from './SplLogo';

interface FooterProps {
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#071328] border-t border-blue-900/50 text-slate-300 overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
      
      {/* Top Banner with Agra Luxury Slogan */}
      <div className="border-b border-blue-900/40 bg-[#0A1A36] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-400/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#00C8FF]" />
            </div>
            <div>
              <span className="text-xs font-bold font-mono-tech text-[#00C8FF] uppercase tracking-widest block">
                AGRA CREATIVE HEADQUARTERS
              </span>
              <span className="text-sm font-serif-luxury font-bold text-white tracking-wider">
                “Where Agra Meets Digital Luxury.”
              </span>
            </div>
          </div>

          <a
            href={getHeroBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] text-white font-display font-bold text-xs tracking-wider hover:from-[#0040D0] hover:to-[#00A8E0] shadow-[0_4px_16px_rgba(0,82,255,0.4)] transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>START A CONVERSATION</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Identity & Agra Roots (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <SplLogo size="sm" withGlow={true} />

              <div>
                <h3 className="font-serif-luxury text-xl font-black tracking-widest text-white uppercase">
                  SHIVAY
                </h3>
                <span className="text-[10px] font-mono-tech tracking-[0.25em] text-[#00C8FF] uppercase block font-bold">
                  PRIVATE LIMITED • SPL
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-normal leading-relaxed max-w-sm">
              Shivay Private Limited is a premium digital and creative agency from Agra, crafting high-performance websites, iconic brand identities, 3D motion media, and luxury real estate campaigns.
            </p>

            <div className="pt-2 text-xs font-mono-tech text-blue-200/70 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00C8FF]" />
              <span>Incorporated Entity • Agra, Uttar Pradesh</span>
            </div>
          </div>

          {/* Trust Pricing & Quick Access (Col 5-6) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#00C8FF] flex items-center gap-1">
              <span className="text-red-400">💯</span> 100% TRUST PLANS
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              {[
                { name: '💯 Starter Trust Pack (₹2,499)', href: '#pricing' },
                { name: '💯 Pro Growth Pack (₹6,999)', href: '#pricing' },
                { name: '💯 Elite Agency Suite (₹14,999)', href: '#pricing' },
                { name: '🌟 Client Reviews & Proof', href: '#testimonials' },
                { name: '❓ Frequently Asked Questions', href: '#faq' },
                { name: '🎁 Free First Project Offer', href: '#services' },
                { name: '✍️ Instant Booking Form', href: '#booking' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#00C8FF] transition-colors flex items-center gap-1.5"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Portfolio (Col 7-9) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#00C8FF]">
              CORE SERVICES
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-300">
              <li>Web Development</li>
              <li>Brand Identity &amp; Logo</li>
              <li>Social Media Posts</li>
              <li>4K Video &amp; 3D Motion</li>
              <li>Real Estate Campaigns</li>
              <li>Personal Branding</li>
            </ul>
          </div>

          {/* Contact Direct & Socials (Col 10-12) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#00C8FF]">
              AGRA DIRECT CONTACT
            </h4>

            <div className="space-y-2.5 text-xs text-slate-300 font-mono-tech">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00C8FF] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  25/56 Basai Khurd, Tajganj, Fatehabad Road, Agra, UP - 282001
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00C8FF] shrink-0" />
                <a href={`tel:${COMPANY_PHONE}`} className="text-white hover:text-[#00C8FF] font-semibold">
                  +91 {COMPANY_PHONE}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00C8FF] shrink-0" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="text-white hover:text-[#00C8FF] break-all font-semibold">
                  {COMPANY_EMAIL}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2245] border border-blue-400/20 text-[#00C8FF] hover:border-[#00C8FF] text-xs font-bold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram Official</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="mt-14 pt-8 border-t border-blue-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono-tech">
          <div>
            &copy; 2026 Shivay Private Limited. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="text-slate-300 hover:text-[#00C8FF] transition-colors font-medium"
              >
                Replay 3D Intro
              </button>
            )}

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-medium"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
