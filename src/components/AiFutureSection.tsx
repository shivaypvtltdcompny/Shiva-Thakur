import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Bot,
  Zap,
  Film,
  Building2,
  Palette,
  Send,
  Copy,
  Check,
  MessageSquare,
  ArrowRight,
  RefreshCw,
  Cpu,
  Layers,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { COMPANY_PHONE } from '../utils/whatsapp';
import { playDingSound, playSoftClick } from '../utils/audioFeedback';

type AiMode = 'strategy' | 'reel-script' | 'real-estate' | 'branding';

interface ModeConfig {
  id: AiMode;
  label: string;
  badge: string;
  icon: React.ElementType;
  color: string;
  description: string;
  defaultBrand: string;
  defaultIndustry: string;
  defaultExtra: string;
  promptPlaceholder: string;
}

const AI_MODES: ModeConfig[] = [
  {
    id: 'strategy',
    label: 'Digital Strategy & Tech',
    badge: 'GEMINI 3.7 FLASH',
    icon: Cpu,
    color: '#0066FF',
    description: 'Instant 3-Phase digital transformation roadmap & high-speed architecture.',
    defaultBrand: 'Taj Luxury Exporters',
    defaultIndustry: 'Global Trade & Luxury Retail',
    defaultExtra: 'Scale revenue with Next.js web portal & targeted international Meta ads',
    promptPlaceholder: 'e.g. Expand our Agra footwear manufacturing brand to pan-India market'
  },
  {
    id: 'reel-script',
    label: '4K Viral Reel Script',
    badge: 'CINEMA MOTION',
    icon: Film,
    color: '#00F0FF',
    description: 'Hook-driven scene breakdown, sound effects, voiceover & visual pacing.',
    defaultBrand: 'Mughal Crown Fine Dining',
    defaultIndustry: 'Luxury Hospitality & Cafe',
    defaultExtra: '30-second Instagram reel showing aesthetic dining & live kitchen magic',
    promptPlaceholder: 'e.g. Announce launch of our luxury boutique resort on Fatehabad Road'
  },
  {
    id: 'real-estate',
    label: 'Real Estate 3D Funnel',
    badge: 'HIGH-TICKET INVESTOR',
    icon: Building2,
    color: '#00FF88',
    description: 'Agra & NCR property launch blueprint, 3D renders & investor lead capture.',
    defaultBrand: 'Yamuna Heights Residency',
    defaultIndustry: 'High-Ticket Real Estate',
    defaultExtra: 'Attract NRI and Delhi-NCR investors for premium 4BHK sky villas',
    promptPlaceholder: 'e.g. Launch commercial shopping arcade near Taj Express Highway'
  },
  {
    id: 'branding',
    label: 'Luxury Brand Identity',
    badge: 'VISUAL PRESTIGE',
    icon: Palette,
    color: '#7C3AED',
    description: 'Color psychology, typography pairing, taglines & corporate manual concept.',
    defaultBrand: 'Aura Heritage Jewelry',
    defaultIndustry: 'Fine Jewelry & Luxury Fashion',
    defaultExtra: 'Minimalist royal visual identity with deep sapphire & champagne gold accents',
    promptPlaceholder: 'e.g. Rebrand a 25-year-old family legacy enterprise in Agra'
  }
];

