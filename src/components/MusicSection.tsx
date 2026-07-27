'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ExternalLink, Music2 } from 'lucide-react';
import { playSFX } from './AudioController';

export default function MusicSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [durationSec, setDurationSec] = useState(220); // fallback 3:40 duration
  const [isMobile, setIsMobile] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || !isFinite(secs)) return '0:00';
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  // Initialize and load the real MP3 file
  useEffect(() => {
    const audio = new Audio('/audio/just-the-way-you-are.mp3');
    audio.volume = 0.5; // set reasonable volume
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (audio.duration) {
        setDurationSec(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
      setCurrentTime(formatTime(audio.currentTime));
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime('0:00');
      // Resume background BGM
      window.dispatchEvent(new CustomEvent('resume-bgm'));
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      // Ensure BGM resumes on unmount if we were playing
      window.dispatchEvent(new CustomEvent('resume-bgm'));
    };
  }, []);

  const handlePlayToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    playSFX('click');

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      // Resume background BGM
      window.dispatchEvent(new CustomEvent('resume-bgm'));
    } else {
      // Pause background BGM first
      window.dispatchEvent(new CustomEvent('pause-bgm'));
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error('Audio play failed', err);
        // Fallback: resume bgm if play fails
        window.dispatchEvent(new CustomEvent('resume-bgm'));
      });
    }
  };

  return (
    <section className="relative min-h-screen w-full py-24 px-4 flex flex-col items-center justify-center">
      {/* Decorative Blob */}
      <div className="absolute top-[40%] left-[10%] w-[35vw] h-[35vh] bg-brand-peach/5 blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
        className="text-center mb-16 max-w-xl z-10 mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Bagian Sebelas</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-2">Melodi Yang Mengingatkanku Padamu</h2>
        <p className="text-foreground/65 text-sm sm:text-base mt-3 leading-relaxed max-w-md mx-auto text-center font-serif">
          Lagu ini selalu punya cara tersendiri untuk membawaku kembali mengingat kehadiranmu.
        </p>
      </motion.div>

      {/* Music Player Container */}
      <div className="w-full max-w-2xl px-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-panel border-brand-gold/15 rounded-3xl p-6 pt-14 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8 shadow-2xl relative"
        >
          {/* Vinyl and Jacket Combined Layout */}
          <div className="relative w-48 h-48 flex-shrink-0 flex items-center justify-center">
            {/* Spinning Vinyl Record (Slides out when playing) */}
            <motion.div
              className="absolute w-40 h-40 bg-[#121111] rounded-full shadow-2xl flex items-center justify-center border border-white/5 z-0"
              animate={isPlaying ? {
                rotate: 360,
                x: isMobile ? 0 : 50,
                y: isMobile ? -35 : 0,
              } : {
                rotate: 0,
                x: 0,
                y: 0,
              }}
              transition={isPlaying ? {
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                x: { duration: 0.8, ease: "easeOut" },
                y: { duration: 0.8, ease: "easeOut" }
              } : {
                x: { duration: 0.6, ease: "easeIn" },
                y: { duration: 0.6, ease: "easeIn" }
              }}
            >
              {/* Vinyl grooves */}
              <div className="absolute inset-2 border border-white/5 rounded-full" />
              <div className="absolute inset-4 border border-white/5 rounded-full" />
              <div className="absolute inset-8 border border-white/5 rounded-full" />
              <div className="absolute inset-12 border border-white/5 rounded-full" />
              
              {/* Vinyl Center Label */}
              <div className="w-14 h-14 bg-gradient-to-br from-brand-peach to-brand-gold rounded-full flex items-center justify-center border border-[#121111]/80 shadow-md">
                <div className="w-3 h-3 bg-[#0c0a0a] rounded-full" />
              </div>
            </motion.div>

            {/* Album Cover Jacket (Always on top) */}
            <div className="w-44 h-44 bg-gradient-to-br from-[#1b1919] to-[#252222] rounded-2xl shadow-xl border border-white/10 z-10 flex flex-col justify-between p-4 overflow-hidden relative">
              {/* Abstract decorative album artwork */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-peach/10 via-brand-pink/5 to-transparent pointer-events-none" />
              
              <div className="flex justify-between items-start z-10">
                <span className="text-[8px] tracking-widest text-brand-gold/60 uppercase font-mono">Special Play</span>
                <Music2 className="w-4 h-4 text-brand-gold/60" />
              </div>

              <div className="z-10">
                <h4 className="font-serif text-base text-white tracking-wide">Just The Way You Are</h4>
                <p className="text-[10px] text-brand-peach/70 font-sans mt-0.5 font-medium">Bruno Mars</p>
              </div>
            </div>
          </div>

          {/* Player controls & Note description */}
          <div className="flex-grow flex flex-col justify-between w-full">
            {/* Thoughtful Text block */}
            <div className="text-left mb-6 md:mb-8 md:pl-6">
              <p className="text-sm leading-relaxed text-foreground/80 font-medium italic font-serif">
                "Setiap kali aku mendengar lagu ini, aku selalu teringat padamu. Bukan cuma karena liriknya saja, tapi karena lagu ini mengingatkanku betapa mudahnya mengagumi seseorang hanya karena menjadi diri mereka sendiri."
              </p>
            </div>

            {/* Control Panel */}
            <div className="md:pl-6">
              {/* Progress and Timer */}
              <div className="w-full">
                <div className="h-1 w-full bg-foreground/10 rounded-full overflow-hidden relative">
                  <motion.div
                    className="absolute h-full bg-brand-gold rounded-full"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-foreground/40 mt-2 font-mono">
                  <span>{currentTime}</span>
                  <span>{formatTime(durationSec)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                {/* Play Button */}
                <button
                  onClick={handlePlayToggle}
                  className="w-10 h-10 rounded-full bg-brand-gold text-background flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
                  aria-label={isPlaying ? "Pause music visualization" : "Play music visualization"}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>

                {/* Spotify / YouTube external buttons */}
                <div className="flex items-center gap-2">
                  <a
                    href="https://open.spotify.com/search/Bruno%20Mars%20Just%20The%20Way%20You%20Are"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-green-500/30 hover:border-green-500/80 text-[10px] sm:text-xs font-semibold tracking-wider text-green-400 hover:bg-green-500/5 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Spotify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <a
                    href="https://www.youtube.com/results?search_query=Bruno+Mars+Just+The+Way+You+Are"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-red-500/30 hover:border-red-500/80 text-[10px] sm:text-xs font-semibold tracking-wider text-red-400 hover:bg-red-500/5 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
