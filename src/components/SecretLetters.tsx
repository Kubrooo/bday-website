'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, X } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface TypewriterProps {
  text: string;
  onComplete?: () => void;
}

function Typewriter({ text, onComplete }: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 25); // 25ms speed for smooth typewriter flow

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="typewriter-cursor text-center block whitespace-pre-wrap leading-relaxed font-serif italic text-base sm:text-lg w-full">
      {displayedText}
    </span>
  );
}

export default function SecretLetters() {
  const [activeLetterIdx, setActiveLetterIdx] = useState<number | null>(null);

  const handleOpen = (idx: number) => {
    setActiveLetterIdx(idx);
    playSFX('paper');
  };

  const handleClose = () => {
    setActiveLetterIdx(null);
    playSFX('paper');
  };

  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative Blur blob */}
      <div className="absolute right-0 top-1/4 w-[40vw] h-[40vh] bg-brand-lavender/5 blur-[100px] pointer-events-none -z-10" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-20 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Empat</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Surat-Surat Yang Belum Terkirim</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          Catatan-catatan kecil yang sempat tersimpan di draf ponsel, atau sekadar obrolan di kepala yang nggak pernah berani kukirimkan kepadamu.
        </p>
      </motion.div>

      {/* Floating Envelopes Spatial Layout */}
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-around gap-12 px-8 min-h-[300px] z-10">
        {birthdayConfig.secretLetters.map((letter, idx) => {
          // Add slightly different drift animations and rotation offsets to make them look organic
          const rotations = [-3, 2, -1];
          const delayTimes = [0, 1.2, 0.6];
          const floatDurations = [5, 6, 5.5];

          return (
            <motion.div
              key={idx}
              className="relative w-64 h-40"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
            >
              <motion.div
                className="w-full h-full glass-panel border-brand-gold/10 hover:border-brand-gold/45 rounded-xl shadow-lg flex flex-col justify-between p-5 cursor-pointer"
                animate={{
                  y: [-6, 6, -6],
                  rotate: [rotations[idx], rotations[idx] + 2, rotations[idx]],
                }}
                transition={{
                  duration: floatDurations[idx],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: delayTimes[idx],
                }}
                whileHover={{ scale: 1.03, y: -12 }}
                onClick={() => handleOpen(idx)}
              >
                <div className="flex justify-between items-start">
                  <Mail className="w-5 h-5 text-brand-gold/80" />
                  <span className="text-[10px] text-foreground/45 font-mono">Draf #{idx + 1}</span>
                </div>

                <div className="mt-4">
                  <h3 className="font-serif text-lg text-foreground tracking-wide line-clamp-1">{letter.title}</h3>
                  <div className="w-12 h-0.5 bg-brand-gold/20 mt-2" />
                </div>

                <div className="flex items-center gap-1.5 text-[9px] tracking-widest text-brand-gold font-sans uppercase mt-4">
                  <span>Baca Pesan</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Overlay Modal for Unfolding Typewriter Letter */}
      <AnimatePresence>
        {activeLetterIdx !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg bg-[#faf6f0] text-[#2d2424] rounded-2xl shadow-2xl p-6 sm:p-10 border border-brand-gold/20 flex flex-col"
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              {/* Envelope flap aesthetic header */}
              <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-brand-peach/40 via-brand-gold/40 to-brand-peach/40 rounded-t-2xl" />

              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-black/5 text-[#2d2424]/60 hover:text-[#2d2424] transition-colors cursor-pointer"
                aria-label="Tutup surat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 border-b border-brand-gold/10 pb-3 mb-6 mt-2">
                <Mail className="w-4 h-4 text-brand-gold" />
                <span className="font-serif italic font-semibold text-brand-gold text-lg">
                  {birthdayConfig.secretLetters[activeLetterIdx].title}
                </span>
              </div>

              {/* Typewriter message content */}
              <div className="font-serif italic text-base sm:text-lg leading-relaxed text-center tracking-wide min-h-[140px] flex items-center justify-center mx-auto w-full">
                <Typewriter text={birthdayConfig.secretLetters[activeLetterIdx].text} />
              </div>

              {/* Close prompt bottom */}
              <button
                onClick={handleClose}
                className="mt-8 self-end px-5 py-1.5 text-xs font-semibold tracking-wider text-brand-gold hover:text-brand-gold/80 hover:bg-brand-gold/5 border border-brand-gold/30 rounded-full transition-all cursor-pointer"
              >
                Lipat Kembali
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
