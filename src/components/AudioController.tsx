'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music, CloudRain, Sparkles } from 'lucide-react';

// Custom helper function to trigger SFX from anywhere
export const playSFX = (type: 'unwrap' | 'paper' | 'pop' | 'click' | 'confetti' | 'blow') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('play-sfx', { detail: type }));
  }
};

export default function AudioController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [useSynth, setUseSynth] = useState(false);
  const [synthInitialized, setSynthInitialized] = useState(false);

  // Audio elements
  const pianoAudioRef = useRef<HTMLAudioElement | null>(null);
  const rainAudioRef = useRef<HTMLAudioElement | null>(null);

  // Web Audio API context for synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const synthNodesRef = useRef<{
    pianoGain: GainNode | null;
    rainNode: AudioWorkletNode | ScriptProcessorNode | null;
    rainGain: GainNode | null;
    mainGain: GainNode | null;
  }>({ pianoGain: null, rainNode: null, rainGain: null, mainGain: null });

  // Handle initialization of audio elements
  useEffect(() => {
    // Check if files exist or fallback to empty/silence URLs
    const piano = new Audio('/audio/piano.mp3');
    piano.loop = true;
    piano.volume = volume;
    pianoAudioRef.current = piano;

    const rain = new Audio('/audio/rain.mp3');
    rain.loop = true;
    rain.volume = volume * 0.5; // rain should be quieter
    rainAudioRef.current = rain;

    // Handle loading errors by automatically switching to synth mode
    piano.onerror = () => {
      console.log('Piano MP3 load failed/not found, defaulting to Synthesizer BGM');
      setUseSynth(true);
    };
    rain.onerror = () => {
      setUseSynth(true);
    };

    // Event listener for SFX
    const handlePlaySFX = (e: Event) => {
      const type = (e as CustomEvent).detail;
      playSFXHandler(type);
    };

    window.addEventListener('play-sfx', handlePlaySFX);
    window.addEventListener('start-bgm', startBGMHandler);

    return () => {
      window.removeEventListener('play-sfx', handlePlaySFX);
      window.removeEventListener('start-bgm', startBGMHandler);
      if (pianoAudioRef.current) pianoAudioRef.current.pause();
      if (rainAudioRef.current) rainAudioRef.current.pause();
      stopSynth();
    };
  }, []);

  // Update volumes when volume state changes
  useEffect(() => {
    const realVolume = isMuted ? 0 : volume;
    if (pianoAudioRef.current) {
      pianoAudioRef.current.volume = realVolume;
    }
    if (rainAudioRef.current) {
      rainAudioRef.current.volume = realVolume * 0.5;
    }
    if (synthNodesRef.current.mainGain && audioCtxRef.current) {
      synthNodesRef.current.mainGain.gain.setValueAtTime(realVolume, audioCtxRef.current.currentTime);
    }
  }, [volume, isMuted]);

  // Start BGM handler triggered after unwrap
  const startBGMHandler = () => {
    setIsPlaying(true);
    if (useSynth) {
      initAndStartSynth();
    } else {
      pianoAudioRef.current?.play().catch((err) => {
        console.log('Real audio block, switching to synth', err);
        setUseSynth(true);
        initAndStartSynth();
      });
      rainAudioRef.current?.play().catch(() => {});
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (nextState) {
      if (useSynth) {
        initAndStartSynth();
      } else {
        pianoAudioRef.current?.play().catch(() => {
          setUseSynth(true);
          initAndStartSynth();
        });
        rainAudioRef.current?.play().catch(() => {});
      }
    } else {
      pianoAudioRef.current?.pause();
      rainAudioRef.current?.pause();
      stopSynth();
    }
  };

  // Switch between Synth and Real MP3 audio
  const handleToggleSynth = () => {
    const nextSynth = !useSynth;
    setUseSynth(nextSynth);

    if (isPlaying) {
      if (nextSynth) {
        // stop real, start synth
        pianoAudioRef.current?.pause();
        rainAudioRef.current?.pause();
        initAndStartSynth();
      } else {
        // stop synth, start real
        stopSynth();
        pianoAudioRef.current?.play().catch(() => {
          // If real audio fails, revert to synth
          setUseSynth(true);
          initAndStartSynth();
        });
        rainAudioRef.current?.play().catch(() => {});
      }
    }
  };

  // ----------------- SYNTHESIZER ENGINE -----------------

  const initAndStartSynth = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Master Gain
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);
      mainGain.connect(ctx.destination);
      synthNodesRef.current.mainGain = mainGain;

      // Piano BGM Chords Gain
      const pianoGain = ctx.createGain();
      pianoGain.gain.setValueAtTime(0.3, ctx.currentTime); // quieter base
      pianoGain.connect(mainGain);
      synthNodesRef.current.pianoGain = pianoGain;

      // Generate Ambient Rain
      startSynthRain(ctx, mainGain);

      // Start Piano Chord Progression (Ghibli vibe: Cmaj7 - Fmaj7 - Am7 - G6)
      startSynthPiano(ctx, pianoGain);
      setSynthInitialized(true);
    } catch (e) {
      console.error('Failed to initialize Audio Synth context', e);
    }
  };

  const stopSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    // Stop rain node
    if (synthNodesRef.current.rainNode) {
      try {
        (synthNodesRef.current.rainNode as any).disconnect();
      } catch (e) {}
      synthNodesRef.current.rainNode = null;
    }
    setSynthInitialized(false);
  };

  // Generates white noise filtered to sound like soft rain
  const startSynthRain = (ctx: AudioContext, destination: AudioNode) => {
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    // Fill buffer with white noise
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter white noise to make it rain-like (bandpass/lowpass)
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 450; // low frequency murmur
    filter.Q.value = 0.8;

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.06, ctx.currentTime); // very subtle rain hum

    whiteNoise.connect(filter);
    filter.connect(rainGain);
    rainGain.connect(destination);

    whiteNoise.start(0);

    synthNodesRef.current.rainNode = whiteNoise as any;
    synthNodesRef.current.rainGain = rainGain;
  };

  // Play a soft piano note using sine and triangle oscillator mix
  const playPianoNote = (ctx: AudioContext, destination: AudioNode, freq: number, delay: number = 0) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.value = freq;

    osc2.type = 'triangle';
    osc2.frequency.value = freq * 2; // harmonic octave

    // Soft piano envelope: Slow attack (50-100ms), long decay/release (3-4s)
    const startTime = ctx.currentTime + delay;
    noteGain.gain.setValueAtTime(0, startTime);
    noteGain.gain.linearRampToValueAtTime(0.2, startTime + 0.1);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 4.0);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(destination);

    osc1.start(startTime);
    osc2.start(startTime);

    osc1.stop(startTime + 4.1);
    osc2.stop(startTime + 4.1);
  };

  // Standard chords progression (Arpeggiated)
  const startSynthPiano = (ctx: AudioContext, destination: AudioNode) => {
    if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);

    // Chords defined by frequencies (Hz)
    // Cmaj9: C3 (130.81), E3 (164.81), G3 (196.00), B3 (246.94), D4 (293.66)
    // Fmaj9: F3 (174.61), A3 (220.00), C4 (261.63), E4 (329.63), G4 (392.00)
    // Am9: A2 (110.00), C3 (130.81), E3 (164.81), G3 (196.00), B3 (246.94)
    // G6: G2 (98.00), D3 (146.83), G3 (196.00), B3 (246.94), E4 (329.63)
    const chords = [
      [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
      [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
      [110.00, 164.81, 196.00, 246.94, 329.63], // Am9
      [98.00, 146.83, 196.00, 246.94, 329.63],  // G6
    ];

    let chordIndex = 0;

    const playChord = () => {
      const notes = chords[chordIndex];
      // Arpeggiate chord notes slightly for hand-played feel
      notes.forEach((freq, idx) => {
        const stagger = idx * 0.15 + (Math.random() - 0.5) * 0.05;
        playPianoNote(ctx, destination, freq, stagger);
      });

      chordIndex = (chordIndex + 1) % chords.length;
    };

    // Play first chord immediately
    playChord();

    // Loop chords every 6 seconds
    synthIntervalRef.current = setInterval(playChord, 6000);
  };

  // SFX handler
  const playSFXHandler = (type: string) => {
    // If not playing, don't play SFX (optional, but standard for muted/ambient flow)
    if (isMuted) return;

    // Use Web Audio API synth SFX (robust, instant, guaranteed)
    let ctx = audioCtxRef.current;
    if (!ctx) {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const dest = ctx.destination;

    switch (type) {
      case 'click': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1000, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(dest);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
        break;
      }
      case 'pop': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(dest);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
        break;
      }
      case 'paper': {
        // Friction/swoosh noise sound
        const bufferSize = ctx.sampleRate * 0.25;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.25);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        noise.start();
        break;
      }
      case 'unwrap': {
        // Complex sound: crackle noise + rising tones
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(dest);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
        break;
      }
      case 'confetti': {
        // Multi-pop sound
        for (let i = 0; i < 4; i++) {
          const delay = i * 0.08;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(300 + Math.random() * 200, ctx.currentTime + delay);
          gain.gain.setValueAtTime(0.08, ctx.currentTime + delay);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.1);
          osc.connect(gain);
          gain.connect(dest);
          osc.start(ctx.currentTime + delay);
          osc.stop(ctx.currentTime + delay + 0.12);
        }
        break;
      }
      case 'blow': {
        // Hiss/air sound fading out
        const bufferSize = ctx.sampleRate * 0.6;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, ctx.currentTime);
        filter.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.5);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        noise.start();
        break;
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      {/* Floating Sound Panel */}
      <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-3 border-brand-gold/20 shadow-md">
        {/* Synth Mode Indicator Toggle */}
        <button
          onClick={handleToggleSynth}
          className={`p-1.5 rounded-full transition-all duration-300 ${
            useSynth 
              ? 'bg-brand-gold/25 text-brand-gold font-bold scale-105' 
              : 'text-foreground/60 hover:text-foreground hover:bg-white/5'
          }`}
          title={useSynth ? "Menggunakan Sintetis Musik" : "Klik untuk beralih ke Sintetis Musik"}
          aria-label="Toggle Synth Mode"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Music Icon Status */}
        <div className="text-brand-gold/80 flex items-center">
          <Music className={`w-4 h-4 ${isPlaying && !isMuted ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="text-foreground/80 hover:text-foreground text-xs font-semibold px-2 py-0.5 rounded-md hover:bg-white/5 transition-all"
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>

        {/* Volume Toggle Mute */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-foreground/75 hover:text-foreground transition-colors"
          aria-label={isMuted ? "Unmute music" : "Mute music"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Volume Slider */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            setIsMuted(false);
          }}
          className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-gold outline-none"
          aria-label="Volume slider"
        />
      </div>
    </div>
  );
}
