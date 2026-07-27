'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface IntroSectionProps {
  onOpened: () => void;
}

export default function IntroSection({ onOpened }: IntroSectionProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isUnwrapping, setIsUnwrapping] = useState(false);

  const handleUnwrap = () => {
    if (isUnwrapping || isOpened) return;
    setIsUnwrapping(true);
    
    // Play unwrapping sound effect
    playSFX('unwrap');

    // Trigger confetti pop
    setTimeout(() => {
      playSFX('confetti');
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ffdcd2', '#ffc8c8', '#e8dcf5', '#e5b083', '#ffffff'],
        disableForReducedMotion: true
      });
      // Start background music
      window.dispatchEvent(new CustomEvent('start-bgm'));
    }, 800);

    // Zoom-in transition delay
    setTimeout(() => {
      setIsOpened(true);
      onOpened();
    }, 1800);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="gift-gate"
            className="flex flex-col items-center justify-center px-4 text-center z-10"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="font-serif italic text-foreground/70 text-base sm:text-lg mb-10 tracking-wide space-y-3.5 max-w-lg mx-auto"
            >
              <p>sebelum lanjut...</p>
              <p>aku cuma titip satu hal.</p>
              <p className="text-sm opacity-80 pt-2">
                semoga halaman kecil ini bisa bikin kamu tersenyum, walaupun cuma sebentar. 🤍
              </p>
            </motion.div>

            {/* Gift Box Container */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              <motion.div
                className="relative w-48 h-48 cursor-pointer group"
                onClick={handleUnwrap}
                animate={isUnwrapping ? {
                  scale: [1, 1.05, 0.9, 1.1, 0],
                  rotate: [0, -3, 3, -5, 0],
                } : {
                  y: [0, -10, 0],
                }}
                transition={isUnwrapping ? {
                  duration: 1.6,
                  times: [0, 0.2, 0.5, 0.8, 1],
                  ease: "easeInOut",
                } : {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Glow Behind Box */}
                <div className="absolute inset-0 bg-brand-pink/20 rounded-2xl blur-2xl group-hover:bg-brand-gold/30 transition-all duration-500 scale-90" />

                {/* Gift Lid */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-12 bg-gradient-to-r from-brand-peach to-brand-pink rounded-t-xl z-20 shadow-md border-b border-white/20"
                  animate={isUnwrapping ? { y: -100, rotate: -20, opacity: 0 } : {}}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  {/* Lid Bow */}
                  <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-10 h-6 bg-brand-gold rounded-full flex items-center justify-center shadow-sm">
                    <div className="w-4 h-4 bg-brand-peach rounded-full" />
                  </div>
                  {/* Vertical Ribbon */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-full bg-brand-gold" />
                </motion.div>

                {/* Gift Body */}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-br from-brand-pink via-brand-peach to-brand-gold rounded-b-xl shadow-lg border border-white/20 overflow-hidden"
                  animate={isUnwrapping ? { scaleY: 0.1, opacity: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.6, ease: "easeInOut" }}
                >
                  {/* Vertical & Horizontal Ribbon Cross */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-full bg-brand-gold" />
                  <div className="absolute top-10 left-0 w-full h-4 bg-brand-gold" />

                  {/* Shimmer reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </motion.div>
              </motion.div>

              {/* Explosion Light effect on click */}
              {isUnwrapping && (
                <motion.div
                  className="absolute rounded-full bg-gradient-to-r from-brand-peach via-brand-lavender to-brand-gold blur-xl pointer-events-none"
                  initial={{ width: 0, height: 0, opacity: 0 }}
                  animate={{ width: 400, height: 400, opacity: [0, 0.8, 0] }}
                  transition={{ delay: 0.7, duration: 1.0, ease: "easeOut" }}
                />
              )}
            </div>

            {/* Unwrap Button */}
            <motion.button
              onClick={handleUnwrap}
              disabled={isUnwrapping}
              className="mt-6 px-8 py-3 rounded-full glass-panel border-brand-gold/30 hover:border-brand-gold/70 text-foreground font-medium tracking-wide shadow-md transition-all duration-300 transform active:scale-95 disabled:opacity-50 flex items-center gap-2 group cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Gift className="w-4 h-4 text-brand-gold group-hover:scale-110 transition-transform" />
              Buka Kado
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="intro-content"
            className="flex flex-col items-center justify-center text-center px-4 max-w-4xl z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            {/* Soft decorative flower/star icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 60 }}
              className="text-brand-gold mb-6"
            >
              ✨
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-foreground via-brand-gold to-foreground"
            >
              Happy Birthday
              <br />
              <span className="font-serif italic font-normal text-brand-gold">{birthdayConfig.name}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 1.0 }}
              className="mt-6 text-foreground/70 tracking-wider text-sm sm:text-base max-w-md font-serif mx-auto text-center"
            >
              {birthdayConfig.subTitle}
            </motion.p>

            {/* Intro Message */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 1.0 }}
              className="mt-4 text-foreground/60 tracking-wide text-sm sm:text-base max-w-lg leading-relaxed font-serif px-4 whitespace-pre-line mx-auto text-center"
            >
              {birthdayConfig.introText}
            </motion.p>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0] }}
              transition={{ delay: 2.2, duration: 2.5, repeat: Infinity }}
              className="absolute bottom-10 flex flex-col items-center gap-1 pointer-events-none"
            >
              <span className="text-[10px] tracking-[0.2em] text-foreground/40 font-sans uppercase">Scroll Kebawah</span>
              <ChevronDown className="w-4 h-4 text-foreground/40 animate-bounce" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
