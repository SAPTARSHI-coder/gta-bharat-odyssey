import React, { useEffect, useState } from 'react';
import { useGame } from '../../context/GameContext';

export function ScreenFilterOverlay() {
  const { screenFilter = 'cinematic' } = useGame();
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (screenFilter === 'cinematic') {
    return (
      <div className="fixed inset-0 pointer-events-none z-40 select-none shadow-[inset_0_0_120px_rgba(0,0,0,0.65)]" />
    );
  }

  if (screenFilter === 'cctv') {
    return (
      <div className="fixed inset-0 pointer-events-none z-40 select-none overflow-hidden mix-blend-screen">
        {/* Night-Vision / CCTV Green Tint & Scanlines */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundColor: 'rgba(0, 45, 15, 0.35)',
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,255,100,0.08) 0px, rgba(0,255,100,0.08) 1px, transparent 1px, transparent 3px)',
          }}
        />

        {/* Heavy Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,30,10,0.9)]" />

        {/* CCTV Top Banner */}
        <div className="absolute top-16 left-6 flex items-center gap-3 font-mono text-xs text-emerald-400 drop-shadow-[0_0_8px_#00ff66]">
          <span className="w-3 h-3 rounded-full bg-red-600 animate-ping inline-block" />
          <span className="font-bold tracking-widest text-red-500">● REC</span>
          <span className="text-emerald-400/80">LSPD INTEL // CAM-08 SATELLITE INTERCEPT</span>
        </div>

        {/* CCTV Bottom Timestamp */}
        <div className="absolute bottom-6 right-6 font-mono text-xs text-emerald-400/90 text-right drop-shadow-[0_0_8px_#00ff66]">
          <div>{timeStr}</div>
          <div className="text-[10px] text-emerald-500/60">SECURE ENCRYPTION: SHA-512 ACTIVE</div>
        </div>

        {/* Crosshair Overlay in Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-emerald-500/20 pointer-events-none flex items-center justify-center">
          <div className="w-4 h-0.5 bg-emerald-500/40" />
          <div className="h-4 w-0.5 bg-emerald-500/40" />
        </div>
      </div>
    );
  }

  if (screenFilter === 'vhs') {
    return (
      <div className="fixed inset-0 pointer-events-none z-40 select-none overflow-hidden">
        {/* VHS Scanline grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.4) 0px, rgba(0,0,0,0.4) 2px, transparent 2px, transparent 4px)',
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.85)]" />

        {/* VHS On-screen Display */}
        <div className="absolute top-16 left-6 font-mono text-sm text-cyan-300 drop-shadow-[2px_2px_0px_#ff0055] tracking-widest font-bold">
          PLAY ▶ SP 0:14:38
        </div>
        <div className="absolute top-16 right-6 font-mono text-xs text-cyan-300 drop-shadow-[2px_2px_0px_#ff0055] tracking-widest">
          HI-FI STEREO [AUTO-TRACK]
        </div>

        {/* Moving tracking noise bar */}
        <div className="absolute bottom-12 left-0 right-0 h-3 bg-white/10 opacity-40 blur-[1px] animate-pulse" />
      </div>
    );
  }

  if (screenFilter === 'neon') {
    return (
      <div className="fixed inset-0 pointer-events-none z-40 select-none overflow-hidden">
        {/* Cyberpunk Violet & Cyan Glow Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(179,71,255,0.4),inset_0_0_60px_rgba(0,245,255,0.2)]" />
        <div className="absolute bottom-6 left-6 font-game text-[10px] text-cyan-400 tracking-widest border border-cyan-400/40 px-2 py-0.5 bg-black/60 rounded">
          ⚡ CYBERPUNK 2077 // CHROMATIC MATRIX ENGAGED
        </div>
      </div>
    );
  }

  return null;
}
