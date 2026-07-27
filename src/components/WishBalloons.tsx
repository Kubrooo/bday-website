'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface BalloonProps {
  wish: string;
  index: number;
}

const BALLOON_COLORS = [
  'from-brand-peach to-brand-pink',
  'from-brand-pink to-brand-lavender',
  'from-brand-lavender to-brand-gold',
  'from-brand-gold to-brand-peach',
  'from-brand-peach to-brand-lavender',
  'from-brand-lavender to-brand-pink',
  'from-brand-gold to-brand-pink',
];

function Balloon({ wish, index }: BalloonProps) {
  const [isPopped, setIsPopped] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const colorClass = BALLOON_COLORS[index % BALLOON_COLORS.length];

  const handlePop = (e: React.MouseEvent) => {
    if (isPopped) return;
    setIsPopped(true);
    playSFX('pop');

    // Generate burst particles at click coordinates relative to the card
    const rect = e.currentTarget.getBoundingClientRect();
    const burstParticles = Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * Math.PI * 2) / 12;
      const distance = 40 + Math.random() * 30;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        color: i % 2 === 0 ? '#e5b083' : '#ffc8c8', // gold / pink particle mix
      };
    });
    setParticles(burstParticles);
  };

  return (
    <div className="relative w-full min-h-[160px] flex items-center justify-center">
      <AnimatePresence>
        {!isPopped ? (
          // UNPOPPED BALLOON
          <motion.div
            key="balloon"
            className="relative cursor-pointer flex flex-col items-center select-none"
            onClick={handlePop}
            animate={{
              y: [0, -12, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{
              y: { duration: 4 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.3 },
              rotate: { duration: 4 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.3 },
              scale: { duration: 0.15 },
              opacity: { duration: 0.15 }
            }}
            whileHover={{ scale: 1.08 }}
            exit={{ scale: 1.4, opacity: 0 }}
          >
            {/* Balloon Body */}
            <div className={`w-16 h-20 bg-gradient-to-b ${colorClass} rounded-full rounded-b-[45px] shadow-lg relative flex items-center justify-center border border-white/20`}>
              {/* Shine reflection */}
              <div className="absolute top-2 left-3 w-3 h-6 bg-white/30 rounded-full rotate-[25deg]" />
              
              <span className="text-lg">🎈</span>
            </div>

            {/* Balloon Knot */}
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-brand-pink/60 -mt-[1px]" />
            
            {/* Balloon String */}
            <div className="w-[1px] h-12 bg-foreground/20 animate-pulse" />
          </motion.div>
        ) : (
          // POPPED WISH MESSAGE
          <motion.div
            key="wish"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -4, 0] }}
            transition={{ 
              scale: { type: "spring", damping: 15, stiffness: 200 },
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-full max-w-xs glass-panel border-brand-gold/30 rounded-2xl p-5 shadow-lg relative"
          >
            {/* Star Icon ornament */}
            <span className="absolute -top-2 -right-2 text-brand-gold text-sm">✨</span>
            
            <p className="text-sm sm:text-base leading-relaxed text-foreground/95 font-serif italic text-center px-1">
              "{wish}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pop Burst Particles overlay */}
      {isPopped && particles.length > 0 && (
        <div className="absolute pointer-events-none z-20">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-2 h-2 rounded-full"
              style={{ 
                backgroundColor: p.color,
                left: 0,
                top: 0
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ 
                x: p.x, 
                y: p.y, 
                opacity: 0,
                scale: 0.4
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function WishBalloons() {
  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Decorative background glow */}
      <div className="absolute bottom-[20%] left-[-10%] w-[45vw] h-[45vh] bg-brand-pink/5 blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Enam</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Harapan Baik Untuk Tahun Ini</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          tap balon-balon udara di bawah ini untuk memecahkannya dan melihat doa tulus yang kurangkai untuk harimu.
        </p>
      </motion.div>

      {/* Grid of balloons */}
      <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-6">
        {birthdayConfig.wishes.map((wish, idx) => (
          <Balloon key={idx} wish={wish} index={idx} />
        ))}
      </div>
    </section>
  );
}
