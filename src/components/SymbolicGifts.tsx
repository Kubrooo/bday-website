'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Smile, Compass, Sparkles, Sun, Gift, Check } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface GiftItemProps {
  name: string;
  iconName: 'Heart' | 'Shield' | 'Smile' | 'Compass' | 'Sparkles' | 'Sun';
  desc: string;
  index: number;
}

const ICON_MAP = {
  Heart: Heart,
  Shield: Shield,
  Smile: Smile,
  Compass: Compass,
  Sparkles: Sparkles,
  Sun: Sun,
};

function GiftBox({ name, iconName, desc, index }: GiftItemProps) {
  const [isOpened, setIsOpened] = useState(false);
  const IconComponent = ICON_MAP[iconName];

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    playSFX('unwrap');
  };

  return (
    <div
      className="relative w-full min-h-[220px] cursor-pointer"
      onClick={handleOpen}
    >
      <motion.div
        className="w-full h-full glass-panel rounded-2xl p-6 border-brand-gold/15 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500"
        whileHover={!isOpened ? { scale: 1.03, y: -4 } : {}}
        animate={isOpened ? { borderColor: 'rgba(229, 176, 131, 0.4)' } : {}}
      >
        {/* Glow Sphere in background */}
        <div className="absolute w-24 h-24 rounded-full bg-brand-gold/5 blur-xl pointer-events-none" />

        {/* Opened vs Closed layout */}
        {!isOpened ? (
          <div className="flex flex-col items-center justify-center text-center">
            {/* Box graphic wrapper */}
            <motion.div
              className="p-4 rounded-2xl bg-brand-peach/10 border border-brand-peach/25 text-brand-gold mb-4 relative"
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }}
            >
              <Gift className="w-8 h-8" />
              {/* Box ribbon visual */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-gold/20" />
              <div className="absolute left-1/2 top-0 w-[1px] h-full bg-brand-gold/20" />
            </motion.div>

            <h3 className="font-serif text-lg text-foreground tracking-wide">{name}</h3>

            <span className="text-[8px] tracking-[0.2em] text-foreground/40 font-sans uppercase mt-6">
              Tap untuk membuka
            </span>
          </div>
        ) : (
          <motion.div
            className="flex flex-col items-center text-center h-full w-full justify-between"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Opened Icon with light ring */}
            <div className="p-3 rounded-full bg-brand-gold/15 border border-brand-gold/30 text-brand-gold mb-3 relative flex items-center justify-center">
              <IconComponent className="w-6 h-6 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-brand-gold/20 animate-ping opacity-45" style={{ animationDuration: '3s' }} />
            </div>

            <h3 className="font-serif text-lg text-brand-gold tracking-wide mb-2">{name}</h3>

            <p className="text-sm sm:text-base text-foreground/85 leading-relaxed font-serif italic text-center px-1">
              {desc}
            </p>

            <div className="flex items-center gap-1 mt-4 text-[9px] tracking-widest text-brand-gold font-sans uppercase border-t border-brand-gold/10 pt-3 w-full justify-center">
              <Check className="w-3 h-3" />
              <span>Terbuka Untukmu</span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default function SymbolicGifts() {
  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Decorative background glow */}
      <div className="absolute top-[20%] left-[-15%] w-[45vw] h-[45vh] bg-brand-peach/5 blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Sembilan</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">semoga hal-hal baik ini selalu ada di setiap langkah yang kamu ambil.</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          nggak banyak yang aku minta. cuma semoga hal-hal baik ini selalu ada di setiap langkah yang kamu ambil.
        </p>
      </motion.div>

      {/* Grid of presents */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 z-10">
        {birthdayConfig.symbolicGifts.map((gift, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.08, duration: 0.6 }}
          >
            <GiftBox
              name={gift.name}
              iconName={gift.icon}
              desc={gift.desc}
              index={idx}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