export const AiFutureSection: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AiMode>('strategy');
  const [brandName, setBrandName] = useState('Taj Luxury Exporters');
  const [industry, setIndustry] = useState('Global Trade & Luxury Retail');
  const [extraDetails, setExtraDetails] = useState('Scale revenue with Next.js web portal & targeted international Meta ads');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const currentModeConfig = AI_MODES.find((m) => m.id === activeMode) || AI_MODES[0];

  const handleModeChange = (mode: ModeConfig) => {
    playSoftClick();
    setActiveMode(mode.id);
    setBrandName(mode.defaultBrand);
    setIndustry(mode.defaultIndustry);
    setExtraDetails(mode.defaultExtra);
    setGeneratedResult(null);
    setErrorMsg(null);
  };

  const handleGenerate = async () => {
    if (isLoading) return;
    playSoftClick();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/ai/studio-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: activeMode,
          brandName: brandName.trim(),
          industry: industry.trim(),
          extraDetails: extraDetails.trim()
        })
      });

      const data = await res.json();
      if (data.success && data.result) {
        setGeneratedResult(data.result);
        playDingSound();
      } else {
        setErrorMsg(data.error || 'Unable to generate strategy. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please ensure backend service is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedResult) return;
    playSoftClick();
    navigator.clipboard.writeText(generatedResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendToWhatsApp = () => {
    if (!generatedResult) return;
    playSoftClick();
    const text = encodeURIComponent(
      `*🤖 AI FUTURE STUDIO BRIEF FOR SHIVAY PRIVATE LIMITED:*\n\n` +
      `*Client:* ${brandName}\n` +
      `*Industry:* ${industry}\n` +
      `*Mode:* ${currentModeConfig.label}\n\n` +
      `*AI Generated Blueprint:*\n${generatedResult.slice(0, 800)}...\n\n` +
      `_I want to execute this project with Shivay Private Limited Agra._`
    );
    window.open(`https://wa.me/919286187959?text=${text}`, '_blank');
  };

  return (
    <section
      id="ai-future"
      className="relative py-24 sm:py-32 bg-[#0A1128] text-white overflow-hidden"
    >
      {/* Background Futuristic Ambient Gradients & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,102,255,0.25),rgba(255,255,255,0))]" />
      <div className="absolute top-1/2 -left-48 w-96 h-96 rounded-full bg-[#0066FF]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#00F0FF]/10 blur-[130px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 backdrop-blur-md mb-4 shadow-[0_0_20px_rgba(0,102,255,0.2)]">
            <Sparkles className="w-4 h-4 text-[#00F0FF] animate-pulse" />
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#00F0FF]">
              SHIVAY AI FUTURE STUDIO
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase leading-tight mb-4">
            AI-POWERED <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00F0FF] via-[#0088FF] to-[#7000FF]">FUTURE ARCHITECTURE</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Experience our proprietary Gemini-powered intelligence engine. Generate custom brand roadmaps, 
            scene-by-scene 4K viral scripts, and luxury real estate investor strategies in seconds.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto mb-10">
          {AI_MODES.map((mode) => {
            const Icon = mode.icon;
            const isSelected = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => handleModeChange(mode)}
                id={`ai-mode-${mode.id}`}
                className={`relative p-4 rounded-2xl border text-left transition-all duration-300 ${
                  isSelected
                    ? 'bg-white/10 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.25)] scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: `${mode.color}20`,
                      borderColor: `${mode.color}50`,
                      color: mode.color
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-slate-400">
                    {mode.badge}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white font-display mb-1">
                  {mode.label}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
                  {mode.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Studio Workspace Box */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-slate-900/80 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl overflow-hidden">
          
          {/* Top Status Bar */}
          <div className="px-6 py-3 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-bold uppercase">
                Active Module: <strong className="text-[#00F0FF]">{currentModeConfig.label}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <span>AGRA TAJGANJ HQ</span>
              <span>•</span>
              <span className="text-emerald-400 font-bold">100% FREE PREVIEW</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Input Form Controls */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="block text-xs font-mono-tech font-bold uppercase text-slate-300 mb-1.5">
                  Business / Brand / Project Name
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Royal Agra Footwear / Taj Villa"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech font-bold uppercase text-slate-300 mb-1.5">
                  Industry / Domain
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Real Estate / E-Commerce / Hospitality"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech font-bold uppercase text-slate-300 mb-1.5">
                  Strategic Goals &amp; Visual Tone
                </label>
                <textarea
                  rows={3}
                  value={extraDetails}
                  onChange={(e) => setExtraDetails(e.target.value)}
                  placeholder={currentModeConfig.promptPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all resize-none"
                />
              </div>

              <button
                id="generate-ai-studio-btn"
                onClick={handleGenerate}
                disabled={isLoading || !brandName.trim()}
                className={`w-full py-3.5 px-6 rounded-xl font-display text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                  isLoading
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#0066FF] via-[#00F0FF] to-[#0066FF] bg-[length:200%_auto] hover:bg-right text-slate-950 font-black shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span className="text-white">Synthesizing Architecture...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Architecture</span>
                  </>
                )}
              </button>

              {errorMsg && (
                <p className="text-xs text-red-400 font-mono-tech bg-red-950/40 p-2.5 rounded-lg border border-red-800/60">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Right: Live Interactive Output Canvas */}
            <div className="lg:col-span-7 flex flex-col min-h-[350px] rounded-2xl bg-black/40 border border-white/10 p-5 relative overflow-hidden">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#00F0FF]" />
                  <span className="text-xs font-mono-tech font-bold text-white uppercase">
                    AI Execution Blueprint
                  </span>
                </div>

                {generatedResult && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy}
                      id="ai-copy-btn"
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-mono-tech font-semibold flex items-center gap-1.5 transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Blueprint Content Area */}
              <div className="flex-1 overflow-y-auto max-h-[340px] text-xs sm:text-sm text-slate-200 leading-relaxed font-mono-tech space-y-3 pr-2">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                    <div className="w-10 h-10 rounded-full border-2 border-[#00F0FF]/30 border-t-[#00F0FF] animate-spin" />
                    <p className="text-xs font-mono-tech text-[#00F0FF] animate-pulse">
                      Generating specialized {currentModeConfig.label} with Gemini 3.7 Flash...
                    </p>
                  </div>
                ) : generatedResult ? (
                  <div className="whitespace-pre-wrap font-sans text-slate-200">
                    {generatedResult}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-2">
                    <Zap className="w-8 h-8 text-slate-600 mb-1" />
                    <p className="font-semibold text-slate-400">No blueprint generated yet</p>
                    <p className="text-[11px] max-w-sm text-slate-500">
                      Select a mode on top, configure your brand parameters, and click &ldquo;Generate AI Architecture&rdquo;.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons when result is ready */}
              {generatedResult && (
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono-tech text-slate-400">
                    Ready to build? Dispatch to Shivay Studio HQ:
                  </span>

                  <button
                    onClick={handleSendToWhatsApp}
                    id="ai-send-whatsapp-btn"
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold font-mono-tech flex items-center gap-1.5 transition-all shadow-md"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>FINALIZE ON WHATSAPP (+91 9286187959)</span>
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
