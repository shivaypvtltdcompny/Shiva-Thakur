import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  Instagram,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
  Navigation,
  ShieldCheck,
  Clock
} from 'lucide-react';
import {
  COMPANY_PHONE,
  COMPANY_EMAIL,
  COMPANY_INSTAGRAM,
  COMPANY_ADDRESS,
  getHeroBookingUrl
} from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-slate-50/80 overflow-hidden">
      {/* Divine Background: Lord Hanuman Ji Watercolor Majesty (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/30162b29cc5394a3dc92fbd32f87509c.jpg"
          alt="Lord Hanuman Ji Royal Art Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35 sm:opacity-40 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Fog Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/85 via-[#F8FAFC]/65 to-[#F8FAFC]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-sky-400/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
              COMMENCE ENGAGEMENT
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
            LET'S BUILD{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF]">
              SOMETHING ICONIC.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal">
            Headquartered in Agra's prestigious Tajganj corridor, Shivay Private Limited delivers world-class creative technology services. Reach out directly today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Company Details Glass Card (Col 1-7) */}
          <div className="lg:col-span-7 rounded-3xl bg-white/95 border border-blue-100 p-7 sm:p-10 backdrop-blur-2xl flex flex-col justify-between shadow-[0_15px_45px_-10px_rgba(0,102,255,0.1)]">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-blue-100 mb-8">
                <div>
                  <span className="text-[10px] font-mono-tech text-[#0052FF] uppercase tracking-widest font-bold">
                    CORPORATE HEADQUARTERS
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-black text-[#0A192F] uppercase mt-1">
                    SHIVAY PRIVATE LIMITED
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#0066FF]" />
                </div>
              </div>

              {/* Contact Information List */}
              <div className="space-y-6">
                {/* Physical Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-[#0066FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-wider font-bold">
                      Office Location
                    </div>
                    <p className="text-sm font-bold text-[#0A192F] mt-1 leading-relaxed">
                      25/56 Basai Khurd, Tajganj,<br />
                      Fatehabad Road, Agra, Uttar Pradesh - 282001
                    </p>
                    <span className="inline-block mt-1 text-[11px] text-[#0066FF] font-mono-tech font-semibold">
                      Near Tajganj Heritage Zone &amp; Fatehabad Commercial Belt
                    </span>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <Mail className="w-5 h-5 text-[#0066FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-wider font-bold">
                      Official Inquiries
                    </div>
                    <a
                      href={`mailto:${COMPANY_EMAIL}`}
                      className="text-sm font-bold text-[#0A192F] hover:text-[#0052FF] transition-colors mt-1 block font-mono-tech"
                    >
                      {COMPANY_EMAIL}
                    </a>
                  </div>
                </div>

                {/* WhatsApp & Call */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5 text-[#0066FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-wider font-bold">
                      Direct WhatsApp / Phone
                    </div>
                    <a
                      href={`tel:${COMPANY_PHONE}`}
                      className="text-base font-bold text-[#0A192F] hover:text-[#0052FF] transition-colors mt-1 block font-mono-tech"
                    >
                      +91 {COMPANY_PHONE}
                    </a>
                    <span className="text-[11px] text-slate-500">
                      Available Mon – Sat, 9:00 AM – 8:00 PM IST
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-8 mt-8 border-t border-blue-100">
              {/* WhatsApp Button */}
              <a
                id="contact-chat-whatsapp"
                href={getHeroBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white font-display font-bold text-xs tracking-wider hover:from-[#0040D0] hover:to-[#0070E0] transition-all shadow-[0_4px_16px_rgba(0,82,255,0.35)]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>CHAT ON WHATSAPP</span>
              </a>

              {/* Email Us */}
              <a
                id="contact-email-us"
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-50 text-[#0052FF] border border-blue-200 hover:border-[#0052FF] font-display font-bold text-xs tracking-wider transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 text-[#0066FF]" />
                <span>EMAIL US</span>
              </a>

              {/* Instagram Button */}
              <a
                id="contact-view-instagram"
                href={COMPANY_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-slate-700 border border-blue-200 hover:border-blue-300 font-display font-bold text-xs tracking-wider transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4 text-[#0088FF]" />
                <span>VIEW INSTAGRAM</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Interactive Map Visual & Tajganj Agra Guide (Col 8-12) */}
          <div className="lg:col-span-5 rounded-3xl bg-white/95 border border-blue-100 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-[0_15px_45px_-10px_rgba(0,102,255,0.08)]">
            
            {/* Background Map Grid & Architecture Silhouette */}
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono-tech text-[#0052FF] uppercase tracking-wider font-bold">
                  Location Matrix
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech font-semibold bg-blue-50 text-slate-600 border border-blue-100">
                  Pin: 282001
                </span>
              </div>

              <h4 className="font-display text-xl font-bold text-[#0A192F] uppercase mb-2">
                Agra Executive Studio
              </h4>

              <p className="text-xs text-slate-600 font-normal leading-relaxed mb-6">
                Situated along the prime Fatehabad Road corridor in Tajganj, Agra, our agency coordinates digital campaigns for clients across India and globally.
              </p>

              {/* Stylized Interactive Map Mockup */}
              <div className="relative rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50/50 to-slate-100 border border-blue-200 p-6 overflow-hidden min-h-[190px] flex flex-col justify-between shadow-inner">
                
                {/* Glowing Radar Sweep */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-44 h-44 rounded-full border border-[#0052FF]/20 animate-ping opacity-30" />
                  <div className="w-28 h-28 rounded-full border border-[#0088FF]/30" />
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-slate-600 font-medium">
                  <span>Fatehabad Road</span>
                  <span className="text-[#0052FF] font-bold">● Tajganj, Agra</span>
                </div>

                {/* Central Pin */}
                <div className="relative z-10 my-auto flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white flex items-center justify-center shadow-[0_4px_16px_rgba(0,82,255,0.4)] animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-[#0A192F] font-mono-tech bg-white/95 px-2.5 py-0.5 rounded border border-blue-200 shadow-sm">
                    SHIVAY PVT. LTD.
                  </span>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-slate-500">
                  <span>27.1590° N, 78.0460° E</span>
                  <span>Taj Corridor</span>
                </div>
              </div>
            </div>

            {/* Quick Instagram Preview Teaser */}
            <div className="mt-6 pt-4 border-t border-blue-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#0066FF]" />
                <span className="text-xs text-slate-600 font-medium">Follow on Instagram</span>
              </div>
              <a
                href={COMPANY_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#0052FF] hover:underline flex items-center gap-1"
              >
                <span>@shivay_official</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
