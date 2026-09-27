import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { Particles } from '../shared/Particles';
import { sounds } from '../../utils/audio';

export function FinalShare() {
  const { character, finalPosterDataUrl, resetGame } = useGame();

  const [copiedToast, setCopiedToast] = React.useState(false);

  const handleDownload = useCallback(() => {
    if (!finalPosterDataUrl) return;
    sounds.playMissionSuccess();
    const a = document.createElement('a');
    a.href = finalPosterDataUrl;
    a.download = `${character?.name.toLowerCase().replace(/\s+/g, '_') ?? 'journey'}_los_santos_bharat.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [finalPosterDataUrl, character]);

  const bragMessage = `🚨 Pulled off the heist of the millennium across two dimensions and 7 world wonders in GTA: Bharat Odyssey! Forged my official wanted mugshot using @unlayer React Image Editor. Check out the experience: ${typeof window !== 'undefined' ? window.location.href : 'https://gta-bharat-odyssey.vercel.app'}`;

  const handleCopyLink = useCallback(() => {
    sounds.playClick();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopiedToast(true);
        setTimeout(() => setCopiedToast(false), 3000);
      });
    }
  }, []);

  const handleShareTwitter = useCallback(() => {
    sounds.playClick();
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(bragMessage)}&hashtags=BuiltWithImageEditor,Unlayer,GTABharat,WebDev`;
    window.open(url, '_blank');
  }, [bragMessage]);

  const handleShareLinkedIn = useCallback(() => {
    sounds.playClick();
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`;
    window.open(url, '_blank');
  }, []);

  const handleShareWhatsApp = useCallback(() => {
    sounds.playClick();
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(bragMessage)}`;
    window.open(url, '_blank');
  }, [bragMessage]);

  const syndicateOperatives = [
    {
      rank: '#1',
      name: character?.name || 'Frankie Vance',
      alias: character?.title || 'Heist Mastermind',
      bounty: '$1,000,000',
      status: 'AT LARGE // UNTRACEABLE',
      location: 'Bharat Dimension',
      image: finalPosterDataUrl || '/assets/journey_poster_default.jpg',
      isUser: true,
    },
    {
      rank: '#2',
      name: 'Franklin "Ghost" Vance',
      alias: 'The Del Perro Phantom',
      bounty: '$850,000',
      status: 'FUGITIVE',
      location: 'Los Santos Coastline',
      image: '/assets/los_santos_beach.jpg',
    },
    {
      rank: '#3',
      name: 'Priya "Byte" Sharma',
      alias: 'The Cyber Queen of Bandra',
      bounty: '$720,000',
      status: 'FUGITIVE',
      location: 'Colaba Harbor, Mumbai',
      image: '/assets/mumbai_taj_scene.jpg',
    },
    {
      rank: '#4',
      name: 'Kabir "Nitro" Khan',
      alias: 'Delhi Drift King',
      bounty: '$680,000',
      status: 'WANTED',
      location: 'Kartavya Path, New Delhi',
      image: '/assets/delhi_india_gate.jpg',
    },
    {
      rank: '#5',
      name: 'Maya "Rani" Roy',
      alias: 'Kolkata Tram Syndicate',
      bounty: '$540,000',
      status: 'WANTED',
      location: 'Victoria Memorial, Kolkata',
      image: '/assets/kolkata_victoria_memorial.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-game-dark relative overflow-hidden flex flex-col select-none">
      {/* Dark Translucent Backdrop */}
      <div
        className="absolute inset-0 z-0 bg-black/80 backdrop-blur-md"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(24,0,53,0.7) 0%, rgba(10,0,24,0.85) 45%, rgba(5,5,10,0.95) 100%)',
        }}
      />
      <Particles count={20} color="#ff9933" />
      <Particles count={15} color="#b347ff" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center pt-20 pb-6 px-4"
      >
        <div className="hud-element text-amber-400 mb-2 tracking-[0.5em] font-bold">
          ★ MISSION PASSED // RESPECT +100 // $1,000,000 IN-GAME HEIST BOUNTY ★
        </div>
        <h2
          className="font-cinematic text-5xl md:text-8xl text-white mb-2"
          style={{ textShadow: '0 0 45px rgba(255,153,51,0.5)' }}
        >
          MOST WANTED IN TWO WORLDS
        </h2>
        {character && (
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-purple-500" />
            <div className="text-center">
              <span className="font-cinematic text-2xl md:text-3xl text-white mr-2">
                {character.name}
              </span>
              <span className="font-game text-xs text-orange-400 px-2 py-0.5 rounded bg-orange-400/10 border border-orange-400/30">
                {character.title} · FIVE-STAR FUGITIVE
              </span>
            </div>
            <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-purple-500" />
          </div>
        )}
      </motion.div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 w-full flex-1 flex flex-col pb-12">
        {/* Full Route Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-panel p-4 mb-6 border border-white/15"
        >
          <div className="hud-element text-orange-400 mb-3 text-center text-xs tracking-widest font-bold">
            ◈ CONFIRMED INTERCONTINENTAL HEIST TRAIL ◈
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-center">
            {[
              { label: 'DEL PERRO, LS', icon: '🌴', color: '#b347ff' },
              { label: '→ RIFT →', icon: '🌀', color: '#cc88ff' },
              { label: 'COLABA, MUMBAI', icon: '🏛️', color: '#ff9933' },
              { label: '→', icon: null, color: '#ff6b35' },
              { label: 'KARTAVYA, DELHI', icon: '🇮🇳', color: '#ff6b35' },
              { label: '→', icon: null, color: '#66aaff' },
              { label: 'VICTORIA, KOLKATA', icon: '👑', color: '#66aaff' },
              { label: '→ 8TH WONDER 🌙 →', icon: '🌾', color: '#00f5ff' },
              { label: '7 WONDERS', icon: '🏛️', color: '#ffd700' },
              { label: '→ CRIME LAB', icon: '🎨', color: '#ff007f' },
            ].map(({ label, icon, color }, i) => (
              <div key={i} className="flex items-center gap-1">
                {icon && <span className="text-base">{icon}</span>}
                <span
                  className="font-game text-xs tracking-wider font-bold"
                  style={{ color, textShadow: `0 0 8px ${color}` }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Social Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-panel p-5 mb-6 border border-purple-500/30 shadow-[0_0_40px_rgba(0,0,0,0.8)] max-w-2xl mx-auto w-full"
        >
          {/* Social Post Header */}
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-orange-500 flex items-center justify-center font-bold text-white text-lg shadow-md">
              {character?.name?.[0]?.toUpperCase() || 'P'}
            </div>
            <div>
              <div className="font-game text-sm font-bold text-white flex items-center gap-1.5">
                <span>{character?.name || 'Frankie Vance'}</span>
                <span className="text-cyan-400 text-xs">✓</span>
              </div>
              <div className="font-game text-xs text-white/40">
                @{character?.name?.toLowerCase().replace(/\s+/g, '') || 'wanted'} · Bleeter for Eyefind · Just now
              </div>
            </div>
            <div className="ml-auto font-game text-xs text-purple-400 border border-purple-400/30 px-2 py-0.5 rounded">
              #BuiltWithImageEditor
            </div>
          </div>

          {/* User's Created / Edited Poster */}
          {finalPosterDataUrl ? (
            <div className="rounded-lg overflow-hidden border border-white/20 shadow-2xl bg-black mb-4">
              <img
                src={finalPosterDataUrl}
                alt="Final Journey Card"
                className="w-full max-h-[420px] object-contain mx-auto"
              />
            </div>
          ) : (
            <div className="rounded-lg overflow-hidden border border-white/20 shadow-2xl bg-black mb-4">
              <img
                src="/assets/hero_cover_art.jpg"
                alt="Journey Poster"
                className="w-full max-h-[380px] object-cover mx-auto"
              />
            </div>
          )}

          {/* Social Post Text */}
          <p className="font-game text-sm text-white/90 mb-3 leading-relaxed">
            Pulled off the heist of the millennium across two dimensions and 7 world wonders. 
            LSPD detectives are scratching their heads on Del Perro Pier while I'm sipping lassi outside the Taj Mahal Palace.
            Forged my official wanted poster in @unlayer React Image Editor. Come and get me, federals. 🌴🌀🇮🇳
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-game text-cyan-400 mb-4">
            <span>#BuiltWithImageEditor</span>
            <span>#Unlayer</span>
            <span>#GTA6Inspired</span>
            <span>#LosSantosToBharat</span>
            <span>#FiveStarWanted</span>
          </div>

          {/* Social Engagement Metrics */}
          <div className="flex items-center gap-6 pt-3 border-t border-white/10 text-xs font-game text-white/50">
            <span className="flex items-center gap-1.5 hover:text-red-400 transition-colors cursor-pointer">
              ❤️ <strong className="text-white/80">3.4K</strong>
            </span>
            <span className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors cursor-pointer">
              💬 <strong className="text-white/80">512</strong>
            </span>
            <span className="flex items-center gap-1.5 hover:text-green-400 transition-colors cursor-pointer">
              🔄 <strong className="text-white/80">890</strong>
            </span>
            <span className="ml-auto text-amber-400 font-bold">★ MOST WANTED STATUS</span>
          </div>
        </motion.div>

        {/* 1-Click Social Media Brag & Share Suite */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass-panel p-4 mb-8 border border-amber-400/30 max-w-2xl mx-auto w-full text-center"
        >
          <div className="font-game text-xs text-amber-400 font-bold uppercase tracking-wider mb-3">
            ★ FLEX ON SOCIAL MEDIA // SUBMIT TO #BUILTWITHIMAGEEDITOR ★
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleShareLinkedIn}
              className="px-4 py-2 rounded-lg bg-[#0077b5] hover:bg-[#005f93] text-white font-game text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all hover:scale-105"
            >
              <span>💼</span>
              <span>SHARE ON LINKEDIN</span>
            </button>

            <button
              onClick={handleShareTwitter}
              className="px-4 py-2 rounded-lg bg-black hover:bg-neutral-900 border border-white/20 text-white font-game text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all hover:scale-105"
            >
              <span>𝕏</span>
              <span>POST TO X / TWITTER</span>
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebd5a] text-black font-game text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all hover:scale-105"
            >
              <span>💬</span>
              <span>WHATSAPP INTEL</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-game text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all hover:scale-105"
            >
              <span>📋</span>
              <span>{copiedToast ? '✓ COPIED!' : 'COPY DROP LINK'}</span>
            </button>
          </div>
        </motion.div>

        {/* INTERPOL GLOBAL MOST WANTED REGISTER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-panel p-6 mb-8 border border-red-500/30 shadow-[0_0_35px_rgba(255,0,0,0.15)]"
        >
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-500/20">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
              <div className="font-cinematic text-lg md:text-xl text-red-500 tracking-wider">
                INTERPOL GLOBAL MOST WANTED REGISTER
              </div>
            </div>
            <div className="font-game text-[10px] text-white/50 tracking-wider">
              DATABASE SYNC: LIVE
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {syndicateOperatives.map((op, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex flex-col justify-between transition-all ${
                  op.isUser
                    ? 'bg-purple-950/40 border-amber-400 shadow-[0_0_20px_rgba(255,191,0,0.4)] scale-102'
                    : 'bg-black/60 border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-cinematic text-lg font-bold text-amber-400">{op.rank}</span>
                    <span className="font-game text-[9px] px-1.5 py-0.5 rounded bg-red-950/60 border border-red-500/40 text-red-400 font-bold">
                      {op.bounty}
                    </span>
                  </div>

                  <div className="w-full h-28 rounded-lg overflow-hidden mb-2 bg-black border border-white/10">
                    <img src={op.image} alt={op.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="font-game text-xs font-bold text-white truncate">
                    {op.name}
                  </div>
                  <div className="font-game text-[10px] text-orange-400 truncate">
                    {op.alias}
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-white/10 font-game text-[9px] text-white/50 flex items-center justify-between">
                  <span>{op.location}</span>
                  <span className={op.isUser ? 'text-amber-400 font-bold' : 'text-red-400'}>
                    {op.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mb-6"
        >
          {finalPosterDataUrl && (
            <button
              onClick={handleDownload}
              className="game-btn-purple py-4 px-8 text-sm md:text-base font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(179,71,255,0.6)]"
            >
              <span>⬇</span>
              <span>EXPORT 4K WANTED MUGSHOT</span>
            </button>
          )}

          <button
            onClick={handleCopyLink}
            className="game-btn-orange py-4 px-8 text-sm md:text-base font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(255,107,53,0.6)]"
          >
            <span>🔗</span>
            <span>LEAK HEIST DROP [COPY LINK]</span>
          </button>

          <button
            onClick={resetGame}
            className="glass-panel px-6 py-4 font-game text-xs md:text-sm text-white/70 hover:text-white transition-colors cursor-pointer border border-white/20"
          >
            ↺ NEW HEIST [START OVER]
          </button>
        </motion.div>

        {/* Footer Challenge Signature */}
        <div className="mt-auto text-center font-game text-xs text-white/30 pt-4 border-t border-white/10">
          <div>Built for the <strong>Unlayer "Build with React Image Editor Challenge"</strong> · #BuiltWithImageEditor</div>
          <div className="text-[11px] text-white/20 mt-1">Powered by @unlayer/react-image-editor · Triple-A Open-World Web Experience</div>
        </div>
      </div>
    </div>
  );
}


