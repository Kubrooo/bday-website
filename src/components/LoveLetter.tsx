'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, X } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    playSFX('paper');

    // Delay showing the full-screen paper until envelope is fully open and paper slides up
    setTimeout(() => {
      setShowLetter(true);
    }, 1200);
  };

  const handleClose = () => {
    setShowLetter(false);
    setIsOpen(false);
    playSFX('paper');
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-20 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Dua</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Sebuah Surat untuk Kamu</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          Ada pesan tertulis yang menunggumu. Tap amplop di bawah ini untuk membukanya pelan-pelan.
        </p>
      </motion.div>

      {/* Envelope Area */}
      <div className="relative w-72 h-56 flex items-center justify-center z-10">
        <motion.div
          className="relative w-64 h-44 bg-brand-peach/15 rounded-lg border border-white/10 glass-panel shadow-2xl flex items-center justify-center cursor-pointer group"
          onClick={handleOpen}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          {/* Glowing Shadow */}
          <div className="absolute inset-0 bg-brand-pink/5 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Envelope SVG Flaps & Backing */}
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            {/* Triangular lines simulating bottom/side flaps */}
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Left flap */}
              <polygon points="0,0 50,55 0,100" fill="currentColor" className="text-brand-peach/5 dark:text-white/3" />
              {/* Right flap */}
              <polygon points="100,0 50,55 100,100" fill="currentColor" className="text-brand-peach/5 dark:text-white/3" />
              {/* Bottom flap */}
              <polygon points="0,100 50,48 100,100" fill="currentColor" className="text-brand-peach/10 dark:text-white/5 stroke-white/5 dark:stroke-white/5" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Top Flap (Animated) */}
          <motion.div
            className="absolute top-0 left-0 w-full h-[55%] origin-top z-20"
            style={{ transformStyle: 'preserve-3d' }}
            animate={isOpen ? { rotateX: -180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polygon points="0,0 50,100 100,0" fill="currentColor" className="text-brand-peach/15 dark:text-white/8 stroke-white/5 dark:stroke-white/5" strokeWidth="0.5" />
            </svg>
          </motion.div>

          {/* Interactive Icon overlay */}
          <div className="flex flex-col items-center gap-2 z-30 transition-transform duration-300 group-hover:scale-105">
            {isOpen ? (
              <MailOpen className="w-8 h-8 text-brand-gold/80 animate-pulse" />
            ) : (
              <Mail className="w-8 h-8 text-brand-gold/80" />
            )}
            <span className="text-xs tracking-[0.15em] text-foreground/50 font-sans uppercase">Buka Surat</span>
          </div>

          {/* Envelope Letter Preview sliding out */}
          <motion.div
            className="absolute bottom-2 left-4 right-4 h-32 bg-[#faf6f0] rounded shadow-inner z-10 p-2 overflow-hidden flex flex-col gap-1.5"
            animate={isOpen ? { y: -60, scale: 0.95 } : { y: 0, scale: 0.9 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          >
            <div className="w-12 h-1.5 bg-brand-gold/30 rounded" />
            <div className="w-full h-1 bg-foreground/5 rounded" />
            <div className="w-4/5 h-1 bg-foreground/5 rounded" />
            <div className="w-11/12 h-1 bg-foreground/5 rounded" />
          </motion.div>
        </motion.div>
      </div>

      {/* Full-Screen / Overlay Letter View */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Letter Paper Sheet */}
            <motion.div
              className="relative w-full max-w-2xl max-h-[85vh] bg-[#fcf9f2] text-[#2d2424] rounded-2xl shadow-2xl p-6 sm:p-12 overflow-y-auto border border-brand-gold/20 flex flex-col"
              initial={{ y: 50, scale: 0.9, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 30, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#2d2424]/60 hover:text-[#2d2424] transition-colors cursor-pointer"
                aria-label="Tutup surat"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Letter Content with Paper lines style */}
              <div className="paper-lines font-sans pr-2 sm:pr-4 flex-grow">
                <div className="flex flex-col gap-6 pt-4 pb-8">
                  {birthdayConfig.openingLetter.paragraphs.map((p, idx) => {
                    const isHeader = idx === 0;
                    return (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.4 + 0.3, duration: 0.8 }}
                        className={
                          isHeader
                            ? "font-serif italic text-xl sm:text-2xl text-brand-gold font-semibold tracking-wide border-b border-brand-gold/10 pb-2 text-center"
                            : "text-base sm:text-lg leading-[2.2rem] font-serif italic text-center opacity-95 tracking-wide"
                        }
                      >
                        {p}
                      </motion.p>
                    );
                  })}
                </div>
              </div>

              {/* Decorative signature bottom */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: birthdayConfig.openingLetter.paragraphs.length * 0.4 + 0.5 }}
                className="mt-6 text-right font-serif italic text-brand-gold/80 text-sm border-t border-brand-gold/10 pt-4"
              >
                — Seseorang yang peduli
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
