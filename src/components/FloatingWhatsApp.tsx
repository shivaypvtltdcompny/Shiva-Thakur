import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Sparkles, X } from 'lucide-react';
import { getHeroBookingUrl, COMPANY_PHONE } from '../utils/whatsapp';
import { playSoftWhoosh, playDingSound } from '../utils/audioFeedback';

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  angle: number;
  distance: number;
}

interface RippleRing {
  id: number;
  x: number;
  y: number;
}

export const FloatingWhatsApp: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });
  const [isWithinProximity, setIsWithinProximity] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [ripples, setRipples] = useState<RippleRing[]>([]);
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const lastAudioTriggerRef = useRef<number>(0);

  const triggerClickBurst = (e: React.MouseEvent<HTMLAnchorElement>) => {
    playDingSound();

    // Trigger momentary tactile flash effect
    setIsFlashing(true);
    setTimeout(() => {
      setIsFlashing(false);
    }, 280);

    const rect = buttonRef.current?.getBoundingClientRect();
    const originX = rect ? rect.width / 2 : 32;
    const originY = rect ? rect.height / 2 : 32;

    const burstId = Date.now();

    // Create dual ripple shockwaves
    const newRipple: RippleRing = {
      id: burstId,
      x: originX,
      y: originY,
    };
    setRipples((prev) => [...prev, newRipple]);

    // Create 16 radial burst particles with randomized trajectory and color
    const colors = ['#00C8FF', '#0052FF', '#38BDF8', '#FFFFFF', '#60A5FA', '#93C5FD'];
    const newParticles: BurstParticle[] = Array.from({ length: 16 }, (_, i) => {
      const angle = (i * 360) / 16 + (Math.random() * 20 - 10);
      const distance = 45 + Math.random() * 40;
      const size = 3 + Math.random() * 4;
      const color = colors[Math.floor(Math.random() * colors.length)];
      return {
        id: burstId + i,
        x: originX,
        y: originY,
        color,
        size,
        angle: (angle * Math.PI) / 180,
        distance,
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);

    // Clean up particles and ripples after animation completes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== burstId));
      setParticles((prev) => prev.filter((p) => p.id < burstId || p.id >= burstId + 16 ? p.id !== burstId : false));
    }, 850);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      const magneticRadius = 100; // 100px proximity pull zone

      if (distance < magneticRadius) {
        setIsWithinProximity(true);
        // Play whoosh audio once when entering proximity radius
        const now = Date.now();
        if (now - lastAudioTriggerRef.current > 600) {
          playSoftWhoosh();
          lastAudioTriggerRef.current = now;
        }

        // Magnetic pull calculation: proportional to distance (max ~22px pull)
        const intensity = Math.pow(1 - distance / magneticRadius, 1.2);
        const pullX = (e.clientX - centerX) * 0.42 * intensity;
        const pullY = (e.clientY - centerY) * 0.42 * intensity;
        setMagneticOffset({ x: pullX, y: pullY });
      } else {
        setIsWithinProximity(false);
        setMagneticOffset({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsWithinProximity(false);
      setMagneticOffset({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none pointer-events-none">
      
      {/* Floating Tooltip / Micro-notification */}
      <AnimatePresence>
        {(isHovered || showNotification) && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="pointer-events-auto hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 border border-blue-200 shadow-[0_10px_30px_rgba(0,82,255,0.2)] backdrop-blur-xl text-left"
          >
            <div className="w-2 h-2 rounded-full bg-[#0066FF] animate-ping" />
            <div>
              <div className="text-[11px] font-bold text-[#0A192F] font-display uppercase tracking-wider flex items-center gap-1.5">
                <span>Book Your Project</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-50 text-[#0066FF] font-mono-tech font-bold border border-blue-200">
                  ONLINE
                </span>
              </div>
              <div className="text-[10px] text-slate-500 font-mono-tech">
                Chat with Shivay Team • {COMPANY_PHONE}
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="ml-1 text-slate-400 hover:text-slate-700 p-1"
              aria-label="Close notification"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Magnetic 3D Sphere Button Container */}
      <motion.div
        animate={{
          scale: isHovered ? 1.04 : isWithinProximity ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
        className="pointer-events-auto relative"
      >
        <motion.a
          ref={buttonRef}
          id="floating-whatsapp-btn"
          href={getHeroBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => {
            setIsHovered(true);
            playSoftWhoosh();
          }}
          onMouseLeave={() => setIsHovered(false)}
          onClick={triggerClickBurst}
          animate={{
            x: magneticOffset.x,
            y: magneticOffset.y,
            scale: isHovered ? 1.12 : isWithinProximity ? 1.06 : 1,
            rotate: isHovered ? [0, -3, 3, 0] : 0,
          }}
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 22,
            mass: 0.45,
            rotate: { duration: 0.35, ease: 'easeInOut' },
          }}
          whileHover={{
            scale: 1.14,
            transition: { duration: 0.2, ease: 'easeOut' },
          }}
          whileTap={{ scale: 0.88 }}
          className={`relative group w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#0052FF] via-[#0066FF] to-[#00A2FF] border-2 flex items-center justify-center cursor-pointer overflow-visible transition-all duration-300 ${
            isFlashing
              ? 'border-[#00F0FF] shadow-[0_0_35px_rgba(255,255,255,0.95)] ring-4 ring-white/60'
              : 'border-white shadow-[0_6px_25px_rgba(0,82,255,0.45)] hover:shadow-[0_12px_40px_rgba(0,82,255,0.7)]'
          }`}
        >
          {/* Momentary Tactile Click Flash Effect */}
          <AnimatePresence>
            {isFlashing && (
              <motion.span
                initial={{ opacity: 1, scale: 0.95 }}
                animate={{ opacity: [1, 0.9, 0], scale: [0.95, 1.05, 1.1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-white via-[#E0F2FE] to-[#00F0FF] shadow-[0_0_30px_#FFFFFF] z-20 pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Ripple Expansion Shockwaves on Click */}
          <AnimatePresence>
            {ripples.map((ripple) => (
              <React.Fragment key={`ripple-${ripple.id}`}>
                {/* Primary Fast Shockwave */}
                <motion.span
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 2.8, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.1, 0.8, 0.2, 1] }}
                  className="absolute inset-0 rounded-full border-2 border-[#00C8FF] bg-gradient-to-r from-[#0052FF]/30 to-[#00E5FF]/20 pointer-events-none z-0"
                />
                {/* Secondary Outer Ripple Ring */}
                <motion.span
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 3.6, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
                  className="absolute inset-0 rounded-full border border-sky-300/80 pointer-events-none z-0"
                />
              </React.Fragment>
            ))}
          </AnimatePresence>

          {/* Radial Particle Burst on Click */}
          <AnimatePresence>
            {particles.map((particle) => {
              const targetX = Math.cos(particle.angle) * particle.distance;
              const targetY = Math.sin(particle.angle) * particle.distance;
              return (
                <motion.span
                  key={`particle-${particle.id}`}
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                  }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: [1, 1.4, 0],
                    opacity: [1, 0.9, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.75,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    backgroundColor: particle.color,
                    width: particle.size,
                    height: particle.size,
                    boxShadow: `0 0 10px ${particle.color}`,
                  }}
                  className="absolute rounded-full pointer-events-none z-20"
                />
              );
            })}
          </AnimatePresence>

          {/* Ambient pulse ring */}
          <span className={`absolute inset-0 rounded-full bg-[#0066FF]/30 pointer-events-none ${isWithinProximity ? 'animate-ping' : 'animate-pulse'}`} />

          {/* Magnetic Aura Glow when cursor is within proximity */}
          {isWithinProximity && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.3 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/40 to-sky-300/40 blur-md pointer-events-none"
            />
          )}

          {/* Glossy light highlight */}
          <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-white/40 blur-sm pointer-events-none" />

          {/* WhatsApp Vector Icon in Pure White */}
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform duration-300 drop-shadow-md relative z-10"
            fill="currentColor"
          >
            <path d="M12.031 2C6.5 2 2 6.5 2 12.031C2 13.804 2.464 15.467 3.273 16.918L2.062 21.367L6.625 20.172C8.031 21.031 9.688 21.531 11.438 21.531H11.469C17 21.531 21.5 17.031 21.5 11.5C21.5 6.469 17.25 2 12.031 2ZM12.031 19.875C10.5 19.875 9.047 19.469 7.781 18.703L7.5 18.531L4.781 19.25L5.516 16.609L5.328 16.312C4.484 14.969 4.047 13.422 4.047 11.828C4.047 7.422 7.625 3.844 12.031 3.844C14.172 3.844 16.172 4.672 17.688 6.188C19.203 7.703 20.031 9.703 20.031 11.844C20.031 16.281 16.453 19.875 12.031 19.875ZM16.406 14.344C16.172 14.219 15.016 13.656 14.812 13.562C14.594 13.484 14.438 13.438 14.281 13.672C14.125 13.906 13.672 14.438 13.531 14.594C13.406 14.734 13.266 14.766 13.031 14.641C12.797 14.516 12.031 14.266 11.141 13.469C10.438 12.844 9.969 12.078 9.828 11.844C9.703 11.609 9.812 11.484 9.938 11.359C10.047 11.25 10.188 11.078 10.312 10.938C10.641 10.375 10.594 10.234 10.531 10.109C10.469 9.984 10.016 8.875 9.828 8.422C9.641 7.984 9.453 8.047 9.312 8.047C9.188 8.047 9.031 8.031 8.875 8.031C8.719 8.031 8.469 8.094 8.25 8.328C8.031 8.562 7.422 9.141 7.422 10.312C7.422 11.484 8.281 12.609 8.406 12.766C8.531 12.922 10.094 15.344 12.5 16.375C13.078 16.625 13.516 16.781 13.875 16.891C14.453 17.078 14.984 17.047 15.406 16.984C15.875 16.922 16.844 16.406 17.047 15.828C17.25 15.25 17.25 14.75 17.188 14.641C17.109 14.547 16.969 14.469 16.406 14.344Z" />
          </svg>
        </motion.a>
      </motion.div>

    </div>
  );
};
