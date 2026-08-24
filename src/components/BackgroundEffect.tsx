import React, { useEffect, useRef, useState } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  type: 'dot' | 'diamond' | 'trishul-spark';
  angle: number;
  vAngle: number;
  size: number;
}

export const BackgroundEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Dynamic Cosmic Particle Canvas (Om, Trishul sparks, Celestial Dust)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const nodeCount = Math.min(Math.floor(window.innerWidth / 30), 40);
    const particleTypes: ('dot' | 'diamond' | 'trishul-spark')[] = ['dot', 'dot', 'diamond', 'trishul-spark'];

    const nodes: ParticleNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? 'rgba(0, 150, 255, 0.4)' : 'rgba(147, 197, 253, 0.4)',
      type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.015,
      size: Math.random() * 8 + 6,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Divine Sacred Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            const alpha = (1 - dist / 140) * 0.12;
            ctx.strokeStyle = `rgba(0, 120, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // 2. Draw Nodes & Celestial Sacred Sparks
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.angle += n.vAngle;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        const mdx = n.x - mousePos.x;
        const mdy = n.y - mousePos.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 140 && mDist > 0) {
          const force = (1 - mDist / 140) * 1.2;
          n.x += (mdx / mDist) * force;
          n.y += (mdy / mDist) * force;
        }

        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(n.angle);

        if (n.type === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -n.size);
          ctx.lineTo(n.size * 0.6, 0);
          ctx.lineTo(0, n.size);
          ctx.lineTo(-n.size * 0.6, 0);
          ctx.closePath();
          ctx.strokeStyle = 'rgba(0, 140, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = 'rgba(0, 140, 255, 0.05)';
          ctx.fill();
        } else if (n.type === 'trishul-spark') {
          // 3-Pointed Sacred Trishul Energy Spark
          ctx.beginPath();
          ctx.moveTo(0, -n.size * 0.8);
          ctx.lineTo(0, n.size * 0.8);
          ctx.moveTo(-n.size * 0.5, -n.size * 0.3);
          ctx.lineTo(n.size * 0.5, -n.size * 0.3);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, n.radius, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.fill();
        }

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, [mousePos]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Ethereal Sacred Mahadev & Trishul Divine Silhouette Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] select-none">
        <svg
          viewBox="0 0 500 500"
          className="w-[850px] h-[850px] text-[#003399] animate-[pulse_10s_ease-in-out_infinite]"
          fill="currentColor"
        >
          {/* Sacred Trishul & Crescent Moon Divine Emblem */}
          <path d="M250 40 L250 460 M245 40 Q250 20 255 40 L255 220 L245 220 Z" fill="currentColor" />
          <path d="M190 80 Q190 180 250 200 Q310 180 310 80 Q305 70 295 80 Q295 150 250 170 Q205 150 205 80 Z" fill="currentColor" />
          <circle cx="250" cy="180" r="14" />
          <path d="M225 210 Q250 235 275 210 Q250 260 225 210 Z" fill="currentColor" />
          {/* Sacred Crescent Moon */}
          <path d="M320 60 Q290 80 295 115 Q310 90 335 85 Q325 70 320 60 Z" />
          {/* Damru Outline */}
          <path d="M220 260 L280 260 L240 290 L280 320 L220 320 L260 290 Z" opacity="0.8" />
        </svg>
      </div>

      {/* 2. Sacred Mantra Ambient Header Watermark */}
      <div className="absolute top-20 right-10 pointer-events-none opacity-20 hidden xl:flex flex-col items-end">
        <span className="font-serif-luxury text-sm tracking-[0.3em] text-[#0052FF] font-bold">
          ॐ नमः शिवाय
        </span>
        <span className="text-[10px] font-mono-tech tracking-[0.2em] text-slate-500 uppercase">
          HAR HAR MAHADEV • SHIVAY AGRA
        </span>
      </div>

      {/* 3. Dynamic Cursor Royal Blue Glow Spotlight */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[130px] transition-all duration-200 ease-out opacity-35 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,102,255,0.20) 0%, rgba(0,200,255,0.10) 45%, transparent 70%)',
          left: `${mousePos.x - 250}px`,
          top: `${mousePos.y - 250}px`,
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* 4. Ambient Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* 5. Celestial Rotating Yantra Geometry in Background */}
      <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full border border-blue-400/10 pointer-events-none flex items-center justify-center animate-[spin_80s_linear_infinite]">
        <div className="w-80 h-80 rounded-full border border-dashed border-blue-400/15" />
        <div className="w-64 h-64 rounded-full border border-blue-300/10" />
        <div className="absolute top-0 w-2 h-2 rounded-full bg-blue-500/40 shadow-[0_0_10px_#0066FF]" />
      </div>

      {/* 6. Dynamic Celestial Spark Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
    </div>
  );
};

