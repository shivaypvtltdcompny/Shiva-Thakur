import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Search, MessageSquare, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { FAQS_DATA } from '../data/agencyData';
import { getHeroBookingUrl, COMPANY_PHONE } from '../utils/whatsapp';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Website', 'Pricing', 'General', 'Agra Office', 'Support'];

  const filteredFaqs = FAQS_DATA.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = searchQuery.trim() === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-white/90 overflow-hidden">
      {/* Soft Blurred Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/30daf8c8bea7bb67ce4347419ee51a96.jpg"
          alt="Shivay FAQ Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-25 sm:opacity-30 filter blur-[8px] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/92 via-[#F8FAFC]/75 to-[#F8FAFC]/95" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 mb-4 shadow-sm">
            <HelpCircle className="w-4 h-4 text-[#0052FF]" />
            <span className="text-xs font-bold font-mono-tech uppercase tracking-wider text-[#0052FF]">
              FREQUENTLY ASKED QUESTIONS • अक्सर पूछे जाने वाले सवाल
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#0A192F] mb-5">
            Got Questions? <span className="text-[#0052FF]">Clear Answers.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            Everything you need to know about our web development timelines, 100% trust pricing, Agra office meetings, and free first consultations.
          </p>
        </div>

        {/* Search Box & Category Filters */}
        <div className="mb-10 space-y-4">
          {/* Search Input */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question / सवाल खोजें (e.g., pricing, hosting, timeline)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-[#0052FF] focus:ring-2 focus:ring-blue-100 text-sm text-slate-800 placeholder:text-slate-400 outline-none shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono-tech text-slate-400 hover:text-slate-600 px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#0052FF] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#0052FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions List */}
        <div className="space-y-3.5">
          <AnimatePresence>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-blue-300 shadow-[0_8px_24px_rgba(0,82,255,0.1)]'
                        : 'bg-white/80 hover:bg-white border-slate-200/90 shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-50 text-[#0052FF] font-mono-tech text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#0A192F] font-sans">
                          {faq.question}
                        </h3>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100">
                            <p className="pt-2">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
                <p className="text-slate-500 text-sm">No questions matched your search term.</p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  className="mt-2 text-xs font-bold text-[#0052FF] underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#0052FF] text-white flex items-center justify-center shrink-0 shadow-md">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#0A192F]">
                Have a specific question not listed here?
              </h4>
              <p className="text-xs text-slate-600 font-sans mt-0.5">
                Chat with Shiva Tomar directly on WhatsApp for instant project estimates.
              </p>
            </div>
          </div>

          <a
            href={getHeroBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-full bg-[#0052FF] hover:bg-[#0040D0] text-white text-xs font-bold font-mono-tech tracking-wider shadow-md hover:scale-105 transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>ASK ON WHATSAPP</span>
          </a>
        </div>

      </div>
    </section>
  );
};
