'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  decay: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function AmbientBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [targetMousePos, setTargetMousePos] = useState({ x: 0, y: 0 });

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setTargetMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40, // max 40px shift
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth mouse interpolation
  useEffect(() => {
    let animFrameId: number;
    const updateMouse = () => {
      setMousePos((prev) => {
        const dx = targetMousePos.x - prev.x;
        const dy = targetMousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.08,
          y: prev.y + dy * 0.08,
        };
      });
      animFrameId = requestAnimationFrame(updateMouse);
    };
    updateMouse();
    return () => cancelAnimationFrame(animFrameId);
  }, [targetMousePos]);

  // Canvas drawing for particles and shooting stars
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let particles: Particle[] = [];
    let shootingStars: ShootingStar[] = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Initialize particles
    const initParticles = () => {
      const pCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000));
      const colors = ['#ffdcd2', '#ffc8c8', '#e8dcf5', '#e5b083']; // peach, pink, lavender, gold
      particles = [];
      for (let i = 0; i < pCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: -Math.random() * 0.4 - 0.1, // gently rising
          alpha: Math.random() * 0.6 + 0.1,
          decay: Math.random() * 0.002 + 0.0005,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };
    initParticles();

    // Create a new shooting star
    const createShootingStar = () => {
      if (Math.random() > 0.002) return; // Rare occurrence
      const duration = Math.random() * 20 + 15;
      shootingStars.push({
        x: Math.random() * canvas.width * 0.8,
        y: Math.random() * canvas.height * 0.3,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 4,
        angle: Math.PI / 6 + (Math.random() - 0.5) * 0.1, // around 30 degrees down-right
        opacity: 0,
        life: 0,
        maxLife: duration,
      });
    };

    // Draw frame
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw floating dust particles
      particles.forEach((p) => {
        // Draw
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        // apply slight parallax displacement
        const posX = p.x + mousePos.x * (p.size * 0.3);
        const posY = p.y + mousePos.y * (p.size * 0.3);
        ctx.arc(posX, posY, p.size, 0, Math.PI * 2);
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();

        // Update
        p.x += p.speedX;
        p.y += p.speedY;

        // Reset if goes offscreen or fades
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
          p.alpha = Math.random() * 0.6 + 0.1;
        }
      });

      // Draw shooting stars
      createShootingStar();
      shootingStars.forEach((star, index) => {
        ctx.save();
        
        // fade-in fade-out curve
        const halfLife = star.maxLife / 2;
        star.opacity = star.life < halfLife
          ? star.life / halfLife
          : (star.maxLife - star.life) / halfLife;
        
        ctx.globalAlpha = Math.max(0, Math.min(1, star.opacity)) * 0.8;
        
        // gradient for tail
        const grad = ctx.createLinearGradient(
          star.x, star.y, 
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, '#ffc8c8');
        grad.addColorStop(1, 'transparent');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ffdcd2';
        ctx.stroke();
        ctx.restore();

        // Update star position
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.life++;

        if (star.life >= star.maxLife) {
          shootingStars.splice(index, 1);
        }
      });

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, [mousePos]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Background radial gradient wrapper */}
      <div 
        className="absolute inset-0 bg-[#0c0a0a] transition-colors duration-700 light-theme:bg-[#fbf9f6]" 
        style={{
          transform: `translate3d(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px, 0)`
        }}
      />

      {/* Moving blobs for Liquid Glass blur effect */}
      <div className="absolute inset-0 opacity-40 dark:opacity-30 mix-blend-screen light-theme:mix-blend-multiply blur-[120px] transition-all duration-700">
        {/* Blob 1: Peach */}
        <div 
          className="absolute rounded-full w-[45vw] h-[45vw] bg-brand-peach/25 top-[-10%] left-[10%] animate-pulse"
          style={{
            animationDuration: '14s',
            transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`
          }}
        />
        {/* Blob 2: Lavender */}
        <div 
          className="absolute rounded-full w-[50vw] h-[50vw] bg-brand-lavender/25 bottom-[10%] right-[-10%]"
          style={{
            animation: 'float-slow 20s infinite alternate ease-in-out',
            transform: `translate3d(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px, 0)`
          }}
        />
        {/* Blob 3: Soft Pink */}
        <div 
          className="absolute rounded-full w-[35vw] h-[35vw] bg-brand-pink/20 bottom-[-5%] left-[20%]"
          style={{
            animation: 'float-slow 16s infinite alternate-reverse ease-in-out',
            transform: `translate3d(${mousePos.x * 0.2}px, ${mousePos.y * -0.2}px, 0)`
          }}
        />
        {/* Blob 4: Golden Glow */}
        <div 
          className="absolute rounded-full w-[40vw] h-[40vw] bg-brand-gold/15 top-[20%] right-[15%]"
          style={{
            animation: 'float-slow 24s infinite alternate ease-in-out',
            transform: `translate3d(${mousePos.x * -0.2}px, ${mousePos.y * 0.4}px, 0)`
          }}
        />
      </div>

      {/* Canvas for stars and dust */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

      {/* Custom float animation styles */}
      <style jsx global>{`
        @keyframes float-slow {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(5%, 10%) scale(1.05);
          }
          100% {
            transform: translate(-3%, -5%) scale(0.98);
          }
        }
      `}</style>
    </div>
  );
}
