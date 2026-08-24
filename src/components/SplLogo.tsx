import React from 'react';

interface SplLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  showText?: boolean;
  withGlow?: boolean;
}

export const SplLogo: React.FC<SplLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
  withGlow = true,
}) => {
  const sizeClasses = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-32 h-32',
    '2xl': 'w-48 h-48 sm:w-56 sm:h-56',
    custom: '',
  };

  return (
    <div className={`relative inline-flex items-center gap-3 ${className}`}>
      {/* Outer ambient glow */}
      {withGlow && (
        <div className="absolute inset-0 bg-blue-500/25 rounded-full blur-xl pointer-events-none scale-110" />
      )}

      {/* SVG Emblem Component */}
      <div className={`relative shrink-0 ${sizeClasses[size]} select-none transition-transform duration-300 hover:scale-105`}>
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full drop-shadow-[0_8px_20px_rgba(0,82,255,0.28)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="splRoyalBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0052FF" />
              <stop offset="35%" stopColor="#0077FF" />
              <stop offset="70%" stopColor="#0040D0" />
              <stop offset="100%" stopColor="#002888" />
            </linearGradient>

            <linearGradient id="splElectricSky" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C8FF" />
              <stop offset="50%" stopColor="#0088FF" />
              <stop offset="100%" stopColor="#0044EE" />
            </linearGradient>

            <linearGradient id="splChromeSilver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="70%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id="splRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="25%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#0044CC" />
              <stop offset="75%" stopColor="#00C8FF" />
              <stop offset="100%" stopColor="#002D88" />
            </linearGradient>

            <filter id="splGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="splShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="2" dy="5" stdDeviation="6" floodColor="#002060" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* 1. Outer Orbital Chrome & Blue Rings */}
          <circle
            cx="250"
            cy="260"
            r="210"
            stroke="url(#splRingGradient)"
            strokeWidth="16"
            className="drop-shadow-md"
          />
          <circle
            cx="250"
            cy="260"
            r="192"
            stroke="url(#splChromeSilver)"
            strokeWidth="3.5"
            opacity="0.8"
          />
          <circle
            cx="250"
            cy="260"
            r="224"
            stroke="#0052FF"
            strokeWidth="2"
            opacity="0.5"
          />

          {/* 2. Trishul (Trident) at Top Center */}
          <g filter="url(#splShadow)">
            {/* Center Spear Pole */}
            <path
              d="M250 80 L250 250"
              stroke="url(#splChromeSilver)"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Trishul Center Blade */}
            <path
              d="M250 40 L262 95 L250 112 L238 95 Z"
              fill="url(#splChromeSilver)"
              stroke="#0044CC"
              strokeWidth="2.5"
            />
            {/* Trishul Left Prongs */}
            <path
              d="M250 120 C220 120 200 95 202 65 C204 88 220 102 245 106 Z"
              fill="url(#splChromeSilver)"
              stroke="#0052FF"
              strokeWidth="2"
            />
            <path
              d="M202 65 L212 90 L195 86 Z"
              fill="url(#splChromeSilver)"
            />
            {/* Trishul Right Prongs */}
            <path
              d="M250 120 C280 120 300 95 298 65 C296 88 280 102 255 106 Z"
              fill="url(#splChromeSilver)"
              stroke="#0052FF"
              strokeWidth="2"
            />
            <path
              d="M298 65 L288 90 L305 86 Z"
              fill="url(#splChromeSilver)"
            />

            {/* Trishul Flowing Blue Ribbons / Banner */}
            <path
              d="M255 150 C290 145 320 170 355 155 C375 146 390 158 405 168 C385 180 350 172 325 190 C295 195 270 175 255 178 Z"
              fill="url(#splRoyalBlue)"
              stroke="url(#splChromeSilver)"
              strokeWidth="2"
            />
          </g>

          {/* 3. Royal Crown on Top of 'S' (Top Left) */}
          <g filter="url(#splShadow)" transform="translate(110, 85) rotate(-12)">
            {/* Crown Base Band */}
            <path
              d="M10 52 C35 48 70 48 95 52 L90 62 C68 58 37 58 15 62 Z"
              fill="url(#splChromeSilver)"
              stroke="#0040D0"
              strokeWidth="2"
            />
            {/* Crown Jewels (Sapphire Gems) */}
            <circle cx="26" cy="55" r="3.5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="42" cy="53" r="4" fill="#00C8FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="58" cy="52" r="5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="74" cy="53" r="4" fill="#00C8FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="88" cy="55" r="3.5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />

            {/* Crown 5 Spikes */}
            <path
              d="M10 52 L12 25 L32 38 L53 12 L73 38 L93 25 L95 52 Z"
              fill="url(#splChromeSilver)"
              stroke="#0033AA"
              strokeWidth="2.5"
            />
            {/* Top Gems on Spikes */}
            <circle cx="12" cy="23" r="3" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="32" cy="36" r="3.5" fill="#00C8FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="53" cy="10" r="5" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="73" cy="36" r="3.5" fill="#00C8FF" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="93" cy="23" r="3" fill="#0052FF" stroke="#FFFFFF" strokeWidth="1" />
          </g>

          {/* 4. Core Monogram 'SPL' */}
          
          {/* 'S' Letterform with Rich Royal Blue & Chrome Bevel */}
          <g filter="url(#splShadow)">
            {/* Base S Shape */}
            <path
              d="M225 185 C205 170 170 175 142 195 C108 220 95 260 120 300 C138 330 175 348 205 365 C228 378 245 398 238 425 C230 455 190 470 152 458 C125 448 100 425 90 395 C82 430 110 472 158 480 C210 488 265 460 270 405 C275 355 235 330 200 310 C165 290 145 272 152 245 C158 220 185 205 212 215 C230 222 240 238 248 250 L268 232 C258 210 245 195 225 185 Z"
              fill="url(#splRoyalBlue)"
              stroke="url(#splChromeSilver)"
              strokeWidth="4"
            />
            {/* S Metallic Bevel Highlight Ridge */}
            <path
              d="M218 192 C198 180 165 185 140 202 C115 225 105 258 126 295 C142 322 178 340 208 358 C232 372 250 392 242 422 C236 448 200 462 165 452"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>

          {/* 'P' Letterform (Center Silver Chrome Pillar) */}
          <g filter="url(#splShadow)">
            {/* P Vertical Stem */}
            <path
              d="M232 215 L285 215 L285 435 L232 435 Z"
              fill="url(#splChromeSilver)"
              stroke="#0038A8"
              strokeWidth="3.5"
            />
            {/* P Loop */}
            <path
              d="M280 215 C335 215 365 240 365 285 C365 330 330 355 280 355 L280 305 C310 305 320 295 320 285 C320 272 305 262 280 262 Z"
              fill="url(#splChromeSilver)"
              stroke="#0038A8"
              strokeWidth="3.5"
            />
            {/* P Inlay Blue Core */}
            <path
              d="M285 235 L300 235 C325 235 340 252 340 282 C340 312 325 330 300 330 L285 330 Z"
              fill="url(#splElectricSky)"
              opacity="0.3"
            />
          </g>

          {/* 'L' Letterform with Flourish (Right Side) */}
          <g filter="url(#splShadow)">
            {/* L Vertical Stem & Foot */}
            <path
              d="M345 215 L395 215 L395 390 C395 410 410 422 438 425 L450 445 C410 445 372 440 355 418 C345 405 345 385 345 365 Z"
              fill="url(#splRoyalBlue)"
              stroke="url(#splChromeSilver)"
              strokeWidth="4"
            />
            {/* L Horizontal Base Bar */}
            <path
              d="M345 400 L445 400 L445 440 L345 440 Z"
              fill="url(#splRoyalBlue)"
              stroke="url(#splChromeSilver)"
              strokeWidth="3"
            />
            {/* L Flourish Swoosh Wing */}
            <path
              d="M380 380 C415 360 455 330 460 285 C462 260 445 245 430 255 C420 262 418 280 425 295 C410 315 395 335 370 355 Z"
              fill="url(#splElectricSky)"
              stroke="url(#splChromeSilver)"
              strokeWidth="2"
            />
            {/* Right Leaf Petals */}
            <path
              d="M455 240 C475 220 485 190 480 160 C465 180 455 205 445 225 Z"
              fill="url(#splRoyalBlue)"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M440 280 C465 270 480 250 475 225 C458 235 445 255 435 270 Z"
              fill="url(#splElectricSky)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </g>

          {/* 5. Metallic Gleam Sparkles */}
          <circle cx="160" cy="180" r="3" fill="#FFFFFF" filter="url(#splGlow)" />
          <circle cx="250" cy="40" r="4" fill="#FFFFFF" filter="url(#splGlow)" />
          <circle cx="438" cy="425" r="3" fill="#FFFFFF" filter="url(#splGlow)" />
          <polygon points="250,30 253,38 261,40 253,42 250,50 247,42 239,40 247,38" fill="#FFFFFF" />
          <polygon points="120,80 122,86 128,88 122,90 120,96 118,90 112,88 118,86" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Optional Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-serif-luxury font-black text-xl sm:text-2xl tracking-[0.2em] text-[#0A192F] uppercase">
              SHIVAY
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#0052FF] shadow-[0_0_8px_#0052FF]" />
          </div>
          <span className="text-[10px] tracking-[0.3em] text-[#0052FF] font-mono-tech uppercase font-bold">
            PRIVATE LIMITED • SPL
          </span>
        </div>
      )}
    </div>
  );
};
