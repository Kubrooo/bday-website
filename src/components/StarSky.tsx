'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, X } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

export default function StarSky() {
  const [activeStarIdx, setActiveStarIdx] = useState<number | null>(null);

  const handleStarClick = (idx: number) => {
    setActiveStarIdx(idx);
    playSFX('click');
  };

  const handleClose = () => {
    setActiveStarIdx(null);
    playSFX('click');
  };

  // Generate deterministic coordinates for 30 stars to keep server/client SSR in sync and prevent layout shift
  const starsPositions = [
    { x: 12, y: 22 }, { x: 28, y: 15 }, { x: 42, y: 28 }, { x: 55, y: 18 }, { x: 72, y: 25 }, { x: 88, y: 16 },
    { x: 15, y: 45 }, { x: 82, y: 42 }, { x: 48, y: 12 }, { x: 62, y: 48 }, { x: 92, y: 52 }, { x: 8, y: 68 },
    { x: 22, y: 35 }, { x: 35, y: 48 }, { x: 68, y: 38 }, { x: 78, y: 62 }, { x: 26, y: 65 }, { x: 38, y: 78 },
    { x: 52, y: 68 }, { x: 65, y: 82 }, { x: 85, y: 78 }, { x: 90, y: 32 }, { x: 5, y: 38 }, { x: 18, y: 82 },
    { x: 48, y: 40 }, { x: 58, y: 28 }, { x: 75, y: 12 }, { x: 95, y: 85 }, { x: 12, y: 58 }, { x: 32, y: 88 }
  ];

  const activeStarPos = activeStarIdx !== null ? starsPositions[activeStarIdx] : null;

  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-transparent via-[#080707]/40 to-transparent">
      {/* Background aurora lights */}
      <div className="absolute top-[20%] right-[20%] w-[40vw] h-[40vh] bg-brand-lavender/5 blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Delapan</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Bintang-Bintang Tersembunyi</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          tap bintang-bintang yang berkelap-kelip di angkasa untuk menemukan kalimat kecil di dalamnya.
        </p>
      </motion.div>

      {/* Star Sky Container */}
      <div className="relative w-full max-w-4xl h-[450px] border border-white/5 dark:border-white/5 rounded-3xl bg-black/25 backdrop-blur-sm overflow-hidden z-10">
        
        {/* Constellation SVG Lines drawing link to active star */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {activeStarPos && (
            <motion.line
              x1={`${activeStarPos.x}%`}
              y1={`${activeStarPos.y}%`}
              x2="50%"
              y2="50%"
              stroke="rgba(229, 176, 131, 0.4)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          )}
        </svg>

        {/* Twinkling Stars Map */}
        {starsPositions.map((pos, idx) => {
          const isActive = activeStarIdx === idx;
          const twinkleDelay = (idx * 0.17) % 3;

          return (
            <motion.button
              key={idx}
              className="absolute group flex items-center justify-center p-1.5 focus:outline-none cursor-pointer z-10"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
              onClick={() => handleStarClick(idx)}
              whileHover={{ scale: 1.4 }}
            >
              {/* Twinkle effect glow */}
              <motion.div
                className={`absolute w-3 h-3 rounded-full blur-[3px] ${
                  isActive ? 'bg-brand-gold' : 'bg-white/40 group-hover:bg-brand-gold/60'
                }`}
                animate={isActive ? { scale: [1, 2, 1], opacity: [0.5, 1, 0.5] } : {
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + (idx % 2),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: twinkleDelay,
                }}
              />
              
              <Star
                className={`w-2.5 h-2.5 relative transition-all duration-300 ${
                  isActive
                    ? 'text-brand-gold scale-125 drop-shadow-[0_0_8px_#e5b083]'
                    : 'text-white/60 group-hover:text-brand-gold group-hover:scale-110'
                }`}
                fill={isActive ? 'currentColor' : 'none'}
              />
            </motion.button>
          );
        })}

        {/* Central Display Card (Fades in when a star is selected) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 w-4/5 max-w-sm">
          <AnimatePresence mode="wait">
            {activeStarIdx !== null ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 15 }}
                className="glass-panel border-brand-gold/30 rounded-2xl p-5 shadow-2xl text-center pointer-events-auto relative"
              >
                <button
                  onClick={handleClose}
                  className="absolute top-2.5 right-2.5 p-1 rounded-full text-foreground/50 hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Tutup pesan"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1 text-brand-gold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="text-[9px] tracking-widest uppercase font-mono">Bintang #{activeStarIdx + 1}</span>
                </div>

                <p className="font-serif italic text-sm sm:text-base leading-relaxed text-foreground px-2">
                  "{birthdayConfig.stars[activeStarIdx]}"
                </p>
              </motion.div>
            ) : (
              // DEFAULT CARD IN CENTER (Instructs user)
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                className="glass-panel border-white/5 rounded-2xl p-4 shadow-xl text-center pointer-events-none"
              >
                <p className="text-[10px] tracking-widest text-foreground/45 font-sans uppercase">
                  Pilih salah satu bintang di langit
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
