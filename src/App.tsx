import React, { useState, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Code splitting & Lazy Loading for heavy 3D components, canvases, and below-the-fold sections
const IntroSplash3D = lazy(() =>
  import('./components/IntroSplash3D').then((m) => ({ default: m.IntroSplash3D }))
);
const BackgroundEffect = lazy(() =>
  import('./components/BackgroundEffect').then((m) => ({ default: m.BackgroundEffect }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const AiFutureSection = lazy(() =>
  import('./components/AiFutureSection').then((m) => ({ default: m.AiFutureSection }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const BookingSection = lazy(() =>
  import('./components/BookingSection').then((m) => ({ default: m.BookingSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const ScrollToTopButton = lazy(() =>
  import('./components/ScrollToTopButton').then((m) => ({ default: m.ScrollToTopButton }))
);
const OfferModal = lazy(() =>
  import('./components/OfferModal').then((m) => ({ default: m.OfferModal }))
);
const AiConsultantModal = lazy(() =>
  import('./components/AiConsultantModal').then((m) => ({ default: m.AiConsultantModal }))
);

// Lightweight skeleton fallback for seamless section hydration without layout shifts
const SectionFallback: React.FC<{ minHeight?: string }> = ({ minHeight = 'min-h-[400px]' }) => (
  <div className={`w-full ${minHeight} flex items-center justify-center p-8`}>
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-[#0066FF] animate-spin" />
      <span className="text-[11px] font-mono-tech text-slate-400 uppercase tracking-widest">
        Loading Shivay Studio Modules...
      </span>
    </div>
  </div>
);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isAiConsultantOpen, setIsAiConsultantOpen] = useState(false);
  const [aiServiceContext, setAiServiceContext] = useState('Website Development');

  const handleOpenAiWithService = (serviceName?: string) => {
    if (serviceName) {
      setAiServiceContext(serviceName);
    }
    setIsAiConsultantOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0066FF]/20 selection:text-[#0055FF] relative">
      {/* Lazy Loaded 3D Cinematic Entrance Intro Screen */}
      {showIntro && (
        <Suspense fallback={null}>
          <IntroSplash3D onComplete={() => setShowIntro(false)} />
        </Suspense>
      )}

      {/* Lazy Loaded Interactive Background Canvas */}
      <Suspense fallback={null}>
        <BackgroundEffect />
      </Suspense>

      {/* Fast Initial Static Navbar */}
      <Navbar
        onReplayIntro={() => setShowIntro(true)}
        onOpenOffer={() => setIsOfferModalOpen(true)}
        onOpenAiConsultant={() => handleOpenAiWithService()}
      />

      {/* Main Content Area */}
      <main className="relative z-10">
        {/* Instant-load Cinematic Hero Section (Critical render path) */}
        <HeroSection
          onOpenOffer={() => setIsOfferModalOpen(true)}
          onOpenAiConsultant={() => handleOpenAiWithService()}
        />

        {/* Lazy Loaded Sections with Smooth Suspense Boundaries */}
        <Suspense fallback={<SectionFallback minHeight="min-h-[450px]" />}>
          {/* About & Leadership Glass Cards */}
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[600px]" />}>
          {/* 8 Core Interactive Services */}
          <ServicesSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[600px]" />}>
          {/* AI-Powered Future Architecture Studio */}
          <AiFutureSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[600px]" />}>
          {/* Real Estate & Creative Portfolio Showcase */}
          <PortfolioSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[500px]" />}>
          {/* Affordable Pricing Tiers & À La Carte Calculator */}
          <PricingSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[450px]" />}>
          {/* 100% Verified Agra Client Testimonials & Social Proof */}
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[450px]" />}>
          {/* Frequently Asked Questions (FAQ) & Search Filter */}
          <FaqSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[500px]" />}>
          {/* Interactive Project Booking System & WhatsApp Payload Generator */}
          <BookingSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[450px]" />}>
          {/* Corporate Headquarters Contact & Tajganj Agra Matrix */}
          <ContactSection />
        </Suspense>
      </main>

      {/* Lazy Loaded Luxury Footer */}
      <Suspense fallback={<div className="h-24 bg-[#050D1A]" />}>
        <Footer onReplayIntro={() => setShowIntro(true)} />
      </Suspense>

      {/* Interactive Floating Back-to-Top with Progress Ring */}
      <Suspense fallback={null}>
        <ScrollToTopButton />
      </Suspense>

      {/* Fixed 3D Floating WhatsApp Button (Instant) */}
      <FloatingWhatsApp />

      {/* On-Demand Lazy Modals */}
      {isOfferModalOpen && (
        <Suspense fallback={null}>
          <OfferModal
            isOpen={isOfferModalOpen}
            onClose={() => setIsOfferModalOpen(false)}
          />
        </Suspense>
      )}

      {isAiConsultantOpen && (
        <Suspense fallback={null}>
          <AiConsultantModal
            isOpen={isAiConsultantOpen}
            onClose={() => setIsAiConsultantOpen(false)}
            initialService={aiServiceContext}
          />
        </Suspense>
      )}
      
      {/* Vercel Web Analytics */}
      <Analytics />
      
      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
