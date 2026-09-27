import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { Particles } from '../shared/Particles';
import { sounds, radio } from '../../utils/audio';

export function Landing() {
  const { goToScene } = useGame();
  const [imageLoaded, setImageLoaded] = useState(false);

  // Keyboard shortcut: Space or Enter to start
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      const el = document.getElementById('section-landing');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      if (e.key === 'Enter' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault();
        sounds.playClick();
        goToScene('character');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToScene]);

  const handleStart = () => {
    sounds.playClick();
    goToScene('character');
  };

  const handleSkipToEditor = () => {
    sounds.playClick();
    goToScene('editor');
  };

  const handleToggleRadio = () => {
    sounds.playClick();
    if (radio.getStation() === 'off') {
      radio.setStation('los-santos');
    } else {
      radio.toggleNext();
    }
  };

  return (
    <div className="relative h-screen min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-black select-none pt-12 pb-4">
      {/* Background Image: High-Resolution Generated Cover Art with Ambient Ken Burns Motion */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.05, 1], x: [0, -10, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          <img
            src="/assets/hero_cover_art.jpg"
            alt="Los Santos to Bharat"
            onLoad={() => setImageLoaded(true)}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Cinematic Vignette & Dynamic Dual-Tone Gradients */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 35%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0.98) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.85) 100%)',
          }}
        />

        {/* Anamorphic Lens Flare Shimmer Beam across Horizon */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />
      </div>

      <Particles count={20} color="#b347ff" />
      <Particles count={15} color="#ff9933" />
      <Particles count={10} color="#00f5ff" />

      {/* TOP SUB-BANNER: Hackathon Edition & Wanted Level Stars */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 w-full px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-red-500/40 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping inline-block" />
          <span className="font-game text-[10px] sm:text-xs tracking-widest text-red-400 font-bold uppercase">
            DIMENSIONAL SINGULARITY BREACH ACTIVE
          </span>
        </div>

        {/* GTA 5-Star Wanted Level Indicator */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-amber-400/40 backdrop-blur-md shadow-[0_0_15px_rgba(255,191,0,0.3)]">
          <span className="font-game text-[10px] text-white/70 tracking-widest mr-1 font-bold">WANTED LEVEL:</span>
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
              className="text-amber-400 text-sm drop-shadow-[0_0_8px_#ffd700]"
            >
              ★
            </motion.span>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-400/40 text-[11px] font-game text-purple-200">
          <span>🏆</span>
          <span>UNLAYER CHALLENGE ENTRY · #BUILTWITHIMAGEEDITOR</span>
        </div>
      </motion.div>

      {/* CENTER HERO: Monumental Cinematic Title */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto my-auto py-2">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="hud-element text-[11px] sm:text-xs md:text-sm tracking-[0.45em] text-cyan-400 mb-2 font-bold drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
        >
          ◈ A TRIPLE-A CINEMATIC HEIST ODYSSEY ◈
        </motion.div>

        {/* Main Title Banner with Vice City Neon & Indian Tricolor Shimmer */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mb-2"
        >
          {/* Los Santos: Vice City Neon Style */}
          <h1
            className="font-cinematic text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]"
            style={{
              textShadow: '0 0 35px rgba(179,71,255,0.7), 0 0 70px rgba(0,245,255,0.4)',
            }}
          >
            LOS SANTOS
          </h1>

          {/* Glowing Dimensional Portal Arrow */}
          <div className="flex items-center justify-center gap-3 my-[-4px] md:my-[-8px]">
            <span className="h-[2px] w-12 md:w-28 bg-gradient-to-r from-transparent via-orange-500 to-purple-500" />
            <span className="font-cinematic text-xl sm:text-2xl md:text-3xl text-amber-400 tracking-widest drop-shadow-[0_0_12px_#ffd700]">
              ▶ TO ◀
            </span>
            <span className="h-[2px] w-12 md:w-28 bg-gradient-to-l from-transparent via-green-500 to-cyan-500" />
          </div>

          {/* Bharat: Illuminated Laser Tricolor Gradient */}
          <h1
            className="font-cinematic text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none"
            style={{
              background: 'linear-gradient(135deg, #ff9933 0%, #ffffff 48%, #138808 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 40px rgba(255,153,51,0.85)) drop-shadow(0 0 70px rgba(19,136,8,0.5))',
            }}
          >
            BHARAT
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-game text-xs sm:text-sm md:text-base text-amber-300 tracking-[0.3em] font-bold mb-2 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
        >
          "SAME DREAMS. A DIFFERENT MAP."
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-white/80 text-[11px] sm:text-xs md:text-sm max-w-xl mx-auto mb-4 font-game leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
        >
          Ditch San Andreas, jump the cosmic singularity, and take over the streets of Bharat —
          drifting through Mumbai, cutting through Delhi, hitting Kolkata, resting in the 8th Wonder Meadow, and forging fake IDs with the <strong>Unlayer Image Editor</strong>.
        </motion.p>

        {/* Primary Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={handleStart}
            className="game-btn-purple text-xs sm:text-sm md:text-base px-6 py-2.5 sm:px-9 sm:py-3 shadow-[0_0_35px_rgba(179,71,255,0.7)] cursor-pointer flex items-center gap-2 group transition-all hover:scale-105"
          >
            <span className="px-2 py-0.5 rounded bg-black/40 font-mono text-[10px] sm:text-xs border border-white/30 font-bold text-purple-300">
              SPACE
            </span>
            <span className="font-bold tracking-widest">▶ HIT THE STREETS [START]</span>
          </button>

          <button
            onClick={handleSkipToEditor}
            className="game-btn-orange text-xs sm:text-sm px-5 py-2.5 sm:px-7 sm:py-3 cursor-pointer font-bold tracking-wider shadow-[0_0_25px_rgba(255,107,53,0.6)] transition-all hover:scale-105"
          >
            🎨 FORGE WANTED POSTER
          </button>

          <button
            onClick={handleToggleRadio}
            className="glass-panel text-xs sm:text-sm px-4 py-2.5 sm:px-5 sm:py-3 cursor-pointer font-game text-white/80 hover:text-white border border-white/20 hover:border-amber-400 transition-all flex items-center gap-1.5"
            title="Start GTA Radio Station"
          >
            <span>📻</span>
            <span>RADIO TUNER</span>
          </button>
        </motion.div>
      </div>

      {/* BOTTOM FOOTER: Interactive Destination Teaser Strip */}
      <motion.footer
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-20 w-full px-4 sm:px-8 py-2 border-t border-white/10 backdrop-blur-md bg-black/75 flex flex-wrap items-center justify-between gap-3 text-xs font-game"
      >
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto py-1 scrollbar-none">
          <span className="text-amber-400 font-bold tracking-wider whitespace-nowrap text-[11px]">
            HEIST DESTINATIONS:
          </span>
          {[
            { id: 'section-los-santos',   label: '🌴 LOS SANTOS', color: '#b347ff' },
            { id: 'section-portal',       label: '🌀 THE RIFT',   color: '#cc88ff' },
            { id: 'section-mumbai',       label: '🏛️ MUMBAI',     color: '#ff9933' },
            { id: 'section-delhi',        label: '🇮🇳 NEW DELHI',  color: '#ff6b35' },
            { id: 'section-kolkata',      label: '👑 KOLKATA',    color: '#66aaff' },
            { id: 'section-dream-meadow', label: '🌙 8TH WONDER', color: '#00f5ff' },
            { id: 'section-wonders',      label: '🏛️ 7 WONDERS',  color: '#ffd700' },
            { id: 'section-editor',       label: '🎨 CRIME LAB',  color: '#ff007f' },
          ].map((dest) => (
            <button
              key={dest.id}
              onClick={() => {
                sounds.playClick();
                document.getElementById(dest.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/30 text-white/80 hover:text-white transition-all whitespace-nowrap text-[10px] sm:text-[11px] cursor-pointer flex items-center gap-1"
              style={{ borderBottomColor: dest.color, borderBottomWidth: '2px' }}
            >
              <span>{dest.label}</span>
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-3 ml-auto text-white/40 text-[11px]">
          <span>#BuiltWithImageEditor</span>
          <span>•</span>
          <span>@unlayer/react-image-editor</span>
        </div>
      </motion.footer>
    </div>
  );
}
