'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface ReasonCardProps {
  reason: string;
  index: number;
}

function ReasonCard({ reason, index }: ReasonCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Deterministic rotation based on index to prevent shifting on re-render
  const rotation = ((index * 29) % 13) - 6; // range [-6, 6] deg
  const offset = ((index * 17) % 15) - 7.5; // offset X [-7.5, 7.5] px

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    playSFX('click');
  };

  return (
    <div 
      className="relative w-full h-36 cursor-pointer perspective"
      onClick={handleFlip}
      style={{
        transform: `rotate(${rotation}deg) translateX(${offset}px)`,
      }}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.05, zIndex: 10, rotate: 0 }}
      >
        {/* FRONT: Polaroid Note Styling */}
        <div 
          className="absolute inset-0 w-full h-full rounded-xl glass-panel flex flex-col justify-between p-4 border-brand-gold/10 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-brand-gold/80 bg-brand-gold/10 px-2 py-0.5 rounded-full">
              Catatan #{index + 1}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 animate-pulse" />
          </div>

          <div className="flex items-center justify-center flex-grow">
            <span className="font-serif italic text-3xl text-foreground/20">?</span>
          </div>

          <span className="text-[10px] text-center tracking-[0.15em] text-foreground/45 uppercase font-sans">
            Buka Catatan
          </span>
        </div>

        {/* BACK: Revealed Message */}
        <div 
          className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-[#121010] to-[#1a1717] dark:from-[#fcfaf7] dark:to-[#fcfbf9] dark:text-[#2d2424] border border-brand-gold/25 backdrop-blur-xl flex items-center justify-center p-4 backface-hidden"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)' 
          }}
        >
          <p className="text-sm sm:text-base font-serif italic leading-relaxed text-center text-foreground dark:text-[#2d2424] tracking-wide px-1">
            {reason}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function ReasonsGrid() {
  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Aurora glow effect */}
      <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vh] bg-brand-gold/5 blur-[150px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Lima</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">20 Alasan Kamu Begitu Istimewa</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          Setiap catatan kecil di bawah ini adalah alasan jujur kenapa dunia terasa lebih menyenangkan dengan adanya kamu.
        </p>
      </motion.div>

      {/* Scattered Cards Grid */}
      <div className="w-full max-w-5xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 px-4">
        {birthdayConfig.reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ 
              delay: (idx % 5) * 0.1, 
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <ReasonCard reason={reason} index={idx} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
