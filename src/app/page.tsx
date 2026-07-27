'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

// Import components
import AmbientBg from '@/components/AmbientBg';
import AudioController from '@/components/AudioController';
import IntroSection from '@/components/IntroSection';
import LoveLetter from '@/components/LoveLetter';
import FlipCards from '@/components/FlipCards';
import SecretLetters from '@/components/SecretLetters';
import MusicSection from '@/components/MusicSection';
import ReasonsGrid from '@/components/ReasonsGrid';
import WishBalloons from '@/components/WishBalloons';
import TimeCapsule from '@/components/TimeCapsule';
import StarSky from '@/components/StarSky';
import SymbolicGifts from '@/components/SymbolicGifts';
import CakeSection from '@/components/CakeSection';

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  // Initialize Lenis smooth scroll ONLY when the gift has been opened
  useEffect(() => {
    if (!isOpened) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    let animFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animFrameId = requestAnimationFrame(raf);
    }

    animFrameId = requestAnimationFrame(raf);

    // Force scroll to top on initialization
    window.scrollTo(0, 0);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(animFrameId);
    };
  }, [isOpened]);

  return (
    <main className={`relative w-full min-h-screen ${!isOpened ? 'h-screen overflow-hidden' : ''}`}>
      {/* Cinematic Ambient Background */}
      <AmbientBg />

      {/* Floating Audio Controller */}
      <AudioController />

      {/* Intro Experience (Gift box unwrap & name introduction) */}
      <IntroSection onOpened={() => setIsOpened(true)} />

      {/* Hidden Sections (Fade in after unwrap) */}
      <AnimatePresence>
        {isOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="w-full flex flex-col items-center"
          >
            {/* Section 2: Opening Letter */}
            <LoveLetter />

            {/* Subtle elegant separator */}
            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 3: Admire Cards */}
            <FlipCards />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 4: Letters I Never Sent */}
            <SecretLetters />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 5: Songs player */}
            <MusicSection />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 6: 20 Reasons */}
            <ReasonsGrid />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 7: Wish Balloons */}
            <WishBalloons />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 8: Time Capsule */}
            <TimeCapsule />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 9: Star Sky */}
            <StarSky />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 10: Symbolic Gifts */}
            <SymbolicGifts />

            <div className="w-24 h-[1px] bg-brand-gold/10 my-8" />

            {/* Section 11: Cake & Blow candles (Penutup) */}
            <CakeSection />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
