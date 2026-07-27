'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Clock, Calendar, CheckCircle } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

export default function TimeCapsule() {
  const [timeLeft, setTimeLeft] = useState({
    days: 365,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  // Countdown timer calculations
  useEffect(() => {
    const target = new Date(`${birthdayConfig.timeCapsule.targetDate}T00:00:00`);
    
    const updateCountdown = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleCapsuleClick = () => {
    setIsAlertOpen(true);
    playSFX('click');
  };

  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Background aurora */}
      <div className="absolute top-[40%] right-[10%] w-[35vw] h-[35vh] bg-brand-gold/5 blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Tujuh</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Kapsul Waktu Masa Depan</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          Sebuah pesan rahasia yang disegel di dalam kapsul waktu digital, khusus untuk dibuka di ulang tahunmu berikutnya.
        </p>
      </motion.div>

      {/* Capsule & Timer Grid */}
      <div className="flex flex-col items-center gap-10 max-w-lg w-full z-10">
        {/* Glass Capsule Visualizer */}
        <motion.div
          className="relative w-44 h-80 cursor-pointer group"
          onClick={handleCapsuleClick}
          whileHover={{ y: -5 }}
        >
          {/* Inner Light glow */}
          <div className="absolute inset-x-6 top-10 bottom-10 bg-brand-gold/10 rounded-full blur-xl group-hover:bg-brand-peach/25 transition-all duration-500" />

          {/* Capsule Outer Shield */}
          <div className="absolute inset-0 bg-white/5 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-[60px] shadow-2xl flex flex-col items-center justify-between p-4 overflow-hidden backdrop-blur-md">
            {/* Top Metallic Cap */}
            <div className="w-full h-8 bg-gradient-to-b from-white/20 to-transparent dark:from-white/10 dark:to-transparent rounded-t-[40px] border-b border-white/10" />

            {/* Floating Sealed Letter Inside */}
            <motion.div
              className="w-16 h-28 bg-[#faf6f0] dark:bg-[#faf6f0] rounded-xl shadow-lg border border-brand-gold/20 flex flex-col justify-between p-3 relative"
              animate={{
                y: [-8, 8, -8],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Red Wax Seal */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-red-500/90 rounded-full border border-red-700/50 flex items-center justify-center shadow-md">
                <Lock className="w-3.5 h-3.5 text-white" />
              </div>
              
              <div className="w-full h-1 bg-brand-gold/20 rounded" />
              <div className="w-4/5 h-1 bg-brand-gold/20 rounded" />
              <div className="w-full h-1 bg-brand-gold/10 rounded mt-auto" />
            </motion.div>

            {/* Bottom Metallic Cap */}
            <div className="w-full h-8 bg-gradient-to-t from-white/20 to-transparent dark:from-white/10 dark:to-transparent rounded-b-[40px] border-t border-white/10 flex items-center justify-center">
              <span className="text-[8px] tracking-[0.2em] text-brand-gold/80 font-mono">SEALED V.26</span>
            </div>

            {/* Glass reflection streak */}
            <div className="absolute inset-y-0 left-6 w-3 bg-white/10 rounded-full blur-[2px] pointer-events-none" />
          </div>
        </motion.div>

        {/* Countdown Grid (Apple/Nothing OS style) */}
        <div className="grid grid-cols-4 gap-3 w-full text-center px-4">
          {[
            { value: timeLeft.days, label: 'HARI' },
            { value: timeLeft.hours, label: 'JAM' },
            { value: timeLeft.minutes, label: 'MENIT' },
            { value: timeLeft.seconds, label: 'DETIK' },
          ].map((item, idx) => (
            <div key={idx} className="glass-panel border-brand-gold/10 rounded-2xl p-3 flex flex-col justify-center">
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-brand-gold leading-none">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-wider text-foreground/45 mt-2 font-sans">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Info Dialog Alert */}
      <AnimatePresence>
        {isAlertOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-sm glass-panel border-brand-gold/20 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
            >
              <div className="p-3 bg-brand-gold/10 border border-brand-gold/30 rounded-full text-brand-gold mb-4 animate-bounce">
                <Lock className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl text-foreground">Kapsul Masih Terkunci</h3>
              
              <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed mt-3 font-sans">
                "Surat ini ditulis khusus untuk kamu di masa depan. Kapsul ini tersegel otomatis dan baru bisa dibuka saat hitung mundur berakhir di ulang tahunmu berikutnya."
              </p>

              <button
                onClick={() => setIsAlertOpen(false)}
                className="mt-6 w-full py-2 bg-brand-gold text-background rounded-xl text-xs font-semibold tracking-wider hover:bg-brand-gold/90 transition-colors cursor-pointer"
              >
                Mengerti, Biarkan Waktu Menjaga
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
