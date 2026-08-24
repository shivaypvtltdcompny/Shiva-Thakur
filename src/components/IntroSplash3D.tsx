import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { SplLogo } from './SplLogo';

interface IntroSplash3DProps {
  onComplete: () => void;
}

export const IntroSplash3D: React.FC<IntroSplash3DProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'revealing' | 'glowing' | 'transitioning'>('revealing');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Particle canvas background during intro
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate ethereal particles
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      color: Math.random() > 0.5 ? '#0066FF' : '#00C8FF'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint luxury radial vignette
      const grad = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, Math.max(width, height) / 1.5);
      grad.addColorStop(0, 'rgba(0, 102, 255, 0.12)');
      grad.addColorStop(0.5, 'rgba(0, 200, 255, 0.05)');
      grad.addColorStop(1, 'rgba(248, 250, 252, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Render floating dust particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Timeline for automatic intro flow
    const glowTimer = setTimeout(() => {
      setStage('glowing');
    }, 1200);

    const finishTimer = setTimeout(() => {
      setStage('transitioning');
      setTimeout(() => {
        onComplete();
      }, 700);
    }, 3200);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(glowTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="intro-splash-screen"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'transitioning' ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8FAFC] overflow-hidden select-none"
      >
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

        {/* Ambient Geometric Agra & Mahadev Ring */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ scale: 0.6, rotate: 0, opacity: 0 }}
            animate={{ scale: [0.8, 1.05, 1], rotate: 360, opacity: [0, 0.4, 0.25] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full border border-[#0066FF]/25 border-dashed"
          />
          <motion.div
            initial={{ scale: 0.5, rotate: 0, opacity: 0 }}
            animate={{ scale: [0.7, 0.9, 0.8], rotate: -360, opacity: [0, 0.3, 0.15] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full border border-[#00C8FF]/25"
          />
        </div>

        {/* 3D Central Emblem & Custom Original SHIVAY Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.88, rotateX: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: stage === 'glowing' ? 1.04 : 1,
            rotateX: 0,
            rotateY: [0, -6, 6, 0]
          }}
          transition={{
            duration: 2.2,
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{ perspective: 1000 }}
          className="relative z-10 flex flex-col items-center text-center px-4"
        >
          {/* Original 3D Emblem: SPL with Crown, Trident, & Shield */}
          <div className="relative mb-6">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                filter: [
                  'drop-shadow(0 10px 25px rgba(0, 82, 255, 0.3))',
                  'drop-shadow(0 15px 40px rgba(0, 82, 255, 0.55))',
                  'drop-shadow(0 10px 25px rgba(0, 82, 255, 0.3))'
                ]
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <SplLogo size="xl" withGlow={true} />
            </motion.div>
          </div>

          {/* Luxury Typography Heading */}
          <div className="relative overflow-hidden py-1">
            <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-black tracking-[0.25em] text-[#0A192F] uppercase relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#0A192F] via-[#003399] to-[#0066FF] drop-shadow-[0_2px_8px_rgba(0,102,255,0.2)]">
                SHIVAY
              </span>
              {/* Blue beam scanning across text */}
              <motion.span
                animate={{ left: ['-100%', '200%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.5 }}
                className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-[#0066FF]/40 to-transparent skew-x-[-30deg] pointer-events-none"
              />
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center gap-3 mt-2"
          >
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#0066FF]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.35em] text-[#0066FF] uppercase font-mono-tech">
              PRIVATE LIMITED
            </span>
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#0066FF]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-slate-600 text-xs sm:text-sm mt-3 tracking-[0.18em] uppercase font-medium"
          >
            Where Agra Meets Digital Luxury
          </motion.p>
        </motion.div>

        {/* Bottom Loading Progress & Skip Button */}
        <div className="absolute bottom-10 z-20 flex flex-col items-center gap-3">
          <div className="w-44 h-[3px] bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.8, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-[#0066FF] via-[#00C8FF] to-[#0066FF]"
            />
          </div>

          <button
            id="skip-intro-btn"
            onClick={onComplete}
            className="group flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#0066FF] transition-colors py-1.5 px-4 rounded-full bg-white/80 hover:bg-white border border-slate-200 shadow-sm"
          >
            <span>Enter Experience</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#0066FF]" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
