import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Send,
  MessageSquare,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { BookingFormData } from '../types';
import { SERVICES_DATA } from '../data/agencyData';
import {
  COMPANY_PHONE,
  COMPANY_EMAIL,
  formatBookingMessage,
  getBookingFormWhatsAppUrl
} from '../utils/whatsapp';

export const BookingSection: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    businessName: '',
    whatsappNumber: '',
    email: '',
    service: 'Website Development',
    projectBudget: 'Custom Quote',
    projectDetails: '',
    preferredContact: 'WhatsApp'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const sanitize = (text: string): string => {
    return text.replace(/[<>]/g, '').trim();
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.name.trim()) {
      errs.name = 'Full Name is required';
    } else if (formData.name.length > 80) {
      errs.name = 'Name must be under 80 characters';
    }

    if (!formData.whatsappNumber.trim()) {
      errs.whatsappNumber = 'WhatsApp Number is required';
    } else if (formData.whatsappNumber.replace(/\D/g, '').length < 8 || formData.whatsappNumber.replace(/\D/g, '').length > 15) {
      errs.whatsappNumber = 'Please enter a valid phone/WhatsApp number (8-15 digits)';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.projectDetails.trim()) {
      errs.projectDetails = 'Please provide a brief outline of your project';
    } else if (formData.projectDetails.length > 2000) {
      errs.projectDetails = 'Project outline cannot exceed 2000 characters';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoEmailSent, setAutoEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Trigger celebration effects
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#0052FF', '#00C8FF', '#FFFFFF', '#10B981']
    });

    // 1. Send automated Formspree / Email notification to sshivay796@gmail.com
    try {
      await fetch('https://formspree.io/f/mqkenwka', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _to: 'sshivay796@gmail.com',
          _subject: `⚡ New Project Booking from ${formData.name} - ${formData.service}`,
          client_name: formData.name,
          business_name: formData.businessName || 'Not Provided',
          whatsapp_number: formData.whatsappNumber,
          client_email: formData.email,
          selected_service: formData.service,
          project_budget: formData.projectBudget,
          preferred_contact: formData.preferredContact,
          project_details: formData.projectDetails,
          submission_time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          location_focus: 'Agra & NCR'
        }),
      });
      setAutoEmailSent(true);
    } catch {
      // Fallback gracefully without blocking user experience
      setAutoEmailSent(false);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Automatically open formatted WhatsApp message with client's pre-filled payload
    const whatsappUrl = getBookingFormWhatsAppUrl(formData);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenWhatsApp = () => {
    const url = getBookingFormWhatsAppUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(`Project Booking Request from ${formData.name} (${formData.businessName || 'Business'})`);
    const body = encodeURIComponent(formatBookingMessage(formData));
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = () => {
    const summary = formatBookingMessage(formData);
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      businessName: '',
      whatsappNumber: '',
      email: '',
      service: 'Website Development',
      projectBudget: 'Custom Quote',
      projectDetails: '',
      preferredContact: 'WhatsApp'
    });
  };

  return (
    <section id="booking" className="relative py-24 sm:py-32 bg-white/80 overflow-hidden">
      {/* Divine Background: Lord Hanuman Ji Strength & Speed (Blurred) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/30162b29cc5394a3dc92fbd32f87509c.jpg"
          alt="Lord Hanuman Ji Artwork Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-30 sm:opacity-35 filter blur-[6px] sm:blur-[8px] scale-110 transition-all duration-700"
        />
        {/* Soft Fog Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/88 via-[#F8FAFC]/70 to-[#F8FAFC]/92" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#F8FAFC]/30 to-[#F8FAFC]/85" />
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-sky-400/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#0055FF] uppercase font-mono-tech">
              INSTANT PROJECT RESERVATION
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A192F] uppercase leading-tight">
            BOOK YOUR PROJECT.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0088FF] to-[#00C8FF] block mt-1">
              IGNITE YOUR BRAND.
            </span>
          </h2>

          <p className="mt-3 text-sm text-slate-600 font-normal">
            Fill in your project details below. Your submission routes instantly to our executive team in Agra via WhatsApp &amp; verified mail.
          </p>
        </div>

        {/* Main Form Container */}
        <div className="relative rounded-3xl bg-white/95 border border-blue-100 shadow-[0_15px_45px_-10px_rgba(0,102,255,0.12)] p-6 sm:p-10 backdrop-blur-2xl">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                      Your Name <span className="text-[#0066FF]">*</span>
                    </label>
                    <input
                      type="text"
                      id="booking-name"
                      placeholder="e.g. Shiva / Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 border text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500/80 focus:border-red-500' : 'border-blue-100 focus:border-[#0066FF] focus:bg-white'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                      Business / Company Name
                    </label>
                    <input
                      type="text"
                      id="booking-business"
                      placeholder="e.g. Luxury Estates / Alpha Enterprises"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-blue-100 text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:bg-white transition-colors"
                    />
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                      WhatsApp / Phone Number <span className="text-[#0066FF]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="booking-phone"
                      placeholder="e.g. +91 9286187959"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 border text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none transition-colors ${
                        errors.whatsappNumber ? 'border-red-500/80 focus:border-red-500' : 'border-blue-100 focus:border-[#0066FF] focus:bg-white'
                      }`}
                    />
                    {errors.whatsappNumber && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.whatsappNumber}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                      Email Address <span className="text-[#0066FF]">*</span>
                    </label>
                    <input
                      type="email"
                      id="booking-email"
                      placeholder="e.g. client@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 border text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-blue-100 focus:border-[#0066FF] focus:bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                    Select Primary Service Required
                  </label>
                  <select
                    id="booking-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-blue-100 text-sm text-[#0A192F] focus:outline-none focus:border-[#0066FF] focus:bg-white transition-colors"
                  >
                    {SERVICES_DATA.map((srv) => (
                      <option key={srv.id} value={srv.title} className="bg-white text-slate-800">
                        {srv.number} — {srv.title}
                      </option>
                    ))}
                    <option value="Starter Affordable Trust Package (₹2,499)" className="bg-white text-emerald-700 font-semibold">
                      💯 Starter Affordable Trust Package (₹2,499 / $35)
                    </option>
                    <option value="Pro Growth & Video Pack (₹6,999)" className="bg-white text-[#0052FF] font-semibold">
                      💯 Pro Growth &amp; Reels Package (₹6,999 / $89) — Best Value
                    </option>
                    <option value="Elite Full-Stack Agency Suite (₹14,999)" className="bg-white text-indigo-700 font-semibold">
                      💯 Elite Full-Stack Brand &amp; Web Suite (₹14,999 / $189)
                    </option>
                    <option value="First Project Free Offer (Logo + Video + Animation)" className="bg-white text-[#0088FF] font-semibold">
                      🎁 First Project Special Offer (Free Logo + Video + Animation)
                    </option>
                  </select>
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                    Preferred Communication Channel
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['WhatsApp', 'Phone Call', 'Email'] as const).map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setFormData({ ...formData, preferredContact: method })}
                        className={`py-3 px-3 rounded-xl text-xs font-bold font-mono-tech tracking-wider border transition-all flex items-center justify-center gap-2 ${
                          formData.preferredContact === method
                            ? 'bg-blue-50 text-[#0052FF] border-[#0066FF] shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-blue-100 hover:border-blue-200'
                        }`}
                      >
                        {method === 'WhatsApp' && <MessageSquare className="w-3.5 h-3.5 text-[#0066FF]" />}
                        {method === 'Phone Call' && <Phone className="w-3.5 h-3.5 text-[#0066FF]" />}
                        {method === 'Email' && <Mail className="w-3.5 h-3.5 text-[#0066FF]" />}
                        <span>{method}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="block text-xs font-mono-tech text-slate-700 uppercase tracking-wider mb-2 font-bold">
                    Project Details &amp; Objectives <span className="text-[#0066FF]">*</span>
                  </label>
                  <textarea
                    id="booking-details"
                    rows={4}
                    placeholder="Tell us about your brand, requirements, goals, preferred timeline, or specific questions..."
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none transition-colors resize-none ${
                      errors.projectDetails ? 'border-red-500/80 focus:border-red-500' : 'border-blue-100 focus:border-[#0066FF] focus:bg-white'
                    }`}
                  />
                  {errors.projectDetails && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.projectDetails}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    id="booking-submit-btn"
                    disabled={isSubmitting}
                    className="w-full group relative inline-flex items-center justify-center gap-3 py-4 px-8 rounded-xl font-display font-bold text-sm tracking-wider text-white bg-gradient-to-r from-[#0052FF] via-[#0066FF] to-[#00A2FF] hover:from-[#0040D0] hover:to-[#008AE0] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 shadow-[0_6px_25px_rgba(0,82,255,0.35)] hover:shadow-[0_8px_35px_rgba(0,82,255,0.55)] disabled:opacity-80 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>SENDING TO GMAIL &amp; WHATSAPP...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 fill-white" />
                        <span>BOOK MY PROJECT (EMAIL &amp; WHATSAPP)</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 font-mono-tech mt-3">
                    Instant Gmail Alert to <strong>sshivay796@gmail.com</strong> &amp; WhatsApp to <strong>{COMPANY_PHONE}</strong>
                  </p>
                </div>

              </motion.form>
            ) : (
              /* Success Confirmation & Direct Dispatch Actions */
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 sm:py-8 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-[#0066FF]" />
                </div>

                <div className="max-w-xl mx-auto">
                  <div className="text-xs font-mono-tech text-[#0052FF] font-bold uppercase tracking-widest mb-1">
                    BOOKING PREPARED SUCCESSFULLY
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 font-normal">
                    Your project details for <strong className="text-[#0A192F]">{formData.service}</strong> have been synthesized. Click below to initiate your direct conversation with Shivay Private Limited.
                  </p>
                </div>

                {/* Preformatted Summary Box */}
                <div className="max-w-lg mx-auto p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-left font-mono-tech text-xs text-slate-700 space-y-1.5 relative">
                  <div className="text-[10px] text-[#0052FF] uppercase font-bold border-b border-blue-100 pb-1 mb-2 flex items-center justify-between">
                    <span>Generated Booking Payload</span>
                    <button
                      onClick={handleCopySummary}
                      className="text-slate-500 hover:text-[#0052FF] flex items-center gap-1 font-semibold"
                    >
                      {copied ? <Check className="w-3 h-3 text-[#0066FF]" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div><strong className="text-slate-500">Name:</strong> {formData.name}</div>
                  <div><strong className="text-slate-500">Business:</strong> {formData.businessName || 'N/A'}</div>
                  <div><strong className="text-slate-500">WhatsApp:</strong> {formData.whatsappNumber}</div>
                  <div><strong className="text-slate-500">Email:</strong> {formData.email}</div>
                  <div><strong className="text-slate-500">Service:</strong> {formData.service}</div>
                  <div><strong className="text-slate-500">Contact:</strong> {formData.preferredContact}</div>
                  <div className="line-clamp-2"><strong className="text-slate-500">Details:</strong> {formData.projectDetails}</div>
                </div>

                {/* Instant Actions */}
                <div className="max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleOpenWhatsApp}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#0088FF] text-white font-display font-bold text-xs tracking-wider hover:from-[#0040D0] hover:to-[#0070E0] shadow-[0_4px_16px_rgba(0,82,255,0.35)] transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>LAUNCH WHATSAPP</span>
                  </button>

                  <button
                    onClick={handleSendEmail}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white text-slate-700 border border-blue-200 hover:border-[#0066FF] font-display font-bold text-xs tracking-wider transition-all shadow-sm"
                  >
                    <Mail className="w-4 h-4 text-[#0066FF]" />
                    <span>TRANSMIT VIA EMAIL</span>
                  </button>
                </div>

                <div>
                  <button
                    onClick={handleReset}
                    className="text-xs text-slate-500 hover:text-[#0052FF] underline transition-colors font-medium"
                  >
                    Book another service or modify details
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
