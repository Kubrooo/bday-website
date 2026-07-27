'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

export default function CakeSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [smokeParticles, setSmokeParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleBlowCandle = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    
    // Play blowing out candle sound
    playSFX('blow');

    // Create smoke drifting effect
    const particles = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 20,
      y: -20 - i * 15,
    }));
    setSmokeParticles(particles);

    // After delay, pop confetti and fade in final warm greeting
    setTimeout(() => {
      playSFX('confetti');
      
      // Massive celebratory confetti
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#ffdcd2', '#ffc8c8', '#e8dcf5', '#e5b083', '#ffffff'],
        disableForReducedMotion: true
      });

      setShowMessage(true);
    }, 1000);
  };

  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Background illumination that brightens when candles are blown out */}
      <div 
        className={`absolute inset-0 bg-brand-peach/5 blur-[120px] pointer-events-none -z-10 transition-all duration-1000 ${
          showMessage ? 'opacity-100 scale-125' : 'opacity-40'
        }`} 
      />

      {/* Floating lights elements */}
      {showMessage && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-brand-gold/20"
              style={{
                left: `${(i * 13) % 95 + 2}%`,
                top: `${(i * 17) % 85 + 10}%`,
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 6 + (i % 4),
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.4,
              }}
            />
          ))}
        </div>
      )}

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Sepuluh</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Sebuah Tiupan & Permohonan</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          tap lilin pada kue di bawah ini untuk meniupnya dan membuat permohonan kecil di dalam hatimu.
        </p>
      </motion.div>

      {/* Cake and Candle Wrapper */}
      <div className="relative w-64 h-72 flex flex-col items-center justify-end z-10">
        
        {/* CSS Birthday Cake */}
        <motion.div 
          className="relative w-48 h-36 flex flex-col items-center justify-end"
          animate={showMessage ? { scale: [1, 0.95, 1], y: [0, 4, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Candle wick and Flame */}
          <div className="absolute top-[-32px] w-2.5 h-12 flex flex-col items-center justify-start cursor-pointer" onClick={handleBlowCandle}>
            {/* Candle Flame */}
            <AnimatePresence>
              {candlesLit && (
                <motion.div 
                  key="flame"
                  className="w-4 h-6 bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-100 rounded-full blur-[0.5px] shadow-[0_0_12px_#ff9800]"
                  style={{ originY: 1 }}
                  animate={{ 
                    scaleY: [1, 1.15, 0.95, 1],
                    skewX: [-1, 2, -2, 1] 
                  }}
                  transition={{ 
                    duration: 0.8, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                />
              )}
            </AnimatePresence>

            {/* Candle Wick line */}
            <div className="w-[1.5px] h-3 bg-neutral-800" />
            
            {/* Candle Body */}
            <div className="w-2.5 h-9 bg-gradient-to-b from-brand-gold via-brand-peach to-brand-gold rounded-full border border-white/10" />
          </div>

          {/* Smoke drift animation */}
          {!candlesLit && smokeParticles.length > 0 && (
            <div className="absolute top-[-40px] pointer-events-none">
              {smokeParticles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute w-2 h-2 rounded-full bg-white/20 blur-[1px]"
                  initial={{ x: 0, y: 0, opacity: 0.8 }}
                  animate={{ x: p.x, y: p.y, opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </div>
          )}

          {/* Cake Layer (Cream icing) */}
          <div className="w-44 h-24 bg-gradient-to-br from-brand-peach via-brand-pink to-brand-peach rounded-2xl shadow-xl relative border border-white/20 overflow-hidden">
            {/* White icing drops decorative */}
            <div className="absolute top-0 inset-x-0 h-4 bg-white/40 rounded-b-xl flex justify-around">
              <div className="w-5 h-5 bg-white/40 rounded-full -mt-2" />
              <div className="w-4 h-6 bg-white/40 rounded-full -mt-2" />
              <div className="w-5 h-4 bg-white/40 rounded-full -mt-2" />
              <div className="w-4 h-5 bg-white/40 rounded-full -mt-2" />
              <div className="w-5 h-6 bg-white/40 rounded-full -mt-2" />
            </div>

            {/* Sprinkles decoration */}
            <div className="absolute top-6 left-8 w-1 h-2 bg-brand-gold rounded-full rotate-45" />
            <div className="absolute top-8 left-20 w-2 h-1 bg-brand-lavender rounded-full -rotate-12" />
            <div className="absolute top-7 left-32 w-1.5 h-1.5 bg-brand-pink rounded-full" />
            <div className="absolute top-14 left-14 w-2 h-1 bg-brand-gold rounded-full rotate-12" />
            <div className="absolute top-12 left-28 w-1 h-2 bg-brand-peach rounded-full -rotate-45" />
          </div>

          {/* Cake Stand Plate */}
          <div className="w-52 h-3 bg-white/30 dark:bg-white/10 border border-white/25 dark:border-white/5 rounded-full shadow-md" />
        </motion.div>

        {/* Blowing instructions */}
        <AnimatePresence>
          {candlesLit && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="text-[10px] tracking-widest text-foreground/45 uppercase font-sans mt-4 animate-pulse pointer-events-none"
            >
              {birthdayConfig.finalMessage.cakePrompt}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* FINAL HEARTFELT MESSAGE SECTION (Fades in zoom-out style after blow) */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 text-center max-w-2xl px-6 z-20 flex flex-col items-center"
          >
            {/* Elegant divider */}
            <div className="w-16 h-[1px] bg-brand-gold/30 mb-8" />

            <h3 className="font-serif italic text-2xl sm:text-3xl text-brand-gold mb-6 leading-relaxed">
              "Terima kasih sudah ada di dunia ini."
            </h3>

            <p className="font-serif text-base sm:text-lg md:text-xl leading-relaxed text-foreground/85 tracking-wide font-normal max-w-xl whitespace-pre-line text-center mx-auto">
              {birthdayConfig.finalMessage.subText}
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-gold font-normal mt-10 tracking-wide leading-none">
              Selamat Ulang Tahun,
              <br />
              <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl mt-2 block">{birthdayConfig.name} ✨</span>
            </h1>

            {/* Ending signature decorative */}
            <span className="text-[10px] tracking-[0.3em] text-foreground/35 uppercase font-sans mt-16">
              — Dibuat dengan ketulusan
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
