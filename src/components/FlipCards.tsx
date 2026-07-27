'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, HelpCircle, Star, Sun, Eye } from 'lucide-react';
import { playSFX } from './AudioController';
import { birthdayConfig } from '@/config/birthday';

interface CardProps {
  title: string;
  desc: string;
  index: number;
}

// Icon mappings based on index
const ICONS = [Heart, Sparkles, Star, Sun, Eye, Heart];

function FlipCard({ title, desc, index }: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const IconComponent = ICONS[index % ICONS.length];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    playSFX('click');
  };

  return (
    <div 
      className="relative w-full h-64 cursor-pointer perspective"
      onClick={handleFlip}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-750"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl glass-panel glass-panel-hover flex flex-col items-center justify-center p-6 border-brand-gold/15 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Decorative glowing gradient sphere */}
          <div className="absolute w-24 h-24 rounded-full bg-brand-peach/10 blur-xl pointer-events-none" />

          {/* Floating Icon */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
            className="p-3 rounded-full bg-brand-gold/10 border border-brand-gold/25 text-brand-gold mb-4"
          >
            <IconComponent className="w-5 h-5" />
          </motion.div>

          <h3 className="font-serif text-xl sm:text-2xl text-foreground text-center tracking-wide">{title}</h3>
          
          <span className="text-[9px] tracking-[0.2em] text-foreground/40 font-sans uppercase mt-6 group-hover:text-brand-gold transition-colors">
            Tap Untuk Detail
          </span>
        </div>

        {/* BACK SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-brand-peach/10 to-brand-gold/10 dark:from-brand-peach/15 dark:to-brand-gold/5 border border-brand-gold/25 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-8 backface-hidden"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)' 
          }}
        >
          {/* Quote mark decoration */}
          <span className="font-serif italic text-4xl text-brand-gold/30 -mb-4">“</span>

          <p className="text-sm sm:text-base leading-relaxed text-foreground/80 font-serif italic text-center px-2 flex-grow flex items-center justify-center">
            {desc}
          </p>

          <div className="flex justify-between items-center mt-4 border-t border-brand-gold/10 pt-3">
            <span className="text-[9px] tracking-widest text-brand-gold/70 font-sans uppercase">Hal yang aku kagumi</span>
            <span className="text-[10px] text-foreground/35 font-sans">#{index + 1}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function FlipCards() {
  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Background radial accent */}
      <div className="absolute top-[20%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[40vh] bg-brand-peach/5 blur-[120px] pointer-events-none -z-10" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Tiga</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Kebaikan Kecil di Dalam Dirimu</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          mungkin ada banyak hal yang nggak sempat terucap di hari-hari biasa. Ini adalah hal-hal kecil yang selalu aku perhatikan dan kagumi darimu.
        </p>
      </motion.div>

      {/* Grid wrapper */}
      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {birthdayConfig.admirations.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.1, duration: 0.8 }}
          >
            <FlipCard title={item.title} desc={item.desc} index={idx} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
