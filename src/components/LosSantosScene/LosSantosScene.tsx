import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../../context/GameContext';

export function LosSantosScene() {
  const { character } = useGame();
  const [stage, setStage] = useState<'explore' | 'portal_discovered'>('explore');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Keyboard shortcut [E] or [Space] to interact
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'e' || e.key === 'E' || e.key === ' ' || e.key === 'Enter') {
        if (stage === 'explore') {
          setStage('portal_discovered');
        } else if (stage === 'portal_discovered') {
          scrollToSection('section-portal');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage]);

  return (
    <div className="relative h-screen min-h-[100dvh] w-full flex flex-col justify-between pt-14 sm:pt-16 pb-20 px-4 sm:px-8 md:px-12 select-none overflow-hidden">
      {/* City Title ONLY - Zero Visual Obstruction */}
      <div className="relative z-20 my-auto text-center max-w-4xl mx-auto pointer-events-none px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="hud-element text-amber-400 mb-2 tracking-[0.4em] font-bold text-xs sm:text-sm drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        >
          ★ MISSION 01: DITCH THE VINEWOOD HEAT // 2-STAR HEAT ★
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-cinematic text-4xl sm:text-6xl md:text-7xl text-white leading-none select-none"
          style={{ textShadow: '0 6px 30px rgba(0,0,0,1), 0 0 50px rgba(255,107,53,0.5)' }}
        >
          {stage === 'portal_discovered' ? 'THE PACIFIC JUST BROKE' : 'DEL PERRO PIER'}
        </motion.h2>
      </div>

      {/* Top-Right Cinematic Tactical Intel Card */}
      <motion.div
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="absolute top-16 sm:top-20 right-4 sm:right-8 md:right-12 max-w-xs z-30 pointer-events-none"
      >
        <div className="bg-neutral-950/85 backdrop-blur-xl border-l-4 border-amber-400 border-y border-r border-white/15 rounded-r-xl p-3 sm:p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.9),0_0_20px_rgba(255,107,53,0.15)]">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="font-game text-[9px] tracking-widest text-amber-400 font-bold uppercase">
              TACTICAL INTEL // PACIFIC COAST
            </span>
          </div>

          <p className="font-game text-[10px] sm:text-[11px] text-white font-medium tracking-wide leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,1)] line-clamp-4">
            {stage === 'portal_discovered'
              ? "Forget the LSPD. The alleyway dumpsters just vaporized into purple static. An electric rift is tearing through the concrete like tissue paper, smelling like ozone and spicy street food from an entirely different hemisphere. Jump through or enjoy 25-to-life."
              : "Del Perro Beach at dusk. Smog hanging thick over the Pacific, police choppers spotlighting the coastline, and your Comet's engine is ticking on zero coolant. Check the alley."}
          </p>
        </div>
      </motion.div>

      {/* Glowing Interactive Portal Marker */}
      {stage === 'portal_discovered' && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="relative z-30 cursor-pointer mx-auto my-2"
          onClick={() => scrollToSection('section-portal')}
        >
          <div className="flex flex-col items-center">
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                boxShadow: [
                  '0 0 30px #b347ff, 0 0 60px #00f5ff',
                  '0 0 60px #ff2d87, 0 0 100px #b347ff',
                  '0 0 30px #b347ff, 0 0 60px #00f5ff',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400"
            >
              <span className="text-xl animate-spin">🌀</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-2 glass-panel px-3 py-0.5 text-center border border-purple-400"
            >
              <div className="font-game text-[10px] sm:text-xs text-white font-bold tracking-widest flex items-center gap-1.5">
                <span className="px-1 py-0.2 rounded bg-white/20 text-[9px]">E</span>
                <span>PULL TRIGGER // ENTER RIFT</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Bottom Interactive Action Controls - Pinned at bottom so 100% visible on laptop */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 w-full max-w-xl px-4 pointer-events-auto">
        <AnimatePresence mode="wait">
          {stage === 'explore' ? (
            <motion.button
              key="explore-btn"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onClick={() => setStage('portal_discovered')}
              className="game-btn-orange px-5 py-2 sm:px-8 sm:py-2.5 text-xs sm:text-sm md:text-base flex items-center gap-2 cursor-pointer shadow-xl justify-center w-full sm:w-auto"
            >
              <span className="px-2 py-0.5 rounded bg-black/40 font-mono text-[10px] sm:text-xs border border-white/20 font-bold">ENTER / E / SPACE</span>
              <span className="font-bold tracking-wider">SCOUT THE ALLEYWAY [SHAKE THE HEAT] →</span>
            </motion.button>
          ) : (
            <motion.button
              key="portal-btn"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => scrollToSection('section-portal')}
              className="game-btn-purple px-5 py-2 sm:px-8 sm:py-2.5 text-xs sm:text-sm md:text-base flex items-center gap-2 cursor-pointer shadow-[0_0_35px_rgba(179,71,255,0.8)] justify-center w-full sm:w-auto"
            >
              <span className="px-2 py-0.5 rounded bg-black/40 font-mono text-[10px] sm:text-xs border border-white/30 font-bold">ENTER / SPACE</span>
              <span className="font-bold tracking-wider">DITCH SAN ANDREAS → DIVE INTO THE RIFT →</span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="font-game text-[9px] sm:text-[10px] md:text-[11px] text-white/50 tracking-widest text-center">
          {character ? `WANTED SUSPECT: ${character.name.toUpperCase()} · ${character.title} · BOUNTY ACTIVE` : '[ SUSPECT UNIDENTIFIED ]'}
        </div>
      </div>
    </div>
  );
}
