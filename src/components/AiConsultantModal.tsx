import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Bot,
  Send,
  X,
  MessageSquare,
  Zap,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { createWhatsAppUrl, COMPANY_PHONE } from '../utils/whatsapp';

interface AiConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AiConsultantModal: React.FC<AiConsultantModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [brandName, setBrandName] = useState('');
  const [industry, setIndustry] = useState('');
  const [selectedService, setSelectedService] = useState(initialService || 'Website Development');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Set initial welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'ai',
          text: `Namaste! I am **Shivay AI**, the digital strategist for **Shivay Private Limited** in Agra.\n\nTell me about your business or brand goals, and I will generate an instant creative roadmap, tech architecture, or marketing growth plan powered by Gemini AI!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputText;
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputText('');
    setIsLoading(true);

    try {
      // Build conversation history format
      const historyPayload = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const res = await fetch('/api/ai/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          brandName: brandName.trim(),
          industry: industry.trim(),
          serviceInterest: selectedService,
          conversationHistory: historyPayload
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Unable to connect to Gemini API');
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Error generating AI strategy:', err);
      setErrorMsg(err?.message || 'Failed to connect with Gemini AI.');
      const fallbackAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `We are ready to build something iconic for ${brandName || 'your brand'}. For instant white-glove scoping, connect directly with Shiva Thakur and our leadership team on WhatsApp at +91 ${COMPANY_PHONE}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackAiMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleCopyChat = () => {
    const chatText = messages
      .map((m) => `${m.sender === 'user' ? 'Client' : 'Shivay AI'}: ${m.text}`)
      .join('\n\n');
    navigator.clipboard.writeText(chatText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSendToWhatsApp = () => {
    const lastAiMsg = [...messages].reverse().find((m) => m.sender === 'ai');
    const msg = `Hello Shivay Private Limited! I consulted your Gemini AI Strategist for my project.
Brand: ${brandName || 'My Brand'}
Service Interest: ${selectedService}
AI Strategy Summary: ${lastAiMsg ? lastAiMsg.text.slice(0, 300) + '...' : 'Interested in scoping our digital project.'}
Let's discuss onboarding and pricing!`;
    window.open(createWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="relative z-10 w-full max-w-3xl h-[85vh] max-h-[750px] rounded-3xl bg-white border border-blue-200 shadow-[0_20px_60px_-15px_rgba(0,82,255,0.25)] flex flex-col overflow-hidden"
          >
            {/* Ambient Lighting */}
            <div className="absolute top-0 right-1/4 w-80 h-40 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-80 h-40 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

            {/* Modal Header */}
            <div className="relative z-10 px-5 sm:px-7 py-4 border-b border-blue-100 bg-white/95 backdrop-blur-md flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00A2FF] text-white flex items-center justify-center shadow-[0_4px_16px_rgba(0,82,255,0.3)]">
                  <Bot className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0A192F] uppercase tracking-wider">
                      Shivay AI Strategist
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono-tech font-bold bg-blue-50 text-[#0052FF] border border-blue-200">
                      <Sparkles className="w-2.5 h-2.5" />
                      GEMINI CONNECTED
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono-tech">
                    Live Creative Blueprint &amp; Project Scoping Engine
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyChat}
                  title="Copy consultation notes"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {isCopied ? <Check className="w-4 h-4 text-[#0052FF]" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Optional Metadata Row for personalized prompts */}
            <div className="px-5 sm:px-7 py-2.5 bg-slate-50 border-b border-blue-100 flex flex-wrap items-center gap-2 text-xs">
              <input
                type="text"
                placeholder="Brand / Company Name"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0052FF] w-36 sm:w-44"
              />
              <input
                type="text"
                placeholder="Industry (e.g., Real Estate, Fashion)"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0088FF] w-36 sm:w-48"
              />
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-[#0A192F] focus:outline-none focus:border-[#0052FF]"
              >
                <option value="Website Development">Website Development</option>
                <option value="Graphic Design & Creatives">Graphic Design &amp; Creatives</option>
                <option value="Social Media Marketing">Social Media Marketing</option>
                <option value="4K Video & 3D Animation">4K Video &amp; 3D Animation</option>
                <option value="Real Estate Marketing">Real Estate Marketing</option>
                <option value="Brand Identity System">Brand Identity System</option>
                <option value="Personal Brand Portal">Personal Brand Portal</option>
                <option value="High-ROI Advertising">High-ROI Advertising</option>
              </select>
            </div>

            {/* Messages Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 font-sans text-sm bg-slate-50/50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 mt-0.5 text-[#0052FF]">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-[#0052FF] via-[#0070FF] to-[#0099FF] text-white font-medium shadow-[0_4px_16px_rgba(0,82,255,0.25)]'
                        : 'bg-white border border-blue-100 text-slate-700 shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-line text-xs sm:text-sm">
                      {msg.text}
                    </div>
                    <span
                      className={`block text-[10px] mt-2 font-mono-tech ${
                        msg.sender === 'user' ? 'text-blue-100 text-right' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 text-[#0052FF] animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-blue-100 text-xs text-[#0052FF] font-mono-tech flex items-center gap-2 shadow-sm">
                    <span>Generating Gemini strategic blueprint...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-mono-tech">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Inspiration Pills */}
            <div className="px-4 py-2 border-t border-blue-100 bg-white flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-mono-tech text-[#0052FF] uppercase tracking-wider shrink-0 flex items-center gap-1 font-bold">
                <Zap className="w-3 h-3" /> Quick Prompts:
              </span>
              {[
                'Outline a 30-day viral reel plan',
                'Suggest a luxury web stack & UI tone',
                'Real estate 3D project launch plan',
                'How to claim the Free First Project Special?'
              ].map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickPrompt(pill)}
                  disabled={isLoading}
                  className="px-2.5 py-1 rounded-full text-[11px] bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-[#0052FF] border border-slate-200 hover:border-blue-300 whitespace-nowrap transition-colors"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Bottom Input & Action Bar */}
            <div className="p-4 sm:p-5 bg-white border-t border-blue-100 flex flex-col sm:flex-row items-center gap-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="w-full flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask for an architectural roadmap, branding angle, or tech stack..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#0052FF] transition-colors"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#0088FF] hover:from-[#0040D0] hover:to-[#0070E0] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold flex items-center justify-center transition-all shadow-[0_4px_14px_rgba(0,82,255,0.3)]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Instant WhatsApp Finalizer */}
              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 text-[#0052FF] hover:bg-blue-100 text-xs font-mono-tech font-bold tracking-wider transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>FINALIZE ON WHATSAPP</span>
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
